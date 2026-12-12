import { create } from "zustand";
import { devtools } from "zustand/middleware";
import mockData from "@/data/mockData.json";
import type { Enquiry, EnquiryStatus } from "@/types";

interface EnquiryState {
  enquiries: Enquiry[];
  isLoading: boolean;
  hasFetched: boolean;
  fetchEnquiries: () => Promise<void>;
  addEnquiry: (
    enquiry: Omit<Enquiry, "id" | "status" | "createdAt">
  ) => Promise<Enquiry>;
  updateEnquiryStatus: (
    id: string,
    status: EnquiryStatus,
    adminNote?: string
  ) => void;
}

export const useEnquiryStore = create<EnquiryState>()(
  devtools(
    (set, get) => ({
      enquiries: [],
      isLoading: false,
      hasFetched: false,

      fetchEnquiries: async () => {
        if (get().hasFetched) return;
        set({ isLoading: true }, false, "enquiries/fetchStart");
        await new Promise((res) => setTimeout(res, 200));
        set(
          {
            enquiries: mockData.enquiries as Enquiry[],
            isLoading: false,
            hasFetched: true,
          },
          false,
          "enquiries/fetchSuccess"
        );
      },

      addEnquiry: async (payload) => {
        set({ isLoading: true }, false, "enquiries/addStart");
        await new Promise((res) => setTimeout(res, 250));
        const newEnquiry: Enquiry = {
          ...payload,
          id: `enq-${Date.now().toString().slice(-4)}`,
          status: "New",
          createdAt: new Date().toISOString(),
        };
        set(
          (state) => ({
            enquiries: [newEnquiry, ...state.enquiries],
            isLoading: false,
          }),
          false,
          "enquiries/addSuccess"
        );
        return newEnquiry;
      },

      updateEnquiryStatus: (id, status, adminNote) =>
        set(
          (state) => ({
            enquiries: state.enquiries.map((e) =>
              e.id === id
                ? { ...e, status, adminNote: adminNote ?? e.adminNote }
                : e
            ),
          }),
          false,
          "enquiries/updateStatus"
        ),
    }),
    { name: "EnquiryStore" }
  )
);

import { create } from "zustand";
import { devtools } from "zustand/middleware";
import mockData from "@/data/mockData.json";
import type { EmployerJobPost, JobPostStatus } from "@/types";

interface EmployerState {
  jobPosts: EmployerJobPost[];
  isLoading: boolean;
  hasFetched: boolean;
  fetchJobPosts: () => Promise<void>;
  addJobPost: (
    post: Omit<EmployerJobPost, "id" | "status" | "createdAt">
  ) => Promise<EmployerJobPost>;
  updateJobPostStatus: (id: string, status: JobPostStatus) => void;
  updateJobPost: (id: string, updates: Partial<EmployerJobPost>) => void;
  removeJobPost: (id: string) => void;
}

export const useEmployerStore = create<EmployerState>()(
  devtools(
    (set, get) => ({
      jobPosts: [],
      isLoading: false,
      hasFetched: false,

      fetchJobPosts: async () => {
        if (get().hasFetched) return;
        set({ isLoading: true }, false, "employers/fetchStart");
        await new Promise((res) => setTimeout(res, 200));
        set(
          {
            jobPosts: mockData.employers as EmployerJobPost[],
            isLoading: false,
            hasFetched: true,
          },
          false,
          "employers/fetchSuccess"
        );
      },

      addJobPost: async (payload) => {
        set({ isLoading: true }, false, "employers/addStart");
        await new Promise((res) => setTimeout(res, 300));
        const newPost: EmployerJobPost = {
          ...payload,
          id: `emp-${Date.now().toString().slice(-4)}`,
          status: "Pending Approval",
          createdAt: new Date().toISOString(),
        };
        set(
          (state) => ({
            jobPosts: [newPost, ...state.jobPosts],
            isLoading: false,
          }),
          false,
          "employers/addSuccess"
        );
        return newPost;
      },

      updateJobPostStatus: (id, status) =>
        set(
          (state) => ({
            jobPosts: state.jobPosts.map((p) =>
              p.id === id ? { ...p, status } : p
            ),
          }),
          false,
          "employers/updateStatus"
        ),

      updateJobPost: (id, updates) =>
        set(
          (state) => ({
            jobPosts: state.jobPosts.map((p) =>
              p.id === id ? { ...p, ...updates } : p
            ),
          }),
          false,
          "employers/updateJobPost"
        ),

      removeJobPost: (id) =>
        set(
          (state) => ({
            jobPosts: state.jobPosts.filter((p) => p.id !== id),
          }),
          false,
          "employers/removeJobPost"
        ),
    }),
    { name: "EmployerStore" }
  )
);

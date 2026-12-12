import { create } from "zustand";
import { devtools } from "zustand/middleware";
import mockData from "@/data/mockData.json";
import type {
  Candidate,
  CandidateFilters,
  ProfileStatus,
  VerificationStatus,
} from "@/types";

interface CandidateState {
  candidates: Candidate[];
  isLoading: boolean;
  hasFetched: boolean;
  filters: CandidateFilters;
  fetchCandidates: () => Promise<void>;
  setFilter: <K extends keyof CandidateFilters>(
    key: K,
    value: CandidateFilters[K]
  ) => void;
  resetFilters: () => void;
  addCandidate: (
    candidate: Omit<
      Candidate,
      "id" | "createdAt" | "verificationStatus" | "profileStatus"
    >
  ) => Promise<Candidate>;
  updateCandidateStatus: (
    id: string,
    profileStatus: ProfileStatus,
    correctionNote?: string
  ) => void;
  updateVerificationStatus: (
    id: string,
    verificationStatus: VerificationStatus,
    adminNote: string,
    reviewedBy: string
  ) => void;
  updateCandidateBasicInfo: (
    id: string,
    updates: Partial<
      Pick<
        Candidate,
        | "firstName"
        | "displayName"
        | "fullLegalName"
        | "phone"
        | "email"
        | "currentState"
        | "currentCity"
        | "preferredState"
        | "preferredCity"
      >
    >
  ) => void;
}

const initialFilters: CandidateFilters = {
  search: "",
  state: "",
  jobCategory: "",
  arrangement: "",
  minSalary: 0,
  maxSalary: 500000,
  minExperience: 0,
  availability: "",
};

export const useCandidateStore = create<CandidateState>()(
  devtools(
    (set, get) => ({
      candidates: [],
      isLoading: false,
      hasFetched: false,
      filters: initialFilters,

      fetchCandidates: async () => {
        if (get().hasFetched) return;
        set({ isLoading: true }, false, "candidates/fetchStart");
        // Simulated network delay (ready for Supabase replacement)
        await new Promise((res) => setTimeout(res, 250));
        set(
          {
            candidates: mockData.candidates as Candidate[],
            isLoading: false,
            hasFetched: true,
          },
          false,
          "candidates/fetchSuccess"
        );
      },

      setFilter: (key, value) =>
        set(
          (state) => ({
            filters: { ...state.filters, [key]: value },
          }),
          false,
          `candidates/setFilter_${String(key)}`
        ),

      resetFilters: () =>
        set({ filters: initialFilters }, false, "candidates/resetFilters"),

      addCandidate: async (payload) => {
        set({ isLoading: true }, false, "candidates/addStart");
        await new Promise((res) => setTimeout(res, 300));
        const newCandidate: Candidate = {
          ...payload,
          id: `cand-${Date.now().toString().slice(-4)}`,
          verificationStatus: "Pending Verification",
          profileStatus: "Pending Review",
          createdAt: new Date().toISOString(),
        };
        set(
          (state) => ({
            candidates: [newCandidate, ...state.candidates],
            isLoading: false,
          }),
          false,
          "candidates/addSuccess"
        );
        return newCandidate;
      },

      updateCandidateStatus: (id, profileStatus, correctionNote) =>
        set(
          (state) => ({
            candidates: state.candidates.map((c) =>
              c.id === id
                ? {
                    ...c,
                    profileStatus,
                    correctionNote: correctionNote ?? c.correctionNote,
                  }
                : c
            ),
          }),
          false,
          "candidates/updateProfileStatus"
        ),

      updateVerificationStatus: (
        id,
        verificationStatus,
        adminNote,
        reviewedBy
      ) =>
        set(
          (state) => ({
            candidates: state.candidates.map((c) =>
              c.id === id
                ? {
                    ...c,
                    verificationStatus,
                    adminNote,
                    reviewedBy,
                    reviewedAt: new Date().toISOString(),
                  }
                : c
            ),
          }),
          false,
          "candidates/updateVerificationStatus"
        ),

      updateCandidateBasicInfo: (id, updates) =>
        set(
          (state) => ({
            candidates: state.candidates.map((c) =>
              c.id === id ? { ...c, ...updates } : c
            ),
          }),
          false,
          "candidates/updateBasicInfo"
        ),
    }),
    { name: "CandidateStore" }
  )
);

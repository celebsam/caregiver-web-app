import { create } from "zustand";
import { devtools } from "zustand/middleware";
import mockData from "@/data/mockData.json";
import type { AdminUser, AuditLog } from "@/types";

interface AdminState {
  currentAdmin: AdminUser | null;
  auditLogs: AuditLog[];
  hasFetchedLogs: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  fetchAuditLogs: () => Promise<void>;
  addAuditLog: (
    log: Omit<AuditLog, "id" | "timestamp" | "adminName" | "adminRole">
  ) => void;
}

const DEMO_ADMINS: Record<string, { password: string; user: AdminUser }> = {
  "verifier@caregiver.ng": {
    password: "password123",
    user: {
      id: "adm-01",
      name: "Chioma Okafor",
      email: "verifier@caregiver.ng",
      role: "Authorised Verifier",
      canViewIdDocuments: true,
    },
  },
  "admin@caregiver.ng": {
    password: "password123",
    user: {
      id: "adm-02",
      name: "Tunde Adeyemi",
      email: "admin@caregiver.ng",
      role: "Standard Admin",
      canViewIdDocuments: false,
    },
  },
};

export const useAdminStore = create<AdminState>()(
  devtools(
    (set, get) => ({
      currentAdmin: null,
      auditLogs: [],
      hasFetchedLogs: false,

      login: (email, password) => {
        const record = DEMO_ADMINS[email.trim().toLowerCase()];
        if (record && record.password === password) {
          set({ currentAdmin: record.user }, false, "admin/loginSuccess");
          return true;
        }
        return false;
      },

      logout: () => set({ currentAdmin: null }, false, "admin/logout"),

      fetchAuditLogs: async () => {
        if (get().hasFetchedLogs) return;
        await new Promise((res) => setTimeout(res, 150));
        set(
          {
            auditLogs: mockData.auditLogs as AuditLog[],
            hasFetchedLogs: true,
          },
          false,
          "admin/fetchAuditLogs"
        );
      },

      addAuditLog: (payload) => {
        const admin = get().currentAdmin;
        if (!admin) return;
        const newLog: AuditLog = {
          ...payload,
          id: `log-${Date.now().toString().slice(-4)}`,
          timestamp: new Date().toISOString(),
          adminName: admin.name,
          adminRole: admin.role,
        };
        set(
          (state) => ({
            auditLogs: [newLog, ...state.auditLogs],
          }),
          false,
          "admin/addAuditLog"
        );
      },
    }),
    { name: "AdminStore" }
  )
);

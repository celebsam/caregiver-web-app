"use client";

import { useEffect } from "react";
import { useEnquiryStore } from "@/store/useEnquiryStore";
import { useAdminStore } from "@/store/useAdminStore";
import type { EnquiryStatus } from "@/types";

export default function AdminEnquiriesPage() {
  const { enquiries, fetchEnquiries, updateEnquiryStatus } = useEnquiryStore();
  const { addAuditLog } = useAdminStore();

  useEffect(() => {
    fetchEnquiries();
  }, [fetchEnquiries]);

  const handleStatusChange = (id: string, status: EnquiryStatus) => {
    updateEnquiryStatus(id, status);
    addAuditLog({
      action: "Enquiry Status Updated",
      targetType: "Enquiry",
      targetId: id,
      details: `Marked enquiry ${id} as ${status}.`,
    });
  };

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-ink">Enquiries & Requests</h1>
      <p className="mt-1 text-sm text-muted">
        Manage employer interview requests and general contact messages.
      </p>

      <div className="mt-6 space-y-4">
        {enquiries.map((enq) => (
          <div
            key={enq.id}
            className="rounded-2xl border border-line bg-white p-6 shadow-sm"
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="rounded-md bg-brand-soft px-2 py-0.5 text-[11px] font-semibold text-brand">
                    {enq.type}
                  </span>
                  <h2 className="text-base font-bold text-ink">
                    {enq.subject}
                  </h2>
                </div>
                <p className="mt-1 text-xs text-muted">
                  From <strong className="text-ink">{enq.senderName}</strong> •{" "}
                  {enq.senderPhone} • {enq.senderEmail}
                </p>
                <p className="mt-3 text-sm text-muted">{enq.message}</p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <select
                  value={enq.status}
                  onChange={(e) =>
                    handleStatusChange(enq.id, e.target.value as EnquiryStatus)
                  }
                  className="rounded-xl border border-line bg-tint/40 px-3 py-2 text-xs font-semibold text-ink outline-none focus:border-brand"
                >
                  <option value="New">New</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

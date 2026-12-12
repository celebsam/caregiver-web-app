"use client";

import { useEffect } from "react";
import { useAdminStore } from "@/store/useAdminStore";

export default function AdminAuditLogsPage() {
  const { auditLogs, fetchAuditLogs } = useAdminStore();

  useEffect(() => {
    fetchAuditLogs();
  }, [fetchAuditLogs]);

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-ink">Security Audit Logs</h1>
      <p className="mt-1 text-sm text-muted">
        Tracks all access to private identity documents and verification-status
        changes.
      </p>

      <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-line bg-tint/50 text-xs font-semibold uppercase text-muted">
              <tr>
                <th className="px-5 py-3.5">Timestamp</th>
                <th className="px-5 py-3.5">Admin</th>
                <th className="px-5 py-3.5">Action</th>
                <th className="px-5 py-3.5">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {auditLogs.map((log) => (
                <tr key={log.id} className="hover:bg-tint/20">
                  <td className="whitespace-nowrap px-5 py-3.5 text-xs text-muted">
                    {new Date(log.timestamp).toLocaleString()}
                  </td>
                  <td className="px-5 py-3.5">
                    <p className="text-xs font-semibold text-ink">
                      {log.adminName}
                    </p>
                    <p className="text-[11px] text-muted">{log.adminRole}</p>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="rounded-full bg-tint px-2.5 py-1 text-xs font-semibold text-ink">
                      {log.action}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-xs text-muted">
                    {log.details}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

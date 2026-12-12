"use client";

import { useEffect, useState } from "react";
import {
  Search,
  ShieldCheck,
  Eye,
  Lock,
  X,
  CheckCircle2,
  XCircle,
  AlertTriangle,
} from "lucide-react";
import { useCandidateStore } from "@/store/useCandidateStore";
import { useAdminStore } from "@/store/useAdminStore";
import type { Candidate, ProfileStatus, VerificationStatus } from "@/types";

export default function AdminCandidatesPage() {
  const {
    candidates,
    fetchCandidates,
    updateCandidateStatus,
    updateVerificationStatus,
  } = useCandidateStore();
  const { currentAdmin, addAuditLog } = useAdminStore();

  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Candidate | null>(null);
  const [showIdDoc, setShowIdDoc] = useState(false);
  const [adminNote, setAdminNote] = useState("");
  const [correctionNote, setCorrectionNote] = useState("");

  useEffect(() => {
    fetchCandidates();
  }, [fetchCandidates]);

  const filtered = candidates.filter((c) => {
    const q = search.toLowerCase();
    return (
      c.fullLegalName.toLowerCase().includes(q) ||
      c.jobCategory.toLowerCase().includes(q) ||
      c.currentState.toLowerCase().includes(q)
    );
  });

  const handleOpenReview = (cand: Candidate) => {
    setSelected(cand);
    setShowIdDoc(false);
    setAdminNote(cand.adminNote || "");
    setCorrectionNote(cand.correctionNote || "");
  };

  const handleViewIdDocument = () => {
    if (!selected || !currentAdmin?.canViewIdDocuments) return;
    setShowIdDoc(true);
    addAuditLog({
      action: "ID Document Viewed",
      targetType: "ID Document",
      targetId: selected.id,
      details: `Accessed private ${selected.idType} for ${selected.fullLegalName}.`,
    });
  };

  const handleVerificationChange = (status: VerificationStatus) => {
    if (!selected || !currentAdmin) return;
    updateVerificationStatus(
      selected.id,
      status,
      adminNote,
      `${currentAdmin.name} (${currentAdmin.role})`
    );
    addAuditLog({
      action: "Verification Status Changed",
      targetType: "Candidate",
      targetId: selected.id,
      details: `Marked ${selected.displayName} as ${status}. Note: ${adminNote || "None"}`,
    });
    setSelected({
      ...selected,
      verificationStatus: status,
      adminNote,
      reviewedAt: new Date().toISOString(),
    });
  };

  const handleProfileStatusChange = (status: ProfileStatus) => {
    if (!selected) return;
    updateCandidateStatus(selected.id, status, correctionNote);
    addAuditLog({
      action: `Candidate ${status}`,
      targetType: "Candidate",
      targetId: selected.id,
      details: `Updated profile status of ${selected.displayName} to ${status}.`,
    });
    setSelected({ ...selected, profileStatus: status, correctionNote });
  };

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-ink">
            Candidates & ID Verification
          </h1>
          <p className="mt-1 text-sm text-muted">
            Review job-seeker applications, verify legal names against IDs, and
            approve public profiles.
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted" />
          <input
            type="text"
            placeholder="Search legal name, role, state..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-line bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-brand"
          />
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-line bg-tint/50 text-xs font-semibold uppercase text-muted">
              <tr>
                <th className="px-5 py-3.5">Full Legal Name</th>
                <th className="px-5 py-3.5">Role & Location</th>
                <th className="px-5 py-3.5">ID Status</th>
                <th className="px-5 py-3.5">Profile Status</th>
                <th className="px-5 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filtered.map((cand) => (
                <tr key={cand.id} className="hover:bg-tint/20">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-ink">
                      {cand.fullLegalName}
                    </p>
                    <p className="text-xs text-muted">{cand.phone}</p>
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-medium text-ink">{cand.jobCategory}</p>
                    <p className="text-xs text-muted">
                      {cand.currentCity}, {cand.currentState}
                    </p>
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                        cand.verificationStatus === "Verified"
                          ? "bg-emerald-50 text-emerald-700"
                          : cand.verificationStatus === "Verification Failed"
                          ? "bg-red-50 text-red-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {cand.verificationStatus}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <span className="rounded-full bg-tint px-2.5 py-1 text-xs font-semibold text-ink">
                      {cand.profileStatus}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => handleOpenReview(cand)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-brand-soft px-3 py-1.5 text-xs font-semibold text-brand hover:bg-brand hover:text-white"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Review
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Candidate Review Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between border-b border-line pb-4">
              <div>
                <h2 className="text-xl font-bold text-ink">
                  {selected.fullLegalName}
                </h2>
                <p className="text-xs text-muted">
                  Public Display Name: {selected.displayName} •{" "}
                  {selected.jobCategory}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg p-1.5 text-muted hover:bg-tint"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Identity Verification Section */}
            <div className="mt-5 rounded-xl border border-line bg-tint/40 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-brand" />
                  <h3 className="text-sm font-bold text-ink">
                    Identity Verification ({selected.idType})
                  </h3>
                </div>
                <span className="text-xs font-medium text-muted">
                  ID: {selected.idNumberMasked}
                </span>
              </div>

              {currentAdmin?.canViewIdDocuments ? (
                <div className="mt-3">
                  {!showIdDoc ? (
                    <button
                      type="button"
                      onClick={handleViewIdDocument}
                      className="inline-flex items-center gap-2 rounded-lg border border-brand/30 bg-white px-3.5 py-2 text-xs font-semibold text-brand hover:bg-brand-soft"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      View Private ID Document (Logged)
                    </button>
                  ) : (
                    <div className="rounded-lg border border-line bg-white p-3 text-xs text-muted">
                      <p className="font-semibold text-ink">
                        ID Document Preview (Simulated)
                      </p>
                      <p className="mt-1">
                        Legal Name on Document:{" "}
                        <strong className="text-ink">
                          {selected.fullLegalName}
                        </strong>
                      </p>
                      <p className="mt-0.5">
                        Document Type: {selected.idType} (
                        {selected.idNumberMasked})
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="mt-3 flex items-center gap-2 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">
                  <Lock className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    Restricted: Only Authorised Verifiers can view private ID
                    documents.
                  </span>
                </div>
              )}

              <div className="mt-4">
                <label className="mb-1 block text-xs font-medium text-ink">
                  Internal Verification Note
                </label>
                <input
                  type="text"
                  value={adminNote}
                  onChange={(e) => setAdminNote(e.target.value)}
                  className="w-full rounded-lg border border-line bg-white px-3 py-2 text-xs outline-none focus:border-brand"
                  placeholder="e.g. Name matches NIN slip exactly..."
                />
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleVerificationChange("Verified")}
                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Mark Verified
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleVerificationChange("Pending Verification")
                  }
                  className="inline-flex items-center gap-1 rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-600"
                >
                  Mark Pending
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleVerificationChange("Verification Failed")
                  }
                  className="inline-flex items-center gap-1 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
                >
                  <XCircle className="h-3.5 w-3.5" />
                  Mark Failed
                </button>
              </div>
            </div>

            {/* Profile Moderation */}
            <div className="mt-5">
              <h3 className="text-sm font-bold text-ink">Profile Moderation</h3>
              <div className="mt-2">
                <label className="mb-1 block text-xs font-medium text-ink">
                  Correction Note (if requesting changes)
                </label>
                <input
                  type="text"
                  value={correctionNote}
                  onChange={(e) => setCorrectionNote(e.target.value)}
                  className="w-full rounded-lg border border-line px-3 py-2 text-xs outline-none focus:border-brand"
                  placeholder="e.g. Please update full legal name to match ID..."
                />
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleProfileStatusChange("Approved")}
                  className="rounded-lg bg-brand px-3.5 py-2 text-xs font-semibold text-white hover:bg-brand-dark"
                >
                  Approve & Publish
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleProfileStatusChange("Corrections Requested")
                  }
                  className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-800 hover:bg-amber-100"
                >
                  <AlertTriangle className="h-3.5 w-3.5" />
                  Request Corrections
                </button>
                <button
                  type="button"
                  onClick={() => handleProfileStatusChange("Rejected")}
                  className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
                >
                  Reject
                </button>
                <button
                  type="button"
                  onClick={() => handleProfileStatusChange("Deactivated")}
                  className="rounded-lg border border-line px-3.5 py-2 text-xs font-semibold text-muted hover:bg-tint"
                >
                  Deactivate
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

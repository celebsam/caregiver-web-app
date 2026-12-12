"use client";

import { useEffect, useState } from "react";
import { Search, CheckCircle2, Trash2 } from "lucide-react";
import { useEmployerStore } from "@/store/useEmployerStore";
import { useAdminStore } from "@/store/useAdminStore";
import { formatNaira } from "@/lib/constants";

export default function AdminEmployersPage() {
  const { jobPosts, fetchJobPosts, updateJobPostStatus, removeJobPost } =
    useEmployerStore();
  const { addAuditLog } = useAdminStore();
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchJobPosts();
  }, [fetchJobPosts]);

  const filtered = jobPosts.filter((p) => {
    const q = search.toLowerCase();
    return (
      p.employerName.toLowerCase().includes(q) ||
      p.workerCategory.toLowerCase().includes(q) ||
      p.state.toLowerCase().includes(q)
    );
  });

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-ink">
            Employer Job Postings
          </h1>
          <p className="mt-1 text-sm text-muted">
            Approve, review, or remove domestic staff vacancies submitted by
            employers.
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted" />
          <input
            type="text"
            placeholder="Search employer, role, state..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-line bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-brand"
          />
        </div>
      </div>

      <div className="mt-6 space-y-4">
        {filtered.map((post) => (
          <div
            key={post.id}
            className="rounded-2xl border border-line bg-white p-6 shadow-sm"
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div>
                <div className="flex items-center gap-2.5">
                  <h2 className="text-base font-bold text-ink">
                    {post.workerCategory} ({post.numberOfWorkers} needed)
                  </h2>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      post.status === "Approved"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    {post.status}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted">
                  Employer: <strong className="text-ink">{post.employerName}</strong>{" "}
                  • {post.phone} • {post.email}
                </p>
                <p className="mt-2 text-sm text-muted">{post.jobDescription}</p>
                <div className="mt-3 flex flex-wrap gap-4 text-xs text-muted">
                  <span>
                    Location:{" "}
                    <strong className="text-ink">
                      {post.city}, {post.state}
                    </strong>
                  </span>
                  <span>
                    Salary:{" "}
                    <strong className="text-ink">
                      {formatNaira(post.salaryOfferedMin)} –{" "}
                      {formatNaira(post.salaryOfferedMax)}
                    </strong>
                  </span>
                  <span>
                    Schedule:{" "}
                    <strong className="text-ink">{post.daysAndHours}</strong>
                  </span>
                </div>
              </div>

              <div className="flex shrink-0 gap-2">
                {post.status !== "Approved" && (
                  <button
                    type="button"
                    onClick={() => {
                      updateJobPostStatus(post.id, "Approved");
                      addAuditLog({
                        action: "Job Post Approved",
                        targetType: "Employer",
                        targetId: post.id,
                        details: `Approved job post for ${post.employerName} (${post.workerCategory}).`,
                      });
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Approve
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    removeJobPost(post.id);
                    addAuditLog({
                      action: "Job Post Removed",
                      targetType: "Employer",
                      targetId: post.id,
                      details: `Removed job post for ${post.employerName}.`,
                    });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

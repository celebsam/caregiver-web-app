"use client";

import { useEffect } from "react";
import Link from "next/link";
import {
  Users,
  UserCheck,
  Briefcase,
  MessageSquare,
  ArrowRight,
  ShieldAlert,
} from "lucide-react";
import { useCandidateStore } from "@/store/useCandidateStore";
import { useEmployerStore } from "@/store/useEmployerStore";
import { useEnquiryStore } from "@/store/useEnquiryStore";

export default function AdminOverviewPage() {
  const { candidates, fetchCandidates } = useCandidateStore();
  const { jobPosts, fetchJobPosts } = useEmployerStore();
  const { enquiries, fetchEnquiries } = useEnquiryStore();

  useEffect(() => {
    fetchCandidates();
    fetchJobPosts();
    fetchEnquiries();
  }, [fetchCandidates, fetchJobPosts, fetchEnquiries]);

  const approvedCount = candidates.filter(
    (c) => c.profileStatus === "Approved"
  ).length;
  const pendingVerificationCount = candidates.filter(
    (c) => c.verificationStatus === "Pending Verification"
  ).length;
  const newEnquiriesCount = enquiries.filter((e) => e.status === "New").length;

  const stats = [
    {
      label: "Total Job Seekers",
      value: candidates.length,
      icon: Users,
      color: "bg-brand-soft text-brand",
      href: "/admin/candidates",
    },
    {
      label: "Approved Candidates",
      value: approvedCount,
      icon: UserCheck,
      color: "bg-emerald-50 text-emerald-600",
      href: "/admin/candidates",
    },
    {
      label: "Pending ID Reviews",
      value: pendingVerificationCount,
      icon: ShieldAlert,
      color: "bg-amber-50 text-amber-600",
      href: "/admin/candidates",
    },
    {
      label: "Employer Job Posts",
      value: jobPosts.length,
      icon: Briefcase,
      color: "bg-indigo-50 text-indigo-600",
      href: "/admin/employers",
    },
    {
      label: "New Enquiries",
      value: newEnquiriesCount,
      icon: MessageSquare,
      color: "bg-rose-50 text-rose-600",
      href: "/admin/enquiries",
    },
  ];

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-ink">Dashboard Overview</h1>
      <p className="mt-1 text-sm text-muted">
        Manage candidate registrations, ID verifications, employer job posts,
        and enquiries.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="rounded-2xl border border-line bg-white p-5 shadow-sm transition hover:border-brand/40"
            >
              <div
                className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${stat.color}`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <p className="mt-4 text-2xl font-extrabold text-ink">
                {stat.value}
              </p>
              <p className="mt-0.5 text-xs font-medium text-muted">
                {stat.label}
              </p>
            </Link>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-ink">
              Recent Candidate Registrations
            </h2>
            <Link
              href="/admin/candidates"
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline"
            >
              Manage all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-4 divide-y divide-line">
            {candidates.slice(0, 5).map((c) => (
              <div
                key={c.id}
                className="flex items-center justify-between py-3 text-sm"
              >
                <div>
                  <p className="font-semibold text-ink">{c.fullLegalName}</p>
                  <p className="text-xs text-muted">
                    {c.jobCategory} • {c.currentState}
                  </p>
                </div>
                <span className="rounded-full bg-tint px-2.5 py-1 text-xs font-semibold text-ink">
                  {c.profileStatus}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-ink">Recent Enquiries</h2>
            <Link
              href="/admin/enquiries"
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline"
            >
              Manage all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-4 divide-y divide-line">
            {enquiries.slice(0, 5).map((enq) => (
              <div
                key={enq.id}
                className="flex items-center justify-between py-3 text-sm"
              >
                <div>
                  <p className="font-semibold text-ink">{enq.subject}</p>
                  <p className="text-xs text-muted">From {enq.senderName}</p>
                </div>
                <span className="rounded-full bg-tint px-2.5 py-1 text-xs font-semibold text-ink">
                  {enq.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ShieldCheck,
  MapPin,
  Clock,
  Briefcase,
  CheckCircle2,
  Lock,
  Send,
  Sparkles,
  Calendar,
} from "lucide-react";
import { useCandidateStore } from "@/store/useCandidateStore";
import { useEnquiryStore } from "@/store/useEnquiryStore";
import { formatNaira } from "@/lib/constants";

function CandidateProfileContent() {
  const params = useParams<{ id: string }>();
  const id = params?.id ?? "";
  const { candidates, isLoading, fetchCandidates } = useCandidateStore();
  const { addEnquiry } = useEnquiryStore();

  const [enquiryForm, setEnquiryForm] = useState({
    senderName: "",
    senderPhone: "",
    senderEmail: "",
    message: "",
  });
  const [enquirySent, setEnquirySent] = useState(false);

  useEffect(() => {
    fetchCandidates();
  }, [fetchCandidates]);

  const candidate = candidates.find(
    (c) => c.id === id && c.profileStatus === "Approved"
  );

  const similarCandidates = candidates
    .filter((c) => c.profileStatus === "Approved" && c.id !== id)
    .slice(0, 3);

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!candidate) return;
    await addEnquiry({
      type: "Candidate Enquiry",
      senderName: enquiryForm.senderName,
      senderPhone: enquiryForm.senderPhone,
      senderEmail: enquiryForm.senderEmail,
      candidateId: candidate.id,
      candidateName: candidate.displayName,
      subject: `Interview / Contact Request for ${candidate.displayName} (${candidate.jobCategory})`,
      message: enquiryForm.message,
    });
    setEnquirySent(true);
    setEnquiryForm({
      senderName: "",
      senderPhone: "",
      senderEmail: "",
      message: "",
    });
  };

  if (isLoading && candidates.length === 0) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="h-64 animate-pulse rounded-3xl bg-tint" />
      </div>
    );
  }

  if (!candidate) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-ink">
          Candidate Profile Not Found
        </h1>
        <p className="mt-2 text-sm text-muted">
          This profile may still be under review or is no longer active.
        </p>
        <Link
          href="/candidates"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Candidate Directory
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-tint/30 pb-20 pt-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <Link
          href="/candidates"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-brand"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Candidate Directory
        </Link>

        {/* Hero Profile Header */}
        <div className="mt-5 rounded-3xl border border-line bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              {candidate.profilePhoto ? (
                <img
                  src={candidate.profilePhoto}
                  alt={candidate.displayName}
                  className="h-24 w-24 rounded-3xl object-cover ring-4 ring-brand-soft"
                />
              ) : (
                <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-brand-soft text-3xl font-bold text-brand">
                  {candidate.firstName[0]}
                </div>
              )}

              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                    {candidate.displayName}
                  </h1>
                  {candidate.verificationStatus === "Verified" && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                      <ShieldCheck className="h-4 w-4" />
                      ID Checked
                    </span>
                  )}
                </div>
                <p className="mt-1 text-base font-semibold text-brand">
                  {candidate.jobCategory}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-brand" />
                    {candidate.currentCity}, {candidate.currentState}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-brand" />
                    {candidate.experienceYears} years experience
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-brand" />
                    Availability: {candidate.availability}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-start gap-2 rounded-2xl bg-tint/60 p-4 md:items-end">
              <span className="text-xs font-medium text-muted">
                Expected Monthly Salary
              </span>
              <span className="text-xl font-extrabold text-ink">
                {formatNaira(candidate.expectedSalaryMin)} –{" "}
                {formatNaira(candidate.expectedSalaryMax)}
              </span>
              <span className="text-[11px] text-muted">
                Negotiable based on duties & arrangement
              </span>
            </div>
          </div>
        </div>

        {/* Main 2-Column Content */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Left Column (8 cols) */}
          <div className="space-y-6 lg:col-span-8">
            {/* About / Introduction */}
            <section className="rounded-3xl border border-line bg-white p-6 shadow-sm sm:p-7">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-brand" />
                <h2 className="text-lg font-bold text-ink">
                  Professional Summary
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                {candidate.shortIntro}
              </p>
            </section>

            {/* Work Experience */}
            <section className="rounded-3xl border border-line bg-white p-6 shadow-sm sm:p-7">
              <div className="flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-brand" />
                <h2 className="text-lg font-bold text-ink">
                  Previous Work Experience
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                {candidate.previousExperience}
              </p>

              <div className="mt-5 grid gap-3 rounded-2xl bg-tint/40 p-4 sm:grid-cols-2">
                <div>
                  <span className="text-xs text-muted">
                    Total Experience
                  </span>
                  <p className="text-sm font-bold text-ink">
                    {candidate.experienceYears} Years
                  </p>
                </div>
                <div>
                  <span className="text-xs text-muted">
                    Preferred Work Locations
                  </span>
                  <p className="text-sm font-bold text-ink">
                    {candidate.preferredCity}, {candidate.preferredState}
                  </p>
                </div>
              </div>
            </section>

            {/* Skills & Competencies */}
            <section className="rounded-3xl border border-line bg-white p-6 shadow-sm sm:p-7">
              <h2 className="text-lg font-bold text-ink">
                Core Skills & Competencies
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {candidate.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-tint/40 px-3.5 py-2 text-xs font-semibold text-ink"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-brand" />
                    {skill}
                  </span>
                ))}
              </div>
            </section>

            {/* Verification & Privacy Assurance */}
            <section className="rounded-3xl border border-emerald-200 bg-emerald-50/50 p-6 sm:p-7">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                  <Lock className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-ink">
                    Identity Verification & Privacy Protection
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {candidate.displayName} has completed CaregiverNG’s
                    mandatory government ID name-matching review. For privacy
                    and safety, full legal names, phone numbers, home
                    addresses, and ID documents are kept strictly confidential
                    and shared only through an approved employer enquiry.
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* Right Sticky Sidebar (4 cols) */}
          <div className="space-y-6 lg:col-span-4">
            {/* Working Arrangements */}
            <div className="rounded-3xl border border-line bg-white p-6 shadow-sm">
              <h3 className="text-sm font-bold uppercase tracking-wider text-muted">
                Preferred Arrangements
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {candidate.preferredArrangement.map((arr) => (
                  <span
                    key={arr}
                    className="rounded-lg bg-brand-soft px-3 py-1.5 text-xs font-semibold text-brand"
                  >
                    {arr}
                  </span>
                ))}
              </div>
            </div>

            {/* Inline Enquiry Form */}
            <div className="sticky top-24 rounded-3xl border border-line bg-white p-6 shadow-md">
              <h3 className="text-lg font-bold text-ink">
                Request Contact / Interview
              </h3>
              <p className="mt-1 text-xs text-muted">
                Send an enquiry for {candidate.displayName}. Our team will
                coordinate the introduction.
              </p>

              {enquirySent ? (
                <div className="mt-5 rounded-2xl bg-emerald-50 p-5 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
                  <h4 className="mt-2.5 text-sm font-bold text-ink">
                    Enquiry Sent!
                  </h4>
                  <p className="mt-1 text-xs text-muted">
                    We have received your request for {candidate.displayName}{" "}
                    and will contact you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setEnquirySent(false)}
                    className="mt-4 text-xs font-semibold text-brand hover:underline"
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleEnquirySubmit} className="mt-5 space-y-3.5">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-ink">
                      Your Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={enquiryForm.senderName}
                      onChange={(e) =>
                        setEnquiryForm({
                          ...enquiryForm,
                          senderName: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                      placeholder="e.g. Mrs. Funke Cole"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-ink">
                      Phone Number *
                    </label>
                    <input
                      required
                      type="tel"
                      value={enquiryForm.senderPhone}
                      onChange={(e) =>
                        setEnquiryForm({
                          ...enquiryForm,
                          senderPhone: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                      placeholder="+234 803 000 0000"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-ink">
                      Email Address *
                    </label>
                    <input
                      required
                      type="email"
                      value={enquiryForm.senderEmail}
                      onChange={(e) =>
                        setEnquiryForm({
                          ...enquiryForm,
                          senderEmail: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-ink">
                      Message / Interview Details *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={enquiryForm.message}
                      onChange={(e) =>
                        setEnquiryForm({
                          ...enquiryForm,
                          message: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                      placeholder="Share your location, preferred start date, and interview availability..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-dark"
                  >
                    <Send className="h-4 w-4" />
                    Send Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Similar Verified Candidates */}
        {similarCandidates.length > 0 && (
          <section className="mt-14 border-t border-line pt-10">
            <h2 className="text-xl font-bold text-ink">
              Other Verified Candidates
            </h2>
            <div className="mt-5 grid gap-5 md:grid-cols-3">
              {similarCandidates.map((cand) => (
                <Link
                  key={cand.id}
                  href={`/candidates/${cand.id}`}
                  className="flex items-center gap-4 rounded-2xl border border-line bg-white p-4 shadow-xs transition hover:border-brand/40 hover:shadow-md"
                >
                  {cand.profilePhoto ? (
                    <img
                      src={cand.profilePhoto}
                      alt={cand.displayName}
                      className="h-12 w-12 rounded-xl object-cover"
                    />
                  ) : (
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-soft font-bold text-brand">
                      {cand.firstName[0]}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-ink">
                      {cand.displayName}
                    </p>
                    <p className="truncate text-xs font-medium text-brand">
                      {cand.jobCategory}
                    </p>
                    <p className="text-xs text-muted">
                      {cand.currentCity}, {cand.currentState}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export default function CandidateProfilePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="h-64 animate-pulse rounded-3xl bg-tint" />
        </div>
      }
    >
      <CandidateProfileContent />
    </Suspense>
  );
}

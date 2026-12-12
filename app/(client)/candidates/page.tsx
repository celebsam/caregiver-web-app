"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  SlidersHorizontal,
  ShieldCheck,
  MapPin,
  Clock,
  Briefcase,
  X,
  Send,
  CheckCircle2,
  RotateCcw,
} from "lucide-react";
import { useCandidateStore } from "@/store/useCandidateStore";
import { useEnquiryStore } from "@/store/useEnquiryStore";
import {
  JOB_CATEGORIES,
  NIGERIAN_STATES,
  WORKING_ARRANGEMENTS,
  formatNaira,
} from "@/lib/constants";
import type { Candidate } from "@/types";

export default function CandidatesPage() {
  const {
    candidates,
    isLoading,
    fetchCandidates,
    filters,
    setFilter,
    resetFilters,
  } = useCandidateStore();
  const { addEnquiry } = useEnquiryStore();

  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(
    null
  );
  const [enquiryCandidate, setEnquiryCandidate] = useState<Candidate | null>(
    null
  );
  const [enquiryForm, setEnquiryForm] = useState({
    senderName: "",
    senderEmail: "",
    senderPhone: "",
    message: "",
  });
  const [enquirySuccess, setEnquirySuccess] = useState(false);

  useEffect(() => {
    fetchCandidates();
  }, [fetchCandidates]);

  const approvedCandidates = useMemo(() => {
    return candidates
      .filter((c) => c.profileStatus === "Approved")
      .filter((c) => {
        if (filters.search) {
          const q = filters.search.toLowerCase();
          const match =
            c.displayName.toLowerCase().includes(q) ||
            c.jobCategory.toLowerCase().includes(q) ||
            c.currentCity.toLowerCase().includes(q) ||
            c.skills.some((s) => s.toLowerCase().includes(q));
          if (!match) return false;
        }
        if (
          filters.state &&
          !c.currentState.toLowerCase().includes(filters.state.toLowerCase()) &&
          !c.preferredState.toLowerCase().includes(filters.state.toLowerCase())
        ) {
          return false;
        }
        if (filters.jobCategory && c.jobCategory !== filters.jobCategory) {
          return false;
        }
        if (
          filters.arrangement &&
          !c.preferredArrangement.includes(filters.arrangement as never)
        ) {
          return false;
        }
        if (c.experienceYears < filters.minExperience) {
          return false;
        }
        if (
          filters.maxSalary < 500000 &&
          c.expectedSalaryMin > filters.maxSalary
        ) {
          return false;
        }
        if (
          filters.availability &&
          c.availability.toLowerCase() !== filters.availability.toLowerCase()
        ) {
          return false;
        }
        return true;
      });
  }, [candidates, filters]);

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!enquiryCandidate) return;
    await addEnquiry({
      type: "Candidate Enquiry",
      senderName: enquiryForm.senderName,
      senderEmail: enquiryForm.senderEmail,
      senderPhone: enquiryForm.senderPhone,
      candidateId: enquiryCandidate.id,
      candidateName: enquiryCandidate.displayName,
      subject: `Interview / Contact Request for ${enquiryCandidate.displayName} (${enquiryCandidate.jobCategory})`,
      message: enquiryForm.message,
    });
    setEnquirySuccess(true);
    setEnquiryForm({
      senderName: "",
      senderEmail: "",
      senderPhone: "",
      message: "",
    });
  };

  return (
    <div className="bg-tint/30 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-ink">
            Find Domestic Staff
          </h1>
          <p className="mt-2 text-sm text-muted">
            Browse approved, ID-checked domestic professionals. Contact details
            and identity documents are kept private for safety.
          </p>
        </div>

        {/* Filters Bar */}
        <div className="mb-8 rounded-2xl border border-line bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold text-ink">
              <SlidersHorizontal className="h-4 w-4 text-brand" />
              Filter Candidates
            </div>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-brand"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Filters
            </button>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {/* Search */}
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted" />
              <input
                type="text"
                placeholder="Search name, skill, city..."
                value={filters.search}
                onChange={(e) => setFilter("search", e.target.value)}
                className="w-full rounded-xl border border-line bg-tint/40 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-brand"
              />
            </div>

            {/* State */}
            <select
              value={filters.state}
              onChange={(e) =>
                setFilter(
                  "state",
                  e.target.value === "Abuja (FCT)" ? "Abuja" : e.target.value
                )
              }
              className="w-full rounded-xl border border-line bg-tint/40 px-3 py-2.5 text-sm outline-none focus:border-brand"
            >
              <option value="">All States</option>
              {NIGERIAN_STATES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>

            {/* Job Category */}
            <select
              value={filters.jobCategory}
              onChange={(e) => setFilter("jobCategory", e.target.value)}
              className="w-full rounded-xl border border-line bg-tint/40 px-3 py-2.5 text-sm outline-none focus:border-brand"
            >
              <option value="">All Job Categories</option>
              {JOB_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            {/* Arrangement */}
            <select
              value={filters.arrangement}
              onChange={(e) => setFilter("arrangement", e.target.value)}
              className="w-full rounded-xl border border-line bg-tint/40 px-3 py-2.5 text-sm outline-none focus:border-brand"
            >
              <option value="">Any Arrangement</option>
              {WORKING_ARRANGEMENTS.map((arr) => (
                <option key={arr} value={arr}>
                  {arr}
                </option>
              ))}
            </select>

            {/* Experience */}
            <select
              value={filters.minExperience}
              onChange={(e) =>
                setFilter("minExperience", Number(e.target.value))
              }
              className="w-full rounded-xl border border-line bg-tint/40 px-3 py-2.5 text-sm outline-none focus:border-brand"
            >
              <option value={0}>Any Experience</option>
              <option value={2}>2+ Years Experience</option>
              <option value={5}>5+ Years Experience</option>
              <option value={7}>7+ Years Experience</option>
            </select>

            {/* Max Salary */}
            <select
              value={filters.maxSalary}
              onChange={(e) => setFilter("maxSalary", Number(e.target.value))}
              className="w-full rounded-xl border border-line bg-tint/40 px-3 py-2.5 text-sm outline-none focus:border-brand"
            >
              <option value={500000}>Any Salary Budget</option>
              <option value={80000}>Up to ₦80,000 / mo</option>
              <option value={120000}>Up to ₦120,000 / mo</option>
              <option value={160000}>Up to ₦160,000 / mo</option>
            </select>

            {/* Availability */}
            <select
              value={filters.availability}
              onChange={(e) => setFilter("availability", e.target.value)}
              className="w-full rounded-xl border border-line bg-tint/40 px-3 py-2.5 text-sm outline-none focus:border-brand"
            >
              <option value="">Any Availability</option>
              <option value="Immediate">Immediate</option>
              <option value="2 Weeks Notice">2 Weeks Notice</option>
            </select>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-5 flex items-center justify-between text-sm text-muted">
          <span>
            Showing <strong className="text-ink">{approvedCandidates.length}</strong>{" "}
            approved candidate{approvedCandidates.length === 1 ? "" : "s"}
          </span>
        </div>

        {/* Candidate Grid */}
        {isLoading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-72 animate-pulse rounded-2xl border border-line bg-white p-6"
              />
            ))}
          </div>
        ) : approvedCandidates.length === 0 ? (
          <div className="rounded-2xl border border-line bg-white p-12 text-center">
            <p className="text-base font-semibold text-ink">
              No candidates match your current filters
            </p>
            <p className="mt-1 text-sm text-muted">
              Try broadening your location, role, or salary range.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {approvedCandidates.map((cand) => (
              <div
                key={cand.id}
                className="flex flex-col justify-between rounded-2xl border border-line bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      {cand.profilePhoto ? (
                        <img
                          src={cand.profilePhoto}
                          alt={cand.displayName}
                          className="h-14 w-14 rounded-full object-cover ring-2 ring-brand-soft"
                        />
                      ) : (
                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-soft text-lg font-bold text-brand">
                          {cand.firstName[0]}
                        </div>
                      )}
                      <div>
                        <h2 className="text-base font-bold text-ink">
                          {cand.displayName}
                        </h2>
                        <p className="text-xs font-semibold text-brand">
                          {cand.jobCategory}
                        </p>
                      </div>
                    </div>
                    {cand.verificationStatus === "Verified" && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        ID Checked
                      </span>
                    )}
                  </div>

                  <p className="mt-3.5 line-clamp-2 text-sm text-muted">
                    {cand.shortIntro}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {cand.preferredArrangement.map((arr) => (
                      <span
                        key={arr}
                        className="rounded-md bg-tint px-2 py-0.5 text-[11px] font-medium text-ink"
                      >
                        {arr}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 space-y-2 border-t border-line pt-4 text-xs text-muted">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" />
                        Location
                      </span>
                      <span className="font-medium text-ink">
                        {cand.currentCity}, {cand.currentState}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" />
                        Experience
                      </span>
                      <span className="font-medium text-ink">
                        {cand.experienceYears} years
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <Briefcase className="h-3.5 w-3.5" />
                        Availability
                      </span>
                      <span className="font-medium text-ink">
                        {cand.availability}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Expected Salary</span>
                      <span className="font-semibold text-ink">
                        {formatNaira(cand.expectedSalaryMin)} –{" "}
                        {formatNaira(cand.expectedSalaryMax)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  <Link
                    href={`/candidates/${cand.id}`}
                    className="rounded-xl border border-line bg-white py-2.5 text-center text-xs font-semibold text-ink transition hover:bg-tint"
                  >
                    View Profile
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setEnquiryCandidate(cand);
                      setEnquirySuccess(false);
                    }}
                    className="rounded-xl bg-brand py-2.5 text-xs font-semibold text-white transition hover:bg-brand-dark"
                  >
                    Send Enquiry
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* View Profile Modal */}
      {selectedCandidate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                {selectedCandidate.profilePhoto ? (
                  <img
                    src={selectedCandidate.profilePhoto}
                    alt={selectedCandidate.displayName}
                    className="h-16 w-16 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-soft text-xl font-bold text-brand">
                    {selectedCandidate.firstName[0]}
                  </div>
                )}
                <div>
                  <h3 className="text-xl font-bold text-ink">
                    {selectedCandidate.displayName}
                  </h3>
                  <p className="text-sm font-medium text-brand">
                    {selectedCandidate.jobCategory}
                  </p>
                  {selectedCandidate.verificationStatus === "Verified" && (
                    <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      ID Checked
                    </span>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCandidate(null)}
                className="rounded-lg p-1.5 text-muted hover:bg-tint"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 space-y-4 text-sm">
              <div>
                <h4 className="font-semibold text-ink">Introduction</h4>
                <p className="mt-1 text-muted">{selectedCandidate.shortIntro}</p>
              </div>
              <div>
                <h4 className="font-semibold text-ink">Previous Experience</h4>
                <p className="mt-1 text-muted">
                  {selectedCandidate.previousExperience}
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-ink">Skills</h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedCandidate.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg bg-tint px-2.5 py-1 text-xs font-medium text-ink"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 rounded-xl bg-tint/50 p-4 text-xs">
                <div>
                  <span className="text-muted">Current Location</span>
                  <p className="font-semibold text-ink">
                    {selectedCandidate.currentCity},{" "}
                    {selectedCandidate.currentState}
                  </p>
                </div>
                <div>
                  <span className="text-muted">Preferred Work Location</span>
                  <p className="font-semibold text-ink">
                    {selectedCandidate.preferredCity}
                  </p>
                </div>
                <div>
                  <span className="text-muted">Expected Salary</span>
                  <p className="font-semibold text-ink">
                    {formatNaira(selectedCandidate.expectedSalaryMin)} –{" "}
                    {formatNaira(selectedCandidate.expectedSalaryMax)}
                  </p>
                </div>
                <div>
                  <span className="text-muted">Availability</span>
                  <p className="font-semibold text-ink">
                    {selectedCandidate.availability}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedCandidate(null)}
                className="rounded-xl border border-line px-4 py-2.5 text-sm font-semibold text-ink hover:bg-tint"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const cand = selectedCandidate;
                  setSelectedCandidate(null);
                  setEnquiryCandidate(cand);
                  setEnquirySuccess(false);
                }}
                className="rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark"
              >
                Send Enquiry / Request Contact
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Send Enquiry Modal */}
      {enquiryCandidate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-bold text-ink">
                  Request Contact / Interview
                </h3>
                <p className="text-xs text-muted">
                  Candidate: {enquiryCandidate.displayName} (
                  {enquiryCandidate.jobCategory})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEnquiryCandidate(null)}
                className="rounded-lg p-1.5 text-muted hover:bg-tint"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {enquirySuccess ? (
              <div className="mt-6 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                <h4 className="mt-3 text-base font-bold text-ink">
                  Enquiry Sent Successfully
                </h4>
                <p className="mt-1.5 text-sm text-muted">
                  Our team has received your request for{" "}
                  <strong>{enquiryCandidate.displayName}</strong> and will
                  contact you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setEnquiryCandidate(null)}
                  className="mt-5 w-full rounded-xl bg-brand py-2.5 text-sm font-semibold text-white hover:bg-brand-dark"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleEnquirySubmit} className="mt-5 space-y-4">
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
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand py-2.5 text-sm font-semibold text-white hover:bg-brand-dark"
                >
                  <Send className="h-4 w-4" />
                  Submit Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

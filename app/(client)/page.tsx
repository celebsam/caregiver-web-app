"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Search,
  ShieldCheck,
  UserCheck,
  Lock,
  ArrowRight,
  MapPin,
  Briefcase,
  Clock,
  Star,
  Award,
  FileCheck2,
  Building2,
} from "lucide-react";
import { useCandidateStore } from "@/store/useCandidateStore";
import Reveal from "@/components/ui/Reveal";
import {
  JOB_CATEGORIES,
  NIGERIAN_STATES,
  WORKING_ARRANGEMENTS,
  formatNaira,
} from "@/lib/constants";

const ROLE_DESCRIPTIONS: Record<string, string> = {
  "House Manager": "Full household oversight, staff supervision & budgeting",
  "Housekeeper / Cleaner": "Deep cleaning, laundry, ironing & home organization",
  "Nanny / Childcare Assistant": "Infant care, school runs, meal prep & homework",
  "Cook / Chef": "Nigerian & continental cuisine, meal planning & hygiene",
  "Laundry Assistant": "Delicate fabric care, steam ironing & wardrobe upkeep",
  Driver: "Executive & family driving, school runs & vehicle care",
  "Elderly Care Assistant": "Companionship, mobility support & medication reminders",
  "General Domestic Staff": "Compound upkeep, errands, gardening & support",
};

const TESTIMONIALS = [
  {
    quote:
      "Finding a trustworthy House Manager in Ikoyi used to take months of word-of-mouth. CaregiverNG gave us three ID-checked profiles within days, and we hired Amina.",
    author: "Mrs. Folake A.",
    location: "Ikoyi, Lagos",
    role: "Hired a House Manager",
  },
  {
    quote:
      "I appreciated that phone numbers and NIN details are kept private until an enquiry is approved. The process felt structured, respectful, and safe.",
    author: "Dr. Zainab M.",
    location: "Maitama, Abuja",
    role: "Hired a Nanny",
  },
  {
    quote:
      "We needed an experienced executive driver who knows Lagos routes well. Filtering by arrangement and experience made it effortless.",
    author: "Mr. Tunde B.",
    location: "Victoria Island, Lagos",
    role: "Hired an Executive Driver",
  },
];

export default function HomePage() {
  const router = useRouter();
  const { candidates, fetchCandidates, setFilter } = useCandidateStore();
  const [searchRole, setSearchRole] = useState("");
  const [searchState, setSearchState] = useState("");
  const [searchArrangement, setSearchArrangement] = useState("");

  useEffect(() => {
    fetchCandidates();
  }, [fetchCandidates]);

  const approvedCandidates = candidates
    .filter((c) => c.profileStatus === "Approved")
    .slice(0, 3);

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setFilter("jobCategory", searchRole);
    setFilter("state", searchState === "Abuja (FCT)" ? "Abuja" : searchState);
    setFilter("arrangement", searchArrangement);
    router.push("/candidates");
  };

  return (
    <div className="overflow-x-hidden">
      {/* 1. PREMIUM SPLIT HERO SECTION */}
      <section className="relative bg-gradient-to-b from-tint via-white to-white pb-20 pt-12 sm:pt-16 lg:pt-20">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-brand/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Column */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-brand shadow-xs">
                <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
                Nigeria’s Trusted Domestic Staffing Platform
              </div>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
                Exceptional Domestic Staff,{" "}
                <span className="bg-gradient-to-r from-brand to-indigo-500 bg-clip-text text-transparent">
                  Verified for Your Home.
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                Connect with ID-checked house managers, nannies, private chefs,
                housekeepers, drivers, and elderly care assistants across Lagos,
                Abuja, and Port Harcourt. Every profile is manually reviewed
                before going live.
              </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <Link
                  href="/candidates"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition duration-200 hover:-translate-y-0.5 hover:bg-brand-dark"
                >
                  Find / Hire Domestic Staff
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/register/job-seeker"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-white px-6 py-3.5 text-sm font-semibold text-ink shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-brand/40 hover:bg-tint"
                >
                  Register as a Job Seeker
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-line pt-7">
                <div>
                  <p className="text-2xl font-extrabold text-ink">100%</p>
                  <p className="mt-0.5 text-xs text-muted">
                    Admin-reviewed profiles
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-ink">NIN / ID</p>
                  <p className="mt-0.5 text-xs text-muted">
                    Mandatory name matching
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-ink">24–48h</p>
                  <p className="mt-0.5 text-xs text-muted">
                    Verification turnaround
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Layered Floating Verification Showcase */}
            <div className="relative lg:col-span-5">
              <div className="relative mx-auto max-w-md">
                <div className="animate-float-slow rounded-3xl border border-line bg-white p-6 shadow-2xl shadow-brand/10">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3.5">
                      <img
                        src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&h=200&fit=crop"
                        alt="Amina B."
                        className="h-14 w-14 rounded-2xl object-cover ring-2 ring-brand-soft"
                      />
                      <div>
                        <h3 className="text-base font-bold text-ink">
                          Amina B.
                        </h3>
                        <p className="text-xs font-semibold text-brand">
                          House Manager • Ikoyi, Lagos
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      ID Checked
                    </span>
                  </div>

                  <p className="mt-4 text-xs leading-relaxed text-muted">
                    “6 years managing executive 5-bedroom households, supervising
                    staff, and coordinating household budgets.”
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {["Live-in", "Full-time", "Staff Supervision"].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg bg-tint px-2.5 py-1 text-[11px] font-medium text-ink"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-xs">
                    <span className="text-muted">Expected Salary</span>
                    <span className="font-bold text-ink">
                      ₦120,000 – ₦160,000 / mo
                    </span>
                  </div>
                </div>

                <div className="animate-float-delayed -mt-4 ml-auto mr-2 flex w-fit items-center gap-2.5 rounded-2xl border border-line bg-white/95 px-4 py-3 shadow-xl backdrop-blur-md">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <Lock className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-ink">
                      Private ID & Phone
                    </p>
                    <p className="text-[11px] text-muted">
                      Protected by role-based access
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Elevated Search Bar */}
          <form
            onSubmit={handleQuickSearch}
            className="mx-auto mt-14 max-w-5xl rounded-2xl border border-line bg-white/90 p-3 shadow-xl shadow-ink/5 backdrop-blur-md sm:p-4"
          >
            <div className="grid gap-3 sm:grid-cols-12">
              <div className="sm:col-span-4">
                <label className="mb-1 block text-xs font-semibold text-muted">
                  Role / Category
                </label>
                <select
                  value={searchRole}
                  onChange={(e) => setSearchRole(e.target.value)}
                  className="w-full rounded-xl border border-line bg-tint/50 px-3.5 py-2.5 text-sm text-ink outline-none focus:border-brand"
                >
                  <option value="">All Domestic Roles</option>
                  {JOB_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-3">
                <label className="mb-1 block text-xs font-semibold text-muted">
                  Location (State)
                </label>
                <select
                  value={searchState}
                  onChange={(e) => setSearchState(e.target.value)}
                  className="w-full rounded-xl border border-line bg-tint/50 px-3.5 py-2.5 text-sm text-ink outline-none focus:border-brand"
                >
                  <option value="">All States</option>
                  {NIGERIAN_STATES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-3">
                <label className="mb-1 block text-xs font-semibold text-muted">
                  Arrangement
                </label>
                <select
                  value={searchArrangement}
                  onChange={(e) => setSearchArrangement(e.target.value)}
                  className="w-full rounded-xl border border-line bg-tint/50 px-3.5 py-2.5 text-sm text-ink outline-none focus:border-brand"
                >
                  <option value="">Any Arrangement</option>
                  {WORKING_ARRANGEMENTS.map((arr) => (
                    <option key={arr} value={arr}>
                      {arr}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-end sm:col-span-2">
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-800"
                >
                  <Search className="h-4 w-4" />
                  Search
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* 2. HIGH-CONTRAST TRUST & VERIFICATION ARCHITECTURE */}
      <section className="bg-ink py-16 text-white">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
              Trust & Safety First
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              Built for Private Homes. Protected by Design.
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              We separate public candidate profiles from sensitive identity
              records so households can hire with confidence.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
              <FileCheck2 className="h-6 w-6 text-indigo-400" />
              <h3 className="mt-4 text-base font-bold">NIN & ID Matching</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                Every applicant submits a valid government ID and legal name for
                manual verification.
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
              <UserCheck className="h-6 w-6 text-emerald-400" />
              <h3 className="mt-4 text-base font-bold">Human Moderation</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                No unreviewed profile goes live. Administrators approve every
                candidate before listing.
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
              <Lock className="h-6 w-6 text-amber-400" />
              <h3 className="mt-4 text-base font-bold">Zero Public Leaks</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                Phone numbers, home addresses, and ID images are never exposed
                on public cards.
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
              <Award className="h-6 w-6 text-rose-400" />
              <h3 className="mt-4 text-base font-bold">Audit-Logged Access</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                Only authorised verifiers can view IDs, and every access is
                recorded in security logs.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 3. DOMESTIC ROLES SHOWCASE */}
      <section className="border-b border-line bg-white py-16">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Explore Domestic Roles
              </h2>
              <p className="mt-1.5 text-sm text-muted">
                Select a category to filter verified professionals ready for
                immediate or scheduled resumption.
              </p>
            </div>
            <Link
              href="/candidates"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
            >
              View all candidates <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {JOB_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setFilter("jobCategory", category);
                  router.push("/candidates");
                }}
                className="group flex flex-col justify-between rounded-2xl border border-line bg-white p-5 text-left transition duration-200 hover:-translate-y-0.5 hover:border-brand/40 hover:bg-tint/50 hover:shadow-md"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand transition group-hover:bg-brand group-hover:text-white">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-sm font-bold text-ink">
                    {category}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {ROLE_DESCRIPTIONS[category]}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand">
                  Browse profiles <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 4. RECENTLY ADDED VERIFIED CANDIDATES */}
      <section className="bg-tint/40 py-16">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Featured Verified Professionals
              </h2>
              <p className="mt-1.5 text-sm text-muted">
                Approved and ID-checked domestic staff ready for interviews.
              </p>
            </div>
            <Link
              href="/candidates"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
            >
              Browse full directory <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {approvedCandidates.map((cand) => (
              <div
                key={cand.id}
                className="flex flex-col justify-between rounded-2xl border border-line bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      {cand.profilePhoto ? (
                        <img
                          src={cand.profilePhoto}
                          alt={cand.displayName}
                          className="h-14 w-14 rounded-2xl object-cover ring-2 ring-brand-soft"
                        />
                      ) : (
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft text-lg font-bold text-brand">
                          {cand.firstName[0]}
                        </div>
                      )}
                      <div>
                        <h3 className="text-base font-bold text-ink">
                          {cand.displayName}
                        </h3>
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

                  <p className="mt-4 line-clamp-2 text-sm text-muted">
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
                      <span>Expected Salary</span>
                      <span className="font-semibold text-ink">
                        {formatNaira(cand.expectedSalaryMin)} –{" "}
                        {formatNaira(cand.expectedSalaryMax)}
                      </span>
                    </div>
                  </div>
                </div>

                <Link
                  href="/candidates"
                  className="mt-5 block w-full rounded-xl bg-tint py-2.5 text-center text-sm font-semibold text-brand transition hover:bg-brand hover:text-white"
                >
                  View Profile & Enquire
                </Link>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 5. HOUSEHOLD TESTIMONIALS */}
      <section className="border-t border-line bg-white py-16">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Trusted by Nigerian Households
            </h2>
            <p className="mt-2 text-sm text-muted">
              Real experiences from families who found reliable domestic staff.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.author}
                className="flex flex-col justify-between rounded-2xl border border-line bg-tint/30 p-6"
              >
                <div>
                  <div className="flex gap-1 text-amber-400">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-ink">
                    “{t.quote}”
                  </p>
                </div>
                <div className="mt-5 border-t border-line pt-4">
                  <p className="text-sm font-bold text-ink">{t.author}</p>
                  <p className="text-xs text-muted">
                    {t.location} • {t.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 6. PREMIUM BOTTOM CTA BANNER */}
      <section className="border-t border-line bg-gradient-to-r from-brand to-indigo-700 py-14 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:px-8">
          <div className="max-w-xl text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
              <Building2 className="h-3.5 w-3.5" />
              Ready to Get Started?
            </div>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Hire Verified Staff or Create Your Profile Today
            </h2>
            <p className="mt-2 text-sm text-indigo-100">
              Whether you are a household seeking reliable help or a domestic
              professional looking for your next role, CaregiverNG makes it
              simple and secure.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/register/employer"
              className="rounded-xl bg-white px-6 py-3.5 text-center text-sm font-bold text-brand shadow-md transition hover:bg-tint"
            >
              Post a Job Vacancy
            </Link>
            <Link
              href="/register/job-seeker"
              className="rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-center text-sm font-bold text-white backdrop-blur-xs transition hover:bg-white/20"
            >
              Register as Job Seeker
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

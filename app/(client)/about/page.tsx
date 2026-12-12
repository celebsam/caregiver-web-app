import Link from "next/link";
import {
  HeartHandshake,
  Lock,
  UserCheck,
  FileCheck2,
  ArrowRight,
  CheckCircle2,
  Building2,
  Sparkles,
} from "lucide-react";
import { JOB_CATEGORIES } from "@/lib/constants";
import Reveal from "@/components/ui/Reveal";

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-tint via-white to-white pb-16 pt-16 sm:pt-20">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-brand shadow-xs">
            <Sparkles className="h-3.5 w-3.5" />
            About CaregiverNG
          </div>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Raising the Standard for{" "}
            <span className="bg-gradient-to-r from-brand to-indigo-500 bg-clip-text text-transparent">
              Domestic Staffing
            </span>{" "}
            in Nigeria.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            CaregiverNG is a Nigerian domestic staffing and house management
            platform built to connect individuals and households with vetted,
            ID-checked domestic workers—without the guesswork, middleman
            opacity, or privacy risks.
          </p>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="border-y border-line bg-tint/30 py-16">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Our Service Standards
            </h2>
            <p className="mt-2 text-sm text-muted">
              Every feature on CaregiverNG is designed around trust, simplicity,
              and respect for private homes.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-line bg-white p-7 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                <FileCheck2 className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-ink">
                Mandatory ID & Name Matching
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Every job seeker submits a National Identification Number (NIN)
                or approved government-issued photo ID. Authorised
                administrators verify that their legal name matches before
                approval.
              </p>
            </div>

            <div className="rounded-3xl border border-line bg-white p-7 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                <Lock className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-ink">
                Privacy-First Architecture
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Public candidate cards never expose phone numbers, full home
                addresses, or identity documents. Sensitive records are isolated
                and accessible only to authorised verifiers with audit logging.
              </p>
            </div>

            <div className="rounded-3xl border border-line bg-white p-7 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
                <HeartHandshake className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-ink">
                Human-Moderated Quality
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                No unreviewed profile goes live. Our team reviews every
                candidate registration and employer job posting to maintain
                clear, accurate, and respectful standards.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Who We Serve */}
      <section className="py-16">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-line bg-white p-8 shadow-sm">
              <div className="inline-flex items-center gap-2 rounded-lg bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
                <Building2 className="h-3.5 w-3.5" />
                For Households & Employers
              </div>
              <h3 className="mt-4 text-2xl font-bold text-ink">
                Hire with Peace of Mind
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-muted">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  Filter approved candidates by state, role, arrangement, and
                  salary budget.
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  Post a private vacancy and let our team match suitable staff.
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  Your phone number and email are never displayed publicly.
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-line bg-white p-8 shadow-sm">
              <div className="inline-flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                <UserCheck className="h-3.5 w-3.5" />
                For Domestic Professionals
              </div>
              <h3 className="mt-4 text-2xl font-bold text-ink">
                Showcase Your Experience Safely
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-muted">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  Build a structured profile highlighting your skills and
                  preferred salary.
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  Earn an “ID Checked” badge to stand out to serious employers.
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  Your personal ID and contact details stay protected.
                </li>
              </ul>
            </div>
          </div>

          {/* Roles Covered */}
          <div className="mt-12 rounded-3xl border border-line bg-tint/40 p-8 text-center">
            <h3 className="text-lg font-bold text-ink">
              Domestic Roles We Cover Across Nigeria
            </h3>
            <div className="mt-5 flex flex-wrap justify-center gap-2.5">
              {JOB_CATEGORIES.map((cat) => (
                <span
                  key={cat}
                  className="rounded-xl border border-line bg-white px-4 py-2 text-xs font-semibold text-ink shadow-2xs"
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-line bg-ink py-14 text-white">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="text-2xl font-extrabold">
              Ready to experience a safer way to hire?
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              Browse verified candidates or reach out to our support team.
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/candidates"
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-dark"
            >
              Find Staff <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="rounded-xl border border-zinc-700 px-5 py-3 text-sm font-semibold text-white hover:bg-zinc-800"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

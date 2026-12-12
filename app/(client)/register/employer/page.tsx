"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Lock } from "lucide-react";
import { useEmployerStore } from "@/store/useEmployerStore";
import {
  JOB_CATEGORIES,
  NIGERIAN_STATES,
  WORKING_ARRANGEMENTS,
} from "@/lib/constants";
import type { JobCategory, WorkingArrangement } from "@/types";

export default function EmployerRegistrationPage() {
  const { addJobPost, isLoading } = useEmployerStore();
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    employerName: "",
    phone: "",
    email: "",
    state: "Lagos",
    city: "",
    workerCategory: "House Manager" as JobCategory,
    numberOfWorkers: 1,
    jobDescription: "",
    preferredArrangement: ["Full-time"] as WorkingArrangement[],
    daysAndHours: "",
    salaryOfferedMin: 100000,
    salaryOfferedMax: 150000,
    preferredExperience: "",
    preferredSkillsText: "",
    accommodationAvailable: false,
    expectedResumptionDate: "",
  });

  const toggleArrangement = (arr: WorkingArrangement) => {
    setForm((prev) => {
      const exists = prev.preferredArrangement.includes(arr);
      return {
        ...prev,
        preferredArrangement: exists
          ? prev.preferredArrangement.filter((a) => a !== arr)
          : [...prev.preferredArrangement, arr],
      };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await addJobPost({
      employerName: form.employerName,
      phone: form.phone,
      email: form.email,
      state: form.state === "Abuja (FCT)" ? "Abuja" : form.state,
      city: form.city,
      workerCategory: form.workerCategory,
      numberOfWorkers: Number(form.numberOfWorkers),
      jobDescription: form.jobDescription,
      preferredArrangement:
        form.preferredArrangement.length > 0
          ? form.preferredArrangement
          : ["Full-time"],
      daysAndHours: form.daysAndHours,
      salaryOfferedMin: Number(form.salaryOfferedMin),
      salaryOfferedMax: Number(form.salaryOfferedMax),
      preferredExperience: form.preferredExperience,
      preferredSkills: form.preferredSkillsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      accommodationAvailable: form.accommodationAvailable,
      expectedResumptionDate: form.expectedResumptionDate,
    });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="rounded-3xl border border-line bg-white p-10 shadow-sm">
          <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" />
          <h1 className="mt-4 text-2xl font-extrabold text-ink">
            Job Vacancy Submitted
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Thank you! Your domestic staff request has been received. Your
            contact details are kept private and will not be displayed publicly.
            Our team will review your listing and match you with suitable
            verified candidates.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/candidates"
              className="rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark"
            >
              Browse Candidates Now
            </Link>
            <Link
              href="/"
              className="rounded-xl border border-line px-6 py-3 text-sm font-semibold text-ink hover:bg-tint"
            >
              Return Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-tint/30 py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-ink">
            Employer Registration / Post a Job
          </h1>
          <p className="mt-2 text-sm text-muted">
            Tell us about the domestic staff you need. Your phone number and
            email are never displayed publicly.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <section className="rounded-2xl border border-line bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-ink">
              1. Employer Contact Details
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-ink">
                  Employer / Household Name *
                </label>
                <input
                  required
                  type="text"
                  value={form.employerName}
                  onChange={(e) =>
                    setForm({ ...form, employerName: e.target.value })
                  }
                  className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                  placeholder="e.g. Mrs. Adesuwa Obaseki"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-ink">
                  Phone Number *
                </label>
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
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
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                  placeholder="you@example.com"
                />
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-ink">
              2. Role & Location Requirements
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-ink">
                  State *
                </label>
                <select
                  value={form.state}
                  onChange={(e) => setForm({ ...form, state: e.target.value })}
                  className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                >
                  {NIGERIAN_STATES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-ink">
                  City / Neighbourhood *
                </label>
                <input
                  required
                  type="text"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                  placeholder="e.g. Victoria Island"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-ink">
                  Type of Domestic Worker *
                </label>
                <select
                  value={form.workerCategory}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      workerCategory: e.target.value as JobCategory,
                    })
                  }
                  className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                >
                  {JOB_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-ink">
                  Number of Workers Needed *
                </label>
                <input
                  required
                  type="number"
                  min={1}
                  max={10}
                  value={form.numberOfWorkers}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      numberOfWorkers: Number(e.target.value),
                    })
                  }
                  className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-ink">
                  Job Description & Responsibilities *
                </label>
                <textarea
                  required
                  rows={3}
                  value={form.jobDescription}
                  onChange={(e) =>
                    setForm({ ...form, jobDescription: e.target.value })
                  }
                  className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                  placeholder="Describe daily duties, household size, and expectations..."
                />
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-ink">
              3. Schedule, Salary & Accommodation
            </h2>
            <div className="mt-4">
              <label className="mb-2 block text-xs font-medium text-ink">
                Preferred Working Arrangement *
              </label>
              <div className="flex flex-wrap gap-2">
                {WORKING_ARRANGEMENTS.map((arr) => {
                  const active = form.preferredArrangement.includes(arr);
                  return (
                    <button
                      key={arr}
                      type="button"
                      onClick={() => toggleArrangement(arr)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                        active
                          ? "border-brand bg-brand text-white"
                          : "border-line bg-white text-ink hover:bg-tint"
                      }`}
                    >
                      {arr}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-ink">
                  Days & Hours *
                </label>
                <input
                  required
                  type="text"
                  value={form.daysAndHours}
                  onChange={(e) =>
                    setForm({ ...form, daysAndHours: e.target.value })
                  }
                  className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                  placeholder="e.g. Mon–Sat, 7am – 6pm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-ink">
                  Expected Resumption Date *
                </label>
                <input
                  required
                  type="date"
                  value={form.expectedResumptionDate}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      expectedResumptionDate: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-ink">
                  Min Salary Offered (₦) *
                </label>
                <input
                  required
                  type="number"
                  value={form.salaryOfferedMin}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      salaryOfferedMin: Number(e.target.value),
                    })
                  }
                  className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-ink">
                  Max Salary Offered (₦) *
                </label>
                <input
                  required
                  type="number"
                  value={form.salaryOfferedMax}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      salaryOfferedMax: Number(e.target.value),
                    })
                  }
                  className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="flex cursor-pointer items-center gap-2.5 text-sm text-ink">
                  <input
                    type="checkbox"
                    checked={form.accommodationAvailable}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        accommodationAvailable: e.target.checked,
                      })
                    }
                  />
                  <span>Accommodation is available for live-in staff</span>
                </label>
              </div>
            </div>
          </section>

          <div className="flex items-center gap-2 rounded-xl bg-tint p-3.5 text-xs text-muted">
            <Lock className="h-4 w-4 shrink-0 text-brand" />
            <span>
              Your contact details are kept private and are only used by our
              administrators to coordinate candidate introductions.
            </span>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-xl bg-brand py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-brand-dark disabled:opacity-60"
          >
            {isLoading ? "Submitting..." : "Submit Job Posting"}
          </button>
        </form>
      </div>
    </div>
  );
}

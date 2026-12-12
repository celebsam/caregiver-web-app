"use client";

import { useState } from "react";
import Link from "next/link";
import { ShieldCheck, Lock, CheckCircle2, Upload } from "lucide-react";
import { useCandidateStore } from "@/store/useCandidateStore";
import {
  ID_TYPES,
  JOB_CATEGORIES,
  NIGERIAN_STATES,
  WORKING_ARRANGEMENTS,
} from "@/lib/constants";
import type { IdType, JobCategory, WorkingArrangement } from "@/types";

export default function JobSeekerRegistrationPage() {
  const { addCandidate, isLoading } = useCandidateStore();
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    fullLegalName: "",
    phone: "",
    email: "",
    dateOfBirth: "",
    gender: "",
    currentState: "Lagos",
    currentCity: "",
    preferredState: "Lagos",
    preferredCity: "",
    jobCategory: "Housekeeper / Cleaner" as JobCategory,
    experienceYears: 1,
    previousExperience: "",
    skillsText: "",
    shortIntro: "",
    preferredArrangement: ["Full-time"] as WorkingArrangement[],
    expectedSalaryMin: 60000,
    expectedSalaryMax: 90000,
    availability: "Immediate",
    references: "",
    idType: "NIN Slip / Card" as IdType,
    idNumber: "",
    idFileName: "",
    consentAccepted: false,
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
    if (!form.consentAccepted) return;

    const parts = form.fullLegalName.trim().split(/\s+/);
    const firstName = parts[0] || "Candidate";
    const lastInitial = parts.length > 1 ? `${parts[parts.length - 1][0]}.` : "";
    const maskedId =
      form.idNumber.length > 4
        ? `*******${form.idNumber.slice(-4)}`
        : "*******0000";

    await addCandidate({
      firstName,
      displayName: `${firstName} ${lastInitial}`.trim(),
      jobCategory: form.jobCategory,
      currentState: form.currentState === "Abuja (FCT)" ? "Abuja" : form.currentState,
      currentCity: form.currentCity,
      preferredState:
        form.preferredState === "Abuja (FCT)" ? "Abuja" : form.preferredState,
      preferredCity: form.preferredCity || form.currentCity,
      experienceYears: Number(form.experienceYears),
      previousExperience: form.previousExperience,
      skills: form.skillsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      shortIntro: form.shortIntro,
      preferredArrangement:
        form.preferredArrangement.length > 0
          ? form.preferredArrangement
          : ["Full-time"],
      expectedSalaryMin: Number(form.expectedSalaryMin),
      expectedSalaryMax: Number(form.expectedSalaryMax),
      availability: form.availability,
      fullLegalName: form.fullLegalName,
      phone: form.phone,
      email: form.email || undefined,
      dateOfBirth: form.dateOfBirth || undefined,
      gender: form.gender || undefined,
      idType: form.idType,
      idNumberMasked: maskedId,
      idDocumentUrl: "/images/sample-id-pending.png",
      references: form.references || undefined,
    });

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="rounded-3xl border border-line bg-white p-10 shadow-sm">
          <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" />
          <h1 className="mt-4 text-2xl font-extrabold text-ink">
            Application Received & Pending Review
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Thank you for registering with CaregiverNG. Your profile and
            identity verification details have been submitted securely. An
            administrator will review your application and verify your ID before
            your profile is published to employers.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark"
            >
              Return Home
            </Link>
            <Link
              href="/how-it-works"
              className="rounded-xl border border-line px-6 py-3 text-sm font-semibold text-ink hover:bg-tint"
            >
              How Verification Works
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
            Job Seeker Registration
          </h1>
          <p className="mt-2 text-sm text-muted">
            Create your domestic staff profile. Profiles are reviewed by an
            administrator before appearing in the public directory.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Personal Details */}
          <section className="rounded-2xl border border-line bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-ink">1. Personal Details</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-ink">
                  Full Legal Name (exactly as shown on your ID) *
                </label>
                <input
                  required
                  type="text"
                  value={form.fullLegalName}
                  onChange={(e) =>
                    setForm({ ...form, fullLegalName: e.target.value })
                  }
                  className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                  placeholder="e.g. Amina Bello Danjuma"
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
                  Email Address (Optional)
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-ink">
                  Date of Birth
                </label>
                <input
                  type="date"
                  value={form.dateOfBirth}
                  onChange={(e) =>
                    setForm({ ...form, dateOfBirth: e.target.value })
                  }
                  className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-ink">
                  Gender (Optional)
                </label>
                <select
                  value={form.gender}
                  onChange={(e) => setForm({ ...form, gender: e.target.value })}
                  className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                >
                  <option value="">Prefer not to say</option>
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                </select>
              </div>
            </div>
          </section>

          {/* Location & Role */}
          <section className="rounded-2xl border border-line bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-ink">
              2. Role, Location & Experience
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-ink">
                  Current State *
                </label>
                <select
                  value={form.currentState}
                  onChange={(e) =>
                    setForm({ ...form, currentState: e.target.value })
                  }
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
                  Current City / Area *
                </label>
                <input
                  required
                  type="text"
                  value={form.currentCity}
                  onChange={(e) =>
                    setForm({ ...form, currentCity: e.target.value })
                  }
                  className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                  placeholder="e.g. Lekki Phase 1"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-ink">
                  Preferred Job Category *
                </label>
                <select
                  value={form.jobCategory}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      jobCategory: e.target.value as JobCategory,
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
                  Years of Experience *
                </label>
                <input
                  required
                  type="number"
                  min={0}
                  max={40}
                  value={form.experienceYears}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      experienceYears: Number(e.target.value),
                    })
                  }
                  className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-ink">
                  Short Introduction *
                </label>
                <textarea
                  required
                  rows={2}
                  value={form.shortIntro}
                  onChange={(e) =>
                    setForm({ ...form, shortIntro: e.target.value })
                  }
                  className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                  placeholder="Briefly describe your strengths and work ethic..."
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-ink">
                  Previous Work Experience *
                </label>
                <textarea
                  required
                  rows={3}
                  value={form.previousExperience}
                  onChange={(e) =>
                    setForm({ ...form, previousExperience: e.target.value })
                  }
                  className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                  placeholder="Describe your past household roles and responsibilities..."
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-ink">
                  Skills & Qualifications (comma-separated)
                </label>
                <input
                  type="text"
                  value={form.skillsText}
                  onChange={(e) =>
                    setForm({ ...form, skillsText: e.target.value })
                  }
                  className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                  placeholder="e.g. Deep Cleaning, Meal Prep, First Aid, Ironing"
                />
              </div>
            </div>
          </section>

          {/* Working Arrangement & Salary */}
          <section className="rounded-2xl border border-line bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-ink">
              3. Working Arrangement & Salary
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

            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-ink">
                  Min Expected Salary (₦) *
                </label>
                <input
                  required
                  type="number"
                  value={form.expectedSalaryMin}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      expectedSalaryMin: Number(e.target.value),
                    })
                  }
                  className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-ink">
                  Max Expected Salary (₦) *
                </label>
                <input
                  required
                  type="number"
                  value={form.expectedSalaryMax}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      expectedSalaryMax: Number(e.target.value),
                    })
                  }
                  className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-ink">
                  Availability *
                </label>
                <select
                  value={form.availability}
                  onChange={(e) =>
                    setForm({ ...form, availability: e.target.value })
                  }
                  className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                >
                  <option value="Immediate">Immediate</option>
                  <option value="2 Weeks Notice">2 Weeks Notice</option>
                  <option value="1 Month Notice">1 Month Notice</option>
                </select>
              </div>
            </div>
          </section>

          {/* Mandatory Means of Identification */}
          <section className="rounded-2xl border-2 border-brand/30 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 text-brand" />
              <h2 className="text-lg font-bold text-ink">
                4. Means of Identification (Required)
              </h2>
            </div>
            <p className="mt-1.5 text-xs text-muted">
              Your ID is used strictly for private name-matching verification by
              authorised administrators. It is never displayed to employers or
              the public.
            </p>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-ink">
                  Accepted ID Type *
                </label>
                <select
                  value={form.idType}
                  onChange={(e) =>
                    setForm({ ...form, idType: e.target.value as IdType })
                  }
                  className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                >
                  {ID_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-ink">
                  ID Number *
                </label>
                <input
                  required
                  type="text"
                  value={form.idNumber}
                  onChange={(e) =>
                    setForm({ ...form, idNumber: e.target.value })
                  }
                  className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                  placeholder="Enter your NIN or ID number"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-ink">
                  Upload ID Document Image *
                </label>
                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-brand/40 bg-tint/40 px-4 py-5 text-sm text-muted hover:bg-tint">
                  <Upload className="h-4 w-4 text-brand" />
                  <span>
                    {form.idFileName || "Click to upload NIN slip or ID photo"}
                  </span>
                  <input
                    required
                    type="file"
                    accept="image/*,.pdf"
                    className="hidden"
                    onChange={(e) =>
                      setForm({
                        ...form,
                        idFileName: e.target.files?.[0]?.name || "",
                      })
                    }
                  />
                </label>
              </div>
            </div>

            <div className="mt-5 rounded-xl bg-tint/60 p-4 text-xs text-muted">
              <div className="flex items-start gap-2">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <label className="flex cursor-pointer items-start gap-2">
                  <input
                    required
                    type="checkbox"
                    checked={form.consentAccepted}
                    onChange={(e) =>
                      setForm({ ...form, consentAccepted: e.target.checked })
                    }
                    className="mt-0.5"
                  />
                  <span>
                    I confirm that my full legal name matches my ID, and I
                    consent to CaregiverNG securely processing my identity
                    details for verification in accordance with the{" "}
                    <Link
                      href="/privacy"
                      className="font-semibold text-brand underline"
                    >
                      Privacy Notice
                    </Link>
                    .
                  </span>
                </label>
              </div>
            </div>
          </section>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-xl bg-brand py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-brand-dark disabled:opacity-60"
          >
            {isLoading ? "Submitting Application..." : "Submit Registration"}
          </button>
        </form>
      </div>
    </div>
  );
}

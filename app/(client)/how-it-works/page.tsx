import Link from "next/link";
import {
  ShieldCheck,
  UserCheck,
  Search,
  Send,
  ArrowRight,
  Lock,
  FileCheck2,
  CheckCircle2,
  Clock,
  Sparkles,
  HelpCircle,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const JOB_SEEKER_STEPS = [
  {
    step: "01",
    title: "Complete Your Profile",
    description:
      "Fill out a straightforward registration form with your job category, previous household experience, skills, preferred working arrangement (live-in, live-out, full-time, part-time), and expected salary.",
    icon: UserCheck,
  },
  {
    step: "02",
    title: "Submit Means of Identification",
    description:
      "Provide your National Identification Number (NIN) slip/card or another approved government-issued photo ID, and enter your full legal name exactly as it appears on the document.",
    icon: FileCheck2,
  },
  {
    step: "03",
    title: "Admin Name-Match Review",
    description:
      "Authorised CaregiverNG administrators privately compare your submitted legal name against your ID document. If there is a spelling discrepancy, you can submit a correction.",
    icon: ShieldCheck,
  },
  {
    step: "04",
    title: "Get Approved & Discovered",
    description:
      "Once approved, your public profile goes live with an “ID Checked” badge. Employers can view your experience and send interview requests without seeing your private ID or phone number.",
    icon: Send,
  },
];

const EMPLOYER_STEPS = [
  {
    step: "01",
    title: "Search Staff or Post a Vacancy",
    description:
      "Browse approved candidates using filters for state, city, job category, live-in/live-out arrangement, salary range, and experience—or submit a private job posting.",
    icon: Search,
  },
  {
    step: "02",
    title: "Review Verified Profiles",
    description:
      "Inspect each candidate’s professional summary, work history, skills, availability, and “ID Checked” verification status.",
    icon: ShieldCheck,
  },
  {
    step: "03",
    title: "Send an Enquiry / Interview Request",
    description:
      "Click “Send Enquiry” on any candidate profile to request an interview or contact introduction. Your contact details remain private and are never displayed publicly.",
    icon: Send,
  },
  {
    step: "04",
    title: "Interview & Hire with Confidence",
    description:
      "Our team coordinates the introduction so you can conduct your own interview, agree fair terms, and welcome reliable domestic support into your home.",
    icon: CheckCircle2,
  },
];

const FAQS = [
  {
    q: "How long does ID verification and profile approval take?",
    a: "Most job-seeker applications are reviewed by an authorised administrator within 24 to 48 hours.",
  },
  {
    q: "Are my NIN details or phone number shown to the public?",
    a: "No. Full legal names, phone numbers, home addresses, and identity documents are strictly private and never displayed on public candidate cards.",
  },
  {
    q: "What happens if my name on the form doesn’t match my ID?",
    a: "Your profile will be marked for corrections rather than rejected outright, and an administrator will notify you to update the discrepancy.",
  },
  {
    q: "Are employer contact details displayed publicly when posting a job?",
    a: "No. Employer phone numbers and emails are kept private by default and used only by our team to coordinate candidate introductions.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-b from-tint via-white to-white pb-14 pt-16 sm:pt-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-brand shadow-xs">
            <Sparkles className="h-3.5 w-3.5" />
            Simple, Transparent Process
          </div>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            How CaregiverNG Works
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            From mandatory ID verification to moderated employer enquiries,
            every step is designed to keep Nigerian households and domestic
            workers safe.
          </p>
        </div>
      </section>

      {/* Dual-Track Step-by-Step */}
      <section className="border-t border-line bg-tint/30 py-16">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            {/* For Employers */}
            <div className="rounded-3xl border border-line bg-white p-7 shadow-sm sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <span className="rounded-lg bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
                    For Employers & Households
                  </span>
                  <h2 className="mt-3 text-2xl font-bold text-ink">
                    Hiring Domestic Staff
                  </h2>
                </div>
              </div>

              <div className="mt-8 space-y-6">
                {EMPLOYER_STEPS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.step} className="flex gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-brand">
                            STEP {item.step}
                          </span>
                          <h3 className="text-base font-bold text-ink">
                            {item.title}
                          </h3>
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-muted">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-line pt-6">
                <Link
                  href="/candidates"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark"
                >
                  Browse Candidates <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/register/employer"
                  className="rounded-xl border border-line px-5 py-2.5 text-sm font-semibold text-ink hover:bg-tint"
                >
                  Post a Job Vacancy
                </Link>
              </div>
            </div>

            {/* For Job Seekers */}
            <div className="rounded-3xl border border-line bg-white p-7 shadow-sm sm:p-8">
              <div>
                <span className="rounded-lg bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  For Domestic Workers & House Managers
                </span>
                <h2 className="mt-3 text-2xl font-bold text-ink">
                  Getting Discovered Safely
                </h2>
              </div>

              <div className="mt-8 space-y-6">
                {JOB_SEEKER_STEPS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.step} className="flex gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-emerald-700">
                            STEP {item.step}
                          </span>
                          <h3 className="text-base font-bold text-ink">
                            {item.title}
                          </h3>
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-muted">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 border-t border-line pt-6">
                <Link
                  href="/register/job-seeker"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
                >
                  Register as a Job Seeker <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Behind the Scenes: Privacy & Verification */}
      <section className="bg-ink py-16 text-white">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              What Stays Public vs. What Stays Private
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              We strictly separate public candidate profiles from sensitive
              registration and verification records.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
              <CheckCircle2 className="h-6 w-6 text-emerald-400" />
              <h3 className="mt-4 text-base font-bold">Visible to Employers</h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                Approved display name, profile photo (if provided), job
                category, general city/state, experience, skills, expected
                salary, availability, and “ID Checked” status.
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
              <Lock className="h-6 w-6 text-amber-400" />
              <h3 className="mt-4 text-base font-bold">Strictly Private</h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                Full legal name, phone number, full home address, NIN/ID number,
                and uploaded ID document images are never displayed publicly.
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
              <Clock className="h-6 w-6 text-indigo-400" />
              <h3 className="mt-4 text-base font-bold">Audit-Logged Access</h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                Only specifically authorised administrators can view identity
                documents, and every access or status change is logged.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* FAQs */}
      <section className="py-16">
        <Reveal className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <HelpCircle className="mx-auto h-8 w-8 text-brand" />
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {FAQS.map((faq) => (
              <div
                key={faq.q}
                className="rounded-2xl border border-line bg-tint/30 p-6"
              >
                <h3 className="text-sm font-bold text-ink">{faq.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </div>
  );
}

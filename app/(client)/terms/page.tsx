export default function TermsOfUsePage() {
  return (
    <div className="bg-white py-14">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-ink">
          Terms of Use
        </h1>
        <p className="mt-2 text-xs text-muted">Last updated: December 2026</p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted">
          <section>
            <h2 className="text-base font-bold text-ink">
              1. Platform Scope
            </h2>
            <p className="mt-1.5">
              CaregiverNG provides an online directory and enquiry platform
              connecting domestic job seekers and employers across Nigeria.
              Profiles are reviewed by administrators before publication.
            </p>
          </section>
          <section>
            <h2 className="text-base font-bold text-ink">
              2. Accuracy of Information
            </h2>
            <p className="mt-1.5">
              Job seekers must provide accurate personal, experience, and
              identification details. Submitting false identity documents or
              misleading information will result in immediate rejection or
              deactivation.
            </p>
          </section>
          <section>
            <h2 className="text-base font-bold text-ink">
              3. Employer Responsibilities
            </h2>
            <p className="mt-1.5">
              Employers are responsible for conducting their own interviews,
              agreeing fair terms of employment, and complying with applicable
              Nigerian labour standards.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

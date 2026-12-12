export default function PrivacyNoticePage() {
  return (
    <div className="bg-white py-14">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-ink">
          Privacy Notice
        </h1>
        <p className="mt-2 text-xs text-muted">
          Last updated: December 2026 • Compliant with Nigerian Data Protection
          principles
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted">
          <section>
            <h2 className="text-base font-bold text-ink">
              1. Purpose of Collection & Lawful Basis
            </h2>
            <p className="mt-1.5">
              CaregiverNG collects personal information from job seekers and
              employers solely to facilitate domestic staffing recruitment,
              verify candidate identity, and coordinate safe household
              introductions. Identity documents (such as NIN slips or
              government-issued photo IDs) are processed with your explicit
              consent and legitimate safety interest.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-ink">
              2. Protection of Sensitive Identity Data
            </h2>
            <p className="mt-1.5">
              Full legal names, phone numbers, home addresses, NIN numbers, and
              uploaded ID documents are stored separately from public candidate
              profiles. They are never displayed to employers or the public.
              Only specifically authorised administrators may access identity
              documents, and all access is logged.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-ink">
              3. Retention & Deletion
            </h2>
            <p className="mt-1.5">
              We retain registration and verification records only for as long
              as your profile remains active or as required by applicable
              Nigerian law. You may request correction or deletion of your
              personal data at any time by contacting{" "}
              <strong className="text-ink">hello@caregiver.ng</strong>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

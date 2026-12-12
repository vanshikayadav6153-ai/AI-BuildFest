export default function ProblemSolution() {
  return (
    <section id="problem-solution" className="border-b border-slate-200/80 bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Why JobSafe Exists
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            The Problem &amp; Our Solution
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Students and early-career job seekers are the primary targets of fake internship and
            employment scams.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Problem Card */}
          <div className="rounded-2xl border border-rose-200/80 bg-white p-8 shadow-xs">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
                />
              </svg>
            </div>
            <h3 className="mt-5 text-xl font-bold text-slate-900">The Problem</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Fake job postings look convincing on social media, WhatsApp, and job boards—leading
              applicants to lose money or sensitive identity documents.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                Upfront &ldquo;registration&rdquo;, &ldquo;training&rdquo;, or &ldquo;security deposit&rdquo; fees.
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                Requests for Aadhaar, PAN, bank details, or OTPs over WhatsApp/Telegram.
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                Free Gmail/Outlook addresses impersonating established companies.
              </li>
            </ul>
          </div>

          {/* Solution Card */}
          <div className="rounded-2xl border border-indigo-200/80 bg-white p-8 shadow-xs">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="mt-5 text-xl font-bold text-slate-900">Our Solution</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              JobSafe evaluates every posting through a hybrid ML + rule-based pipeline and explains
              exactly why a listing is safe or risky.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600" />
                NLP text-risk scoring trained on real vs. fraudulent job descriptions.
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600" />
                Automated checks for recruiter email domain, company name, and online presence.
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600" />
                Transparent 0–100 risk score with highlighted risky keywords and factor-by-factor reasons.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

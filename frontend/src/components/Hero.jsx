export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/70 px-3.5 py-1 text-xs font-semibold text-indigo-700">
              <span className="h-2 w-2 rounded-full bg-indigo-600" />
              AI Build Fest Hackathon Project
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              Verify Job &amp; Internship Postings{" "}
              <span className="text-indigo-600">Before You Apply</span>
            </h1>

            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
              JobSafe combines NLP text-risk modeling with rule-based domain, email, and company
              presence checks to score any job description from 0 to 100 across 10+ fraud
              indicators.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#analyzer"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
              >
                Analyze a Job Post
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                See How It Works
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-slate-100 pt-8 sm:max-w-lg">
              <div>
                <p className="text-2xl font-bold text-slate-900">10+</p>
                <p className="text-xs font-medium text-slate-500">Risk Parameters</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">5 Bands</p>
                <p className="text-xs font-medium text-slate-500">Clear Verdict Tiers</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">Hybrid</p>
                <p className="text-xs font-medium text-slate-500">ML + Rule Engine</p>
              </div>
            </div>
          </div>

          {/* Right Product Preview Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 shadow-lg shadow-slate-200/50">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  <span className="ml-2 text-xs font-medium text-slate-500">Sample Scan Output</span>
                </div>
                <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-semibold text-rose-700">
                  Very High Risk
                </span>
              </div>

              <div className="mt-4 rounded-xl bg-white p-4 shadow-xs ring-1 ring-slate-200/70">
                <div className="flex items-baseline justify-between">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                      Risk Score
                    </p>
                    <p className="mt-1 text-4xl font-extrabold text-slate-900">
                      86 <span className="text-base font-medium text-slate-400">/ 100</span>
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-medium text-slate-500">Detected Signals</p>
                    <p className="mt-1 text-sm font-semibold text-rose-600">4 Critical Flags</p>
                  </div>
                </div>

                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full w-[86%] rounded-full bg-rose-600" />
                </div>

                <div className="mt-4 space-y-2.5">
                  <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-xs">
                    <span className="font-medium text-slate-700">Registration Fee Mentioned</span>
                    <span className="font-semibold text-rose-600">10 / 10</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-xs">
                    <span className="font-medium text-slate-700">Sensitive Data (Aadhaar / OTP)</span>
                    <span className="font-semibold text-rose-600">9 / 10</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-xs">
                    <span className="font-medium text-slate-700">Unverified Recruiter Email</span>
                    <span className="font-semibold text-amber-600">7 / 10</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

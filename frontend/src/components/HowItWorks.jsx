const STEPS = [
  {
    step: "01",
    title: "Paste Job Details",
    desc: "Enter the job description along with optional company name and recruiter email.",
  },
  {
    step: "02",
    title: "ML & Rule Engine Scan",
    desc: "FastAPI routes the text through our NLP risk model and deterministic fraud rules.",
  },
  {
    step: "03",
    title: "10-Factor Scoring",
    desc: "Each parameter is scored from 0 to 10 and combined with high-severity overrides.",
  },
  {
    step: "04",
    title: "Actionable Verdict",
    desc: "Receive a 0–100 score, risk band, flagged keywords, and clear reasons.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="border-b border-slate-200/80 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Workflow
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            How It Works
          </h2>
          <p className="mt-3 text-base text-slate-600">
            From raw job posting to an explainable trust verdict in seconds.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <div
              key={s.step}
              className="relative rounded-2xl border border-slate-200 bg-slate-50/60 p-6"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-xs font-bold text-white">
                {s.step}
              </span>
              <h3 className="mt-4 text-base font-bold text-slate-900">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

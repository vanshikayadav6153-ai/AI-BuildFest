import { useState } from "react";

const SCAM_SAMPLE = {
  company: "GlobalTech Solutions Pvt Ltd",
  email: "hr.globaltech.jobs@gmail.com",
  text: "Earn Rs 50,000 per week working from home. No experience needed! Pay Rs 2000 registration fee to confirm your slot. Send your Aadhaar card and bank details on WhatsApp. Limited seats, apply today!",
};

const GENUINE_SAMPLE = {
  company: "Razorpay",
  email: "careers@razorpay.com",
  text: "We are hiring a Software Engineer Intern in Bengaluru. You will build and maintain REST APIs in Python and collaborate with backend engineers. Knowledge of Python, SQL, and Git is required. Stipend is Rs 35,000 per month. Apply via our official careers portal.",
};

function getBandStyle(band) {
  const b = (band || "").toLowerCase();
  if (b.includes("genuine")) return "bg-emerald-50 text-emerald-700 border-emerald-200";
  if (b.includes("low")) return "bg-sky-50 text-sky-700 border-sky-200";
  if (b.includes("suspicious")) return "bg-amber-50 text-amber-700 border-amber-200";
  return "bg-rose-50 text-rose-700 border-rose-200";
}

function getBarColor(score) {
  if (score <= 20) return "bg-emerald-500";
  if (score <= 40) return "bg-sky-500";
  if (score <= 60) return "bg-amber-500";
  return "bg-rose-600";
}

function buildDemoAnalysis(text, company, email) {
  const lower = text.toLowerCase();
  const riskyWords = [];
  const params = [];

  const hasFee = /fee|pay|deposit|registration|rs\s*2000|upi/i.test(lower);
  if (hasFee) riskyWords.push("registration fee", "pay");
  params.push({
    parameter: "registration_fee",
    score: hasFee ? 10 : 0,
    reason: hasFee
      ? "Mentions upfront payment or registration fee."
      : "No upfront payment or registration fee detected.",
  });

  const hasSensitive = /aadhaar|pan card|otp|bank details|whatsapp/i.test(lower);
  if (hasSensitive) riskyWords.push("aadhaar", "whatsapp");
  params.push({
    parameter: "sensitive_data",
    score: hasSensitive ? 9 : 0,
    reason: hasSensitive
      ? "Requests sensitive personal documents or off-platform messaging."
      : "No suspicious request for sensitive IDs or OTPs.",
  });

  const hasUrgency = /limited seats|apply today|no experience|earn rs 50,000/i.test(lower);
  if (hasUrgency) riskyWords.push("limited seats", "no experience");
  params.push({
    parameter: "jd_text_risk",
    score: hasUrgency ? 8 : 2,
    reason: hasUrgency
      ? "The overall wording is similar to risky posts."
      : "The overall wording is mostly like normal posts.",
  });

  const freeEmail = /@(gmail|yahoo|outlook|hotmail)\.com/i.test(email || "");
  params.push({
    parameter: "recruiter_email",
    score: freeEmail ? 7 : email ? 1 : 4,
    reason: freeEmail
      ? "Uses a free consumer email domain instead of a corporate domain."
      : email
        ? "Uses a domain-specific email address."
        : "No recruiter email provided to verify.",
  });

  params.push({
    parameter: "company_presence",
    score: company ? (hasFee ? 6 : 1) : 4,
    reason: company
      ? hasFee
        ? "Company details could not be cleanly verified against official sources."
        : "Company name provided with standard role description."
      : "No company name provided.",
  });

  const rawTotal = params.reduce((sum, p) => sum + p.score, 0);
  const total = Math.min(100, hasFee || hasSensitive ? Math.max(rawTotal * 2 + 12, 78) : rawTotal);

  let risk_band = "Looks genuine";
  if (total > 80) risk_band = "Very high risk";
  else if (total > 60) risk_band = "High risk";
  else if (total > 40) risk_band = "Suspicious (verify first)";
  else if (total > 20) risk_band = "Low risk";

  return {
    total_score: total,
    risk_band,
    risky_words: riskyWords,
    parameters: params,
  };
}

export default function AnalyzerSection() {
  const [text, setText] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [demoMode, setDemoMode] = useState(false);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);

  async function handleAnalyze(e) {
    e.preventDefault();
    if (!text.trim()) {
      setError("Please paste a job description to analyze.");
      return;
    }
    setError("");
    setLoading(true);
    setDemoMode(false);

    try {
      const apiUrl = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";
      const res = await fetch(`${apiUrl}/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, company, email }),
      });
      if (!res.ok) throw new Error("API error");
      const data = await res.json();
      setResult(data);
      setHistory((prev) => [
        {
          id: Date.now(),
          company: company || "Unspecified Company",
          score: data.total_score,
          band: data.risk_band,
        },
        ...prev.slice(0, 3),
      ]);
    } catch {
      const demoData = buildDemoAnalysis(text, company, email);
      setDemoMode(true);
      setResult(demoData);
      setHistory((prev) => [
        {
          id: Date.now(),
          company: company || "Unspecified Company",
          score: demoData.total_score,
          band: demoData.risk_band,
        },
        ...prev.slice(0, 3),
      ]);
    } finally {
      setLoading(false);
    }
  }

  function loadSample(sample) {
    setCompany(sample.company);
    setEmail(sample.email);
    setText(sample.text);
    setError("");
  }

  return (
    <section id="analyzer" className="border-b border-slate-200/80 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Interactive Product Preview
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Job &amp; Internship Risk Analyzer
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Paste any job description below to inspect its risk score, flagged keywords, and
            factor-by-factor breakdown.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Input Form */}
          <form
            onSubmit={handleAnalyze}
            className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 shadow-xs lg:col-span-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-semibold text-slate-900">Job Posting Details</h3>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => loadSample(SCAM_SAMPLE)}
                  className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-700 transition hover:bg-rose-100"
                >
                  Load Scam Sample
                </button>
                <button
                  type="button"
                  onClick={() => loadSample(GENUINE_SAMPLE)}
                  className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700 transition hover:bg-emerald-100"
                >
                  Load Genuine Sample
                </button>
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Company Name <span className="text-slate-400">(optional)</span>
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g., Razorpay"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Recruiter Email <span className="text-slate-400">(optional)</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g., hr@company.com"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-xs font-medium text-slate-700">
                Job Description <span className="text-rose-500">*</span>
              </label>
              <textarea
                rows={6}
                value={text}
                onChange={(e) => {
                  setText(e.target.value);
                  if (error) setError("");
                }}
                placeholder="Paste the full job or internship description here..."
                className="mt-1.5 w-full resize-none rounded-xl border border-slate-300 bg-white p-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
              {error && <p className="mt-1.5 text-xs font-medium text-rose-600">{error}</p>}
            </div>

            <div className="mt-5 flex items-center gap-3">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-60"
              >
                {loading ? "Analyzing Posting..." : "Run Risk Analysis"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setText("");
                  setCompany("");
                  setEmail("");
                  setResult(null);
                  setError("");
                  setDemoMode(false);
                }}
                className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
              >
                Clear
              </button>
            </div>
          </form>

          {/* Output Panel */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-6">
            {!result ? (
              <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                    />
                  </svg>
                </div>
                <h3 className="mt-4 text-base font-semibold text-slate-900">Ready to Analyze</h3>
                <p className="mt-1.5 max-w-sm text-sm text-slate-500">
                  Paste a job description or click one of the sample buttons on the left to see the
                  live risk score and parameter breakdown.
                </p>
              </div>
            ) : (
              <div>
                {demoMode && (
                  <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs font-medium text-amber-800">
                    Demo Preview: Backend API is currently offline, so a client-side sample
                    analysis is shown.
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                      Overall Risk Score
                    </p>
                    <p className="mt-1 text-4xl font-extrabold text-slate-900">
                      {result.total_score}{" "}
                      <span className="text-base font-medium text-slate-400">/ 100</span>
                    </p>
                  </div>
                  <span
                    className={`rounded-full border px-3.5 py-1 text-xs font-semibold ${getBandStyle(
                      result.risk_band
                    )}`}
                  >
                    {result.risk_band}
                  </span>
                </div>

                <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${getBarColor(
                      result.total_score
                    )}`}
                    style={{ width: `${Math.min(100, Math.max(4, result.total_score))}%` }}
                  />
                </div>

                {result.risky_words && result.risky_words.length > 0 && (
                  <div className="mt-4">
                    <p className="text-xs font-semibold text-slate-700">Flagged Keywords</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {result.risky_words.map((word, idx) => (
                        <span
                          key={idx}
                          className="rounded-md bg-rose-50 px-2.5 py-1 text-xs font-medium text-rose-700 ring-1 ring-rose-200/70"
                        >
                          {word}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {result.parameters && result.parameters.length > 0 && (
                  <div className="mt-5">
                    <p className="text-xs font-semibold text-slate-700">Parameter Breakdown</p>
                    <div className="mt-2.5 max-h-60 space-y-2 overflow-y-auto pr-1">
                      {result.parameters.map((p, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl border border-slate-100 bg-slate-50/80 px-3.5 py-2.5"
                        >
                          <div className="flex items-center justify-between text-xs font-semibold text-slate-800">
                            <span className="capitalize">{p.parameter.replace(/_/g, " ")}</span>
                            <span
                              className={
                                p.score >= 7
                                  ? "text-rose-600"
                                  : p.score >= 4
                                    ? "text-amber-600"
                                    : "text-emerald-600"
                              }
                            >
                              {p.score} / 10
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-slate-600">{p.reason}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Recent Scans */}
        {history.length > 0 && (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Recent Session Scans
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {history.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs"
                >
                  <span className="truncate font-medium text-slate-800">{item.company}</span>
                  <span className="ml-2 shrink-0 font-bold text-indigo-600">{item.score}/100</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

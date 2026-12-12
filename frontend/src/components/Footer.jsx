import { useState } from "react";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState({ type: "", text: "" });

  function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setStatus({ type: "error", text: "Please enter a valid email address." });
      return;
    }
    if (!message.trim()) {
      setStatus({ type: "error", text: "Please enter a short message or feedback." });
      return;
    }
    setStatus({
      type: "success",
      text: "Thank you! Your feedback has been recorded for this session.",
    });
    setEmail("");
    setMessage("");
  }

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
                  />
                </svg>
              </div>
              <span className="text-lg font-bold text-white">JobSafe</span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              AI Fraudulent Job &amp; Internship Detector built for AI Build Fest. Apply smart,
              verify every posting, and stay safe.
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-xs text-slate-400">
              <a href="#analyzer" className="hover:text-white">Analyzer</a>
              <a href="#problem-solution" className="hover:text-white">Problem &amp; Solution</a>
              <a href="#features" className="hover:text-white">Features</a>
              <a href="#how-it-works" className="hover:text-white">How It Works</a>
              <a href="#tech-stack" className="hover:text-white">Tech Stack</a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h3 className="text-sm font-semibold text-white">Contact &amp; Feedback</h3>
            <form onSubmit={handleSubmit} className="mt-3 grid gap-3 sm:grid-cols-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="rounded-lg border border-slate-700 bg-slate-800 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
              />
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share feedback or report a scam pattern..."
                className="rounded-lg border border-slate-700 bg-slate-800 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
              />
              <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  className="rounded-lg bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-700"
                >
                  Send Feedback
                </button>
                {status.text && (
                  <p
                    className={`text-xs font-medium ${
                      status.type === "error" ? "text-rose-400" : "text-emerald-400"
                    }`}
                  >
                    {status.text}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 text-xs text-slate-500">
          © {CURRENT_YEAR} JobSafe — AI Build Fest Hackathon Project.
        </div>
      </div>
    </footer>
  );
}

import { useState } from "react";

function App() {
  const [jd, setJd] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function analyze() {
    if (!jd.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("http://127.0.0.1:8000/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: jd }),
      });
      setResult(await res.json());
    } catch {
      alert("Could not reach the API. Is the backend running?");
    }
    setLoading(false);
  }

  return (
    <div className="flex min-h-screen bg-slate-100 font-sans">
      <aside className="w-56 bg-indigo-950 p-6 text-white">
        <h2 className="text-2xl font-bold">JobSafe</h2>
        <p className="mb-8 text-xs opacity-70">Apply Smart. Stay Safe.</p>
        <a className="mb-2 block rounded-lg bg-indigo-700 p-3" href="#">Home</a>
        <a className="mb-2 block rounded-lg p-3 hover:bg-indigo-900" href="#">History</a>
        <a className="mb-2 block rounded-lg p-3 hover:bg-indigo-900" href="#">About</a>
        <a className="mb-2 block rounded-lg p-3 hover:bg-indigo-900" href="#">Settings</a>
      </aside>

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-indigo-950">
          AI Fraudulent Job &amp; Internship Detector
        </h1>
        <p className="mb-6 text-gray-600">
          Analyze job postings and get a trust score based on 10 key factors
        </p>

        <div className="rounded-xl bg-white p-5 shadow">
          <h3 className="font-semibold">Paste Job Description</h3>
          <textarea
            className="mt-3 h-28 w-full resize-none rounded-lg border border-gray-300 p-3"
            placeholder="Paste the JD here..."
            value={jd}
            onChange={(e) => setJd(e.target.value)}
          />
          <button
            onClick={analyze}
            className="mt-3 rounded-lg bg-indigo-700 px-8 py-3 font-medium text-white hover:bg-indigo-800"
          >
            {loading ? "Analyzing..." : "Analyze"}
          </button>
        </div>

        {result && (
          <div className="mt-6 rounded-xl bg-white p-5 shadow">
            <h3 className="font-semibold">Analysis Result</h3>
            <p className="my-3 text-5xl font-bold text-indigo-950">
              {result.total_score} <span className="text-xl text-gray-500">/ 100</span>
            </p>
            <p className="text-gray-600">
              Risky words: {result.risky_words.join(", ")}
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
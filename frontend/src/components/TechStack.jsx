const STACK = [
  { name: "React 19", role: "Interactive UI & State" },
  { name: "Vite", role: "Fast Build & Dev Server" },
  { name: "Tailwind CSS", role: "Design System & Layout" },
  { name: "FastAPI", role: "High-Speed Python API" },
  { name: "PyTorch", role: "Deep Learning Runtime" },
  { name: "Sentence-Transformers", role: "Semantic Text Embeddings" },
  { name: "Scikit-learn", role: "Risk Classification" },
  { name: "RapidFuzz", role: "Fuzzy Domain & Name Matching" },
];

export default function TechStack() {
  return (
    <section id="tech-stack" className="border-b border-slate-200/80 bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Architecture
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Technology Stack
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Powered by modern web tooling and production-grade Python ML libraries.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STACK.map((item) => (
            <div
              key={item.name}
              className="rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-xs transition hover:border-indigo-200"
            >
              <p className="text-sm font-bold text-slate-900">{item.name}</p>
              <p className="mt-1 text-xs text-slate-500">{item.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

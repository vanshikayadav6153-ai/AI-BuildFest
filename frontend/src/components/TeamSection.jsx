const TEAM = [
  {
    name: "Vanshika Yadav",
    role: "ML & Backend Engineering",
    initials: "VY",
  },
  {
    name: "AI BuildFest Team",
    role: "Frontend, Rules Engine & Product",
    initials: "AB",
  },
];

export default function TeamSection() {
  return (
    <section id="team" className="border-b border-slate-200/80 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Built For AI Build Fest
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            The Team
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Dedicated to making job and internship hunting safer for students and early-career
            talent.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-3xl gap-6 sm:grid-cols-2">
          {TEAM.map((member) => (
            <div
              key={member.name}
              className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-6"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
                {member.initials}
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">{member.name}</h3>
                <p className="text-sm text-slate-600">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

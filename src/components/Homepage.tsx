export default function Homepage() {
  return (
    <section className="grid gap-6 lg:grid-cols-[1.2fr,0.8fr]">
      <div className="card-glass p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-600">Experience First</p>
        <h2 className="text-3xl font-bold text-slate-900 mt-2">Complete eFeedback peer review flow</h2>
        <p className="text-slate-600 mt-3">
          This reference UI stitches together the core instructor and student journeys from the specification. Use the
          tabs above to explore dashboards, generate access codes, and walk through a mobile-friendly feedback form.
        </p>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <FeatureCard title="Instructors" description="Create sections, add presenters, and generate timed access codes." />
          <FeatureCard title="Students" description="Enroll with instructor codes, verify session access, and submit feedback." />
          <FeatureCard title="Analytics" description="See feedback summaries by section, code, and presenter." />
          <FeatureCard title="Design System" description="Glassmorphism surfaces, gradient CTAs, and responsive grids." />
        </div>
      </div>
      <div className="card-glass p-6 flex flex-col gap-4">
        <h3 className="section-title">Live Preview Checklist</h3>
        <ul className="list-disc pl-5 text-slate-600 space-y-2">
          <li>Tap between Instructor and Students tabs to switch personas.</li>
          <li>Use the mock authentication panels to set context.</li>
          <li>Generate access codes and explore mobile-friendly rating inputs.</li>
          <li>All components are written in React + TypeScript with Tailwind utility styling.</li>
        </ul>
        <div className="mt-auto">
          <a className="btn-primary inline-flex items-center gap-2" href="https://github.com/" target="_blank" rel="noreferrer">
            View Deployment Notes
          </a>
        </div>
      </div>
    </section>
  )
}

function FeatureCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-xl border border-slate-100 bg-white/80 p-4 shadow-sm">
      <p className="font-semibold text-slate-900">{title}</p>
      <p className="text-sm text-slate-600 mt-1">{description}</p>
    </div>
  )
}

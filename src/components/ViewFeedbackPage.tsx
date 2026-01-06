const feedbackEntries = [
  {
    id: 'f1',
    presenterName: 'Alex Johnson',
    section: 'COMM 101 - A',
    speechType: 'Informative',
    ratings: { organization: 4, content: 5, delivery: 4, language: 4, overall: 5 },
    strengths: 'Clear outline and engaging visuals.',
    improvements: 'Pace the opening section more slowly.',
    submittedAt: '2024-10-01T12:30:00Z',
  },
  {
    id: 'f2',
    presenterName: 'Jamie Lee',
    section: 'COMM 101 - A',
    speechType: 'Persuasive',
    ratings: { organization: 3, content: 4, delivery: 3, language: 4, overall: 4 },
    strengths: 'Strong thesis and supporting data.',
    improvements: 'Vary vocal tone and gestures for emphasis.',
    submittedAt: '2024-09-30T10:15:00Z',
  },
]

export default function ViewFeedbackPage() {
  return (
    <section className="card-glass p-6">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-600">History</p>
      <h3 className="text-2xl font-bold text-slate-900">Your submitted feedback</h3>
      <p className="text-sm text-slate-600">Filter by section, speech type, or presenter to revisit past submissions.</p>

      <div className="mt-4 grid gap-3 md:grid-cols-3">
        <select className="input-field">
          <option>All sections</option>
          <option>COMM 101 - A</option>
        </select>
        <select className="input-field">
          <option>All speech types</option>
          <option>Informative</option>
          <option>Persuasive</option>
        </select>
        <select className="input-field">
          <option>All presenters</option>
          <option>Alex Johnson</option>
          <option>Jamie Lee</option>
        </select>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {feedbackEntries.map((entry) => (
          <article key={entry.id} className="rounded-xl border border-slate-200 bg-white/80 p-4 shadow-sm">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-sm text-slate-500">Presenter</p>
                <p className="font-semibold text-slate-900">{entry.presenterName}</p>
              </div>
              <div className="text-right text-sm text-slate-500">{new Date(entry.submittedAt).toLocaleString()}</div>
            </div>
            <div className="mt-2 flex flex-wrap gap-2 text-sm">
              <span className="badge">{entry.section}</span>
              <span className="badge">{entry.speechType}</span>
              <span className="badge">{entry.ratings.overall}/5 overall</span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 text-sm text-slate-700">
              <p>Organization: {entry.ratings.organization}/5</p>
              <p>Content: {entry.ratings.content}/5</p>
              <p>Delivery: {entry.ratings.delivery}/5</p>
              <p>Language: {entry.ratings.language}/5</p>
            </div>
            <div className="mt-3 space-y-2 text-sm text-slate-700">
              <p>
                <span className="font-semibold text-slate-900">Strengths:</span> {entry.strengths}
              </p>
              <p>
                <span className="font-semibold text-slate-900">Improvements:</span> {entry.improvements}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

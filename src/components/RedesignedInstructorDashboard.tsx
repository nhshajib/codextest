import { useMemo, useState } from 'react'

const sampleSections = [
  { id: 'sec-101', name: 'COMM 101 - A', schedule: 'Mondays 9:00 AM' },
  { id: 'sec-202', name: 'COMM 202 - B', schedule: 'Wednesdays 1:00 PM' },
]

const samplePresenters = [
  { id: 'p1', sectionId: 'sec-101', name: 'Alex Johnson', speechType: 'Informative', date: '2024-11-10' },
  { id: 'p2', sectionId: 'sec-101', name: 'Jamie Lee', speechType: 'Persuasive', date: '2024-11-10' },
  { id: 'p3', sectionId: 'sec-202', name: 'Chris Evans', speechType: 'Special Occasion', date: '2024-11-12' },
]

export default function RedesignedInstructorDashboard({ instructorId }: { instructorId: string }) {
  const [selectedSection, setSelectedSection] = useState(sampleSections[0].id)
  const [speechType, setSpeechType] = useState('Informative')
  const [newPresenter, setNewPresenter] = useState('')
  const [date, setDate] = useState('2024-11-10')

  const filtered = useMemo(
    () => samplePresenters.filter((p) => p.sectionId === selectedSection && p.speechType === speechType),
    [selectedSection, speechType]
  )

  return (
    <section className="card-glass p-6">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-600">Sections</p>
          <h3 className="text-2xl font-bold text-slate-900">Presenter management</h3>
          <p className="text-sm text-slate-600">Add presenters in batches and filter by speech type + date.</p>
        </div>
        <div className="text-right text-sm text-slate-500">Instructor ID: {instructorId || 'not set'}</div>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-3">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Section</label>
          <select className="input-field" value={selectedSection} onChange={(e) => setSelectedSection(e.target.value)}>
            {sampleSections.map((section) => (
              <option key={section.id} value={section.id}>
                {section.name} · {section.schedule}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Speech type</label>
          <select className="input-field" value={speechType} onChange={(e) => setSpeechType(e.target.value)}>
            <option>Informative</option>
            <option>Persuasive</option>
            <option>Special Occasion</option>
            <option>Impromptu</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Presentation date</label>
          <input className="input-field" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-dashed border-purple-200 bg-purple-50/60 p-4">
        <h4 className="font-semibold text-slate-900">Add presenters</h4>
        <p className="text-sm text-slate-600">One name per line. Click save to append to the selected section + speech type.</p>
        <div className="mt-3 grid gap-2 md:grid-cols-[2fr,1fr]">
          <textarea
            className="input-field min-h-[120px]"
            value={newPresenter}
            placeholder="e.g., Jordan Smith\nTaylor Brooks"
            onChange={(e) => setNewPresenter(e.target.value)}
          />
          <div className="flex flex-col gap-2">
            <button className="btn-primary w-full">Save all presenters</button>
            <button className="btn-secondary w-full">Clear</button>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <h4 className="section-title">Filtered presenters</h4>
        <div className="grid gap-3 md:grid-cols-2">
          {filtered.map((presenter) => (
            <article key={presenter.id} className="rounded-xl border border-slate-200 bg-white/80 p-4 shadow-sm">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-semibold text-slate-900">{presenter.name}</p>
                  <p className="text-sm text-slate-500">Date: {presenter.date}</p>
                </div>
                <span className="badge">{presenter.speechType}</span>
              </div>
              <button className="mt-3 text-sm text-red-600 hover:underline">Delete presenter</button>
            </article>
          ))}
          {filtered.length === 0 && <p className="text-sm text-slate-500">No presenters match this filter yet.</p>}
        </div>
      </div>
    </section>
  )
}

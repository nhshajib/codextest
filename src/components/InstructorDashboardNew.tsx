import { useMemo, useState } from 'react'

const accessCodeHistory = [
  {
    accessCode: 'ACD782',
    pin: '9241',
    sectionName: 'COMM 101 - A',
    speechType: 'Informative',
    presenters: ['Alex Johnson', 'Jamie Lee'],
    isActive: true,
    expiresAt: Date.now() + 1000 * 60 * 60,
    usageCount: 7,
    createdAt: '2024-10-01T12:00:00Z',
  },
  {
    accessCode: 'BRV331',
    pin: '4401',
    sectionName: 'COMM 202 - B',
    speechType: 'Special Occasion',
    presenters: ['Chris Evans'],
    isActive: false,
    expiresAt: Date.now() - 1000 * 60 * 30,
    usageCount: 2,
    createdAt: '2024-09-30T14:00:00Z',
    deactivatedAt: '2024-10-02T08:00:00Z',
  },
]

export default function InstructorDashboardNew({ instructorId }: { instructorId: string }) {
  const [selectedSection, setSelectedSection] = useState('COMM 101 - A')
  const [speechType, setSpeechType] = useState('Informative')
  const [presenters, setPresenters] = useState<string[]>([])
  const [duration, setDuration] = useState(120)

  const activeCodes = useMemo(() => accessCodeHistory.filter((code) => code.isActive), [])

  const togglePresenter = (name: string) => {
    setPresenters((prev) => (prev.includes(name) ? prev.filter((p) => p !== name) : [...prev, name]))
  }

  return (
    <section className="card-glass p-6">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-600">Access Codes</p>
          <h3 className="text-2xl font-bold text-slate-900">Generate, activate, and audit</h3>
          <p className="text-sm text-slate-600">Configurable duration, presenter multi-select, and usage tracking.</p>
        </div>
        <div className="text-sm text-slate-500">Instructor ID: {instructorId || 'not set'}</div>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-4">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Section</label>
          <select className="input-field" value={selectedSection} onChange={(e) => setSelectedSection(e.target.value)}>
            <option>COMM 101 - A</option>
            <option>COMM 202 - B</option>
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
          <label className="text-sm font-semibold text-slate-700">Presenters</label>
          <div className="rounded-lg border border-slate-200 bg-white/70 p-3 space-y-2">
            {['Alex Johnson', 'Jamie Lee', 'Chris Evans'].map((name) => (
              <label key={name} className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={presenters.includes(name)} onChange={() => togglePresenter(name)} />
                {name}
              </label>
            ))}
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Duration (minutes)</label>
          <input
            className="input-field"
            type="number"
            min={10}
            max={240}
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
          />
          <p className="text-xs text-slate-500">Expires {duration / 60}h after creation.</p>
        </div>
      </div>

      <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button className="btn-primary">Generate code</button>
        <p className="text-sm text-slate-500">Character set excludes O, 0, I, 1 to avoid confusion.</p>
      </div>

      <div className="mt-6 grid gap-3 lg:grid-cols-2">
        {activeCodes.map((code) => (
          <article key={code.accessCode} className="rounded-xl border border-slate-200 bg-white/80 p-4 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="text-sm text-slate-500">Access Code</p>
                <p className="font-mono text-2xl font-bold tracking-widest">{code.accessCode}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-slate-500">PIN</p>
                <p className="font-mono text-xl font-bold">{code.pin}</p>
              </div>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
              <span className="badge">{code.sectionName}</span>
              <span className="badge">{code.speechType}</span>
              <span className="badge">Usage {code.usageCount}</span>
            </div>
            <p className="mt-2 text-sm text-slate-600">Presenters: {code.presenters.join(', ')}</p>
            <p className="text-xs text-slate-500">Expires in ~{Math.round((code.expiresAt - Date.now()) / (1000 * 60))} minutes</p>
            <div className="mt-3 flex flex-wrap gap-2 text-sm">
              <button className="btn-secondary">Deactivate</button>
              <button className="btn-secondary">Reactivate</button>
              <button className="btn-secondary">Copy code</button>
              <button className="text-red-600 hover:underline">Delete</button>
            </div>
          </article>
        ))}
        {activeCodes.length === 0 && <p className="text-sm text-slate-500">No active codes yet.</p>}
      </div>
    </section>
  )
}

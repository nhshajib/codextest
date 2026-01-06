import { useMemo, useState } from 'react'

const verifiedCode = {
  accessCode: 'ACD782',
  pin: '9241',
  sectionName: 'COMM 101 - A',
  speechType: 'Informative',
  presenters: ['Alex Johnson', 'Jamie Lee'],
  expiresAt: Date.now() + 1000 * 60 * 90,
}

const ratingLabels = [
  { key: 'organization', label: 'Organization' },
  { key: 'content', label: 'Content' },
  { key: 'delivery', label: 'Delivery' },
  { key: 'language', label: 'Language' },
  { key: 'overall', label: 'Overall Performance' },
]

export default function StudentFeedbackPage() {
  const [codeInput, setCodeInput] = useState(verifiedCode.accessCode)
  const [pinInput, setPinInput] = useState(verifiedCode.pin)
  const [verified, setVerified] = useState(true)
  const [presenter, setPresenter] = useState(verifiedCode.presenters[0])
  const [ratings, setRatings] = useState<Record<string, number>>({})
  const [strengths, setStrengths] = useState('')
  const [improvements, setImprovements] = useState('')

  const timeRemaining = useMemo(() => Math.max(verifiedCode.expiresAt - Date.now(), 0), [])

  const updateRating = (category: string, value: number) => {
    setRatings((prev) => ({ ...prev, [category]: value }))
  }

  const submitFeedback = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStrengths('')
    setImprovements('')
    alert('Feedback submitted!')
  }

  return (
    <section className="card-glass p-6">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-600">Student session</p>
      <div className="flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="text-2xl font-bold text-slate-900">Access code verification</h3>
          <p className="text-sm text-slate-600">
            Enter a 6-char code + 4-digit PIN to unlock the feedback form. Timer counts down from 2 hours.
          </p>
        </div>
        <div className="rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold text-purple-700">
          Time remaining: {Math.floor(timeRemaining / (1000 * 60 * 60))}h {Math.floor((timeRemaining / (1000 * 60)) % 60)}m
        </div>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-[1fr,1fr,auto] md:items-end">
        <div>
          <label className="text-sm font-semibold text-slate-700">Access code</label>
          <input
            className="input-field mt-1 font-mono uppercase"
            value={codeInput}
            onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
            maxLength={6}
          />
        </div>
        <div>
          <label className="text-sm font-semibold text-slate-700">PIN</label>
          <input className="input-field mt-1 font-mono" value={pinInput} onChange={(e) => setPinInput(e.target.value)} maxLength={4} />
        </div>
        <button className="btn-primary">Verify code</button>
      </div>

      {verified && (
        <form className="mt-6 space-y-4" onSubmit={submitFeedback}>
          <div className="grid gap-3 md:grid-cols-2">
            <div>
              <p className="text-sm text-slate-500">Section</p>
              <p className="font-semibold text-slate-900">{verifiedCode.sectionName}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Speech type</p>
              <p className="font-semibold text-slate-900">{verifiedCode.speechType}</p>
            </div>
            <div>
              <label className="text-sm font-semibold text-slate-700">Presenter</label>
              <select className="input-field mt-1" value={presenter} onChange={(e) => setPresenter(e.target.value)}>
                {verifiedCode.presenters.map((name) => (
                  <option key={name}>{name}</option>
                ))}
              </select>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white/80 p-3 text-sm text-slate-600">
              Mobile legend: 1=Poor, 2=Fair, 3=Good, 4=Very Good, 5=Excellent
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {ratingLabels.map((rating) => (
              <RatingRow key={rating.key} label={rating.label} value={ratings[rating.key] ?? 0} onChange={(val) => updateRating(rating.key, val)} />
            ))}
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <div>
              <label className="text-sm font-semibold text-slate-700">Strengths</label>
              <textarea
                className="input-field mt-1 min-h-[120px]"
                value={strengths}
                onChange={(e) => setStrengths(e.target.value)}
                minLength={10}
                required
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-slate-700">Improvements</label>
              <textarea
                className="input-field mt-1 min-h-[120px]"
                value={improvements}
                onChange={(e) => setImprovements(e.target.value)}
                minLength={10}
                required
              />
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button className="btn-primary w-full sm:w-auto" type="submit">
              Submit feedback
            </button>
            <p className="text-sm text-slate-500">Submissions stay anonymous to presenters; instructors see names in analytics.</p>
          </div>
        </form>
      )}
    </section>
  )
}

function RatingRow({
  label,
  value,
  onChange,
}: {
  label: string
  value: number
  onChange: (val: number) => void
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white/80 p-3">
      <div className="flex items-center justify-between gap-2">
        <p className="font-semibold text-slate-900">{label}</p>
        <p className="text-sm text-slate-500">{value ? `${value}/5` : 'Not set'}</p>
      </div>
      <div className="mt-2 grid grid-cols-5 gap-2 text-center text-sm font-semibold">
        {[1, 2, 3, 4, 5].map((score) => (
          <button
            key={score}
            type="button"
            className={`rounded-lg border px-3 py-2 ${value === score ? 'border-purple-500 bg-purple-100 text-purple-700' : 'border-slate-200 bg-white'}`}
            onClick={() => onChange(score)}
          >
            {score}
          </button>
        ))}
      </div>
    </div>
  )
}

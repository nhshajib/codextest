import { useState } from 'react'

const sectionsForCode = {
  ABCD1234: [
    { id: 'sec-101', name: 'COMM 101 - A', schedule: 'Mondays 9:00 AM' },
    { id: 'sec-102', name: 'COMM 101 - B', schedule: 'Tuesdays 10:30 AM' },
  ],
}

export default function StudentAuthPage({ onAuthenticate }: { onAuthenticate: (id: string) => void }) {
  const [mode, setMode] = useState<'signup' | 'login'>('signup')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [code, setCode] = useState('ABCD1234')
  const [sectionId, setSectionId] = useState('sec-101')

  const sections = sectionsForCode[code] ?? []

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onAuthenticate(`${mode}-${name || 'student'}`)
  }

  return (
    <div>
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-600">Student</p>
      <h3 className="text-xl font-bold text-slate-900">{mode === 'signup' ? 'Create account' : 'Login'}</h3>
      <p className="text-sm text-slate-600 mb-4">Uses instructor code lookup and custom student tokens.</p>
      <div className="mb-3 grid grid-cols-2 gap-2 text-sm font-semibold">
        <button
          className={`rounded-lg px-3 py-2 ${mode === 'signup' ? 'bg-purple-600 text-white' : 'bg-slate-100 text-slate-700'}`}
          onClick={() => setMode('signup')}
        >
          Sign up
        </button>
        <button
          className={`rounded-lg px-3 py-2 ${mode === 'login' ? 'bg-purple-600 text-white' : 'bg-slate-100 text-slate-700'}`}
          onClick={() => setMode('login')}
        >
          Login
        </button>
      </div>
      <form className="space-y-3" onSubmit={handleSubmit}>
        {mode === 'signup' && (
          <>
            <div>
              <label className="text-sm font-semibold text-slate-700">Name</label>
              <input className="input-field mt-1" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div>
              <label className="text-sm font-semibold text-slate-700">Institution Email</label>
              <input
                className="input-field mt-1"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@school.edu"
                required
              />
            </div>
          </>
        )}
        <div>
          <label className="text-sm font-semibold text-slate-700">Password</label>
          <input
            className="input-field mt-1"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={6}
            required
          />
        </div>
        {mode === 'signup' && (
          <>
            <div>
              <label className="text-sm font-semibold text-slate-700">Instructor code</label>
              <input
                className="input-field mt-1"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                minLength={8}
                maxLength={8}
              />
              <p className="text-xs text-slate-500 mt-1">Real-time lookup populates sections on valid code.</p>
            </div>
            <div>
              <label className="text-sm font-semibold text-slate-700">Section</label>
              <select className="input-field mt-1" value={sectionId} onChange={(e) => setSectionId(e.target.value)}>
                {sections.map((section) => (
                  <option key={section.id} value={section.id}>
                    {section.name} · {section.schedule}
                  </option>
                ))}
              </select>
            </div>
          </>
        )}
        <button className="btn-primary w-full" type="submit">
          {mode === 'signup' ? 'Create student account' : 'Login'}
        </button>
      </form>
    </div>
  )
}

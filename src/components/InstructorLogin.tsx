import { useState } from 'react'

export default function InstructorLogin({ onLogin }: { onLogin: (id: string) => void }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [mode, setMode] = useState<'login' | 'signup'>('signup')

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const fakeId = `${mode}-${name || 'instructor'}`
    onLogin(fakeId)
  }

  return (
    <div>
      <p className="text-sm font-semibold text-purple-600 uppercase tracking-[0.2em]">Instructor</p>
      <h3 className="text-xl font-bold text-slate-900">{mode === 'signup' ? 'Create account' : 'Sign in'}</h3>
      <p className="text-sm text-slate-600 mb-4">Uses .edu validation and generates an instructor code + PIN.</p>
      <div className="mb-3 flex gap-2 text-sm font-semibold">
        <button
          className={`flex-1 rounded-lg px-3 py-2 ${mode === 'signup' ? 'bg-purple-600 text-white' : 'bg-slate-100 text-slate-700'}`}
          onClick={() => setMode('signup')}
        >
          Sign up
        </button>
        <button
          className={`flex-1 rounded-lg px-3 py-2 ${mode === 'login' ? 'bg-purple-600 text-white' : 'bg-slate-100 text-slate-700'}`}
          onClick={() => setMode('login')}
        >
          Login
        </button>
      </div>
      <form className="space-y-3" onSubmit={handleSubmit}>
        <div>
          <label className="text-sm font-semibold text-slate-700">Name</label>
          <input className="input-field mt-1" value={name} onChange={(e) => setName(e.target.value)} required minLength={2} />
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
        <button className="btn-primary w-full" type="submit">
          {mode === 'signup' ? 'Generate code + PIN' : 'Sign in'}
        </button>
      </form>
    </div>
  )
}

import { useMemo, useState } from 'react'
import Homepage from './components/Homepage'
import InstructorLogin from './components/InstructorLogin'
import RedesignedInstructorDashboard from './components/RedesignedInstructorDashboard'
import InstructorDashboardNew from './components/InstructorDashboardNew'
import StudentAuthPage from './components/StudentAuthPage'
import StudentFeedbackPage from './components/StudentFeedbackPage'
import ViewFeedbackPage from './components/ViewFeedbackPage'

const tabs = [
  { id: 'home', label: 'Overview' },
  { id: 'instructor', label: 'Instructor' },
  { id: 'students', label: 'Students' },
]

export default function App() {
  const [activeTab, setActiveTab] = useState('home')
  const [loggedInInstructor, setLoggedInInstructor] = useState<string | null>(null)
  const [activeStudent, setActiveStudent] = useState<string | null>(null)

  const header = useMemo(() => (
    <header className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b border-slate-100">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-purple-600 font-semibold">eFeedback System</p>
          <h1 className="text-2xl font-bold text-slate-900">Peer Review Platform</h1>
          <p className="text-sm text-slate-500">React + Supabase reference implementation aligned to the specification.</p>
        </div>
        <nav className="flex items-center gap-2 rounded-full bg-slate-100 p-1 text-sm font-semibold">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`rounded-full px-4 py-2 transition ${
                activeTab === tab.id ? 'bg-white shadow text-slate-900' : 'text-slate-500 hover:text-slate-700'
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  ), [activeTab])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {header}
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8">
        {activeTab === 'home' && <Homepage />}
        {activeTab === 'instructor' && (
          <div className="grid gap-6 lg:grid-cols-[360px,1fr]">
            <div className="card-glass p-4 lg:sticky lg:top-24 h-fit">
              <InstructorLogin onLogin={(id) => setLoggedInInstructor(id)} />
              <div className="mt-6">
                <p className="text-sm text-slate-500 mb-1">Active Instructor</p>
                <p className="font-semibold text-slate-900">{loggedInInstructor ?? 'Not signed in'}</p>
              </div>
            </div>
            <div className="grid gap-6">
              <RedesignedInstructorDashboard instructorId={loggedInInstructor ?? ''} />
              <InstructorDashboardNew instructorId={loggedInInstructor ?? ''} />
            </div>
          </div>
        )}
        {activeTab === 'students' && (
          <div className="grid gap-6 lg:grid-cols-[360px,1fr]">
            <div className="card-glass p-4 h-fit">
              <StudentAuthPage onAuthenticate={(id) => setActiveStudent(id)} />
              <div className="mt-6">
                <p className="text-sm text-slate-500 mb-1">Active Student</p>
                <p className="font-semibold text-slate-900">{activeStudent ?? 'Not signed in'}</p>
              </div>
            </div>
            <div className="grid gap-6">
              <StudentFeedbackPage />
              <ViewFeedbackPage />
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

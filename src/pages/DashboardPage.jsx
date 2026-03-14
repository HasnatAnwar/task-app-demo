import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useTeams, useTasks } from '../hooks/useData'
import { StatusBadge, Spinner } from '../components/ui'

// start card show on the dashboard 
function StatCard({ label, value, icon, to, color }) {
  return (
    <Link to={to} className="card p-5 hover:shadow-card-hover transition-all duration-200 block group">
      <div className="flex items-center justify-between mb-3">
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${color}`}>
          {icon}
        </div>
        <svg className="w-4 h-4 text-surface-300 group-hover:text-brand-400 transition-colors"
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </div>
      <p className="text-2xl font-bold text-surface-900">{value}</p>
      <p className="text-sm text-surface-500 mt-0.5">{label}</p>
    </Link>
  )
}

export default function DashboardPage() {


  // get the user 
  const { user } = useAuth()
  // get the teams data and deal with it
  const { teams, loading: teamsLoading, fetchTeams } = useTeams()
  // get thetask data and deal withit 
  const { tasks, loading: tasksLoading, fetchTasks } = useTasks()

  // first call and call every time when ever the data is changed 
  useEffect(() => {
    fetchTeams()
    fetchTasks()
  }, [fetchTeams, fetchTasks])

  // progess tracking color and tags 
  const pending     = tasks.filter((t) => t.status === 'pending').length
  const inProgress  = tasks.filter((t) => t.status === 'in_progress').length
  const completed   = tasks.filter((t) => t.status === 'completed').length
  // to cut the latest 5 tasks 
  const recentTasks = tasks.slice(0, 5)

  return (
    <div className="max-w-5xl mx-auto animate-slide-up space-y-8">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-surface-900 tracking-tight">
          Good {greeting()}, {user?.username} 👋
        </h1>
        <p className="text-sm text-surface-500 mt-1">Here&apos;s what&apos;s happening across your teams.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Teams"
          value={teamsLoading ? '…' : teams.length}
          to="/teams"
          color="bg-brand-50"
          icon={
            <svg className="w-5 h-5 text-brand-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a4 4 0 00-5-3.87M9 20H4v-2a4 4 0 015-3.87m6-4.13a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          }
        />
        <StatCard
          label="Pending"
          value={tasksLoading ? '…' : pending}
          to="/tasks"
          color="bg-amber-50"
          icon={
            <svg className="w-5 h-5 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <StatCard
          label="In Progress"
          value={tasksLoading ? '…' : inProgress}
          to="/tasks"
          color="bg-blue-50"
          icon={
            <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          }
        />
        <StatCard
          label="Completed"
          value={tasksLoading ? '…' : completed}
          to="/tasks"
          color="bg-emerald-50"
          icon={
            <svg className="w-5 h-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
      </div>

      {/* Recent tasks */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-semibold text-surface-900">Recent Tasks</h2>
          <Link to="/tasks" className="text-sm text-brand-600 hover:underline font-medium">View all</Link>
        </div>

        {tasksLoading ? (
          <div className="flex justify-center py-10"><Spinner /></div>
        ) : recentTasks.length === 0 ? (
          <p className="text-sm text-surface-400 text-center py-8">No tasks yet. Go create one!</p>
        ) : (
          <div className="space-y-3">
            {recentTasks.map((task) => (
              <div key={task.id}
                className="flex items-center justify-between py-2.5 border-b border-surface-50 last:border-0">
                <div>
                  <p className="text-sm font-medium text-surface-800">{task.title}</p>
                  <p className="text-xs text-surface-400">Team -- {task.teamname}</p>
                </div>
                <StatusBadge status={task.status} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function greeting() {
  const h = new Date().getHours()
  if (h < 12) return 'morning'
  if (h < 18) return 'afternoon'
  return 'evening'
}

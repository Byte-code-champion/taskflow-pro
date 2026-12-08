import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts'
import { useApp } from '../context/AppContext'
import { timeAgo } from '../components/Topbar'
import Badge from '../components/Badge'

function StatCard({ label, value, icon, color }) {
  return (
    <div className="fade-in rounded-xl bg-white p-5 shadow-sm dark:bg-slate-800">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">{label}</p>
          <p className="mt-1 text-3xl font-bold">{value}</p>
        </div>
        <div className={`flex h-12 w-12 items-center justify-center rounded-full text-xl ${color}`}>{icon}</div>
      </div>
    </div>
  )
}

const COLORS = ['#94a3b8', '#6366f1', '#22c55e']

function Dashboard() {
  const { projects, tasks, members, activity } = useApp()

  const todo = tasks.filter((t) => t.status === 'To Do').length
  const inProgress = tasks.filter((t) => t.status === 'In Progress').length
  const completed = tasks.filter((t) => t.status === 'Completed').length

  const chartData = [
    { name: 'To Do', count: todo },
    { name: 'In Progress', count: inProgress },
    { name: 'Completed', count: completed },
  ]

  const projectData = projects.map((p) => ({ name: p.name, progress: Number(p.progress) }))

  // tasks not completed, sorted by nearest due date
  const upcoming = tasks
    .filter((t) => t.status !== 'Completed')
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    .slice(0, 5)

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Dashboard</h2>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Projects" value={projects.length} icon="📁" color="bg-indigo-100 dark:bg-indigo-900/40" />
        <StatCard label="Completed Tasks" value={completed} icon="✅" color="bg-green-100 dark:bg-green-900/40" />
        <StatCard label="Pending Tasks" value={todo + inProgress} icon="⏳" color="bg-amber-100 dark:bg-amber-900/40" />
        <StatCard label="Team Members" value={members.length} icon="👥" color="bg-pink-100 dark:bg-pink-900/40" />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl bg-white p-5 shadow-sm dark:bg-slate-800">
          <h3 className="mb-4 font-semibold">Task Progress</h3>
          {tasks.length === 0 ? (
            <p className="py-16 text-center text-sm text-slate-500">No tasks yet</p>
          ) : (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={chartData} dataKey="count" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={3}>
                  {chartData.map((entry, i) => (
                    <Cell key={entry.name} fill={COLORS[i]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="rounded-xl bg-white p-5 shadow-sm dark:bg-slate-800">
          <h3 className="mb-4 font-semibold">Project Progress (%)</h3>
          {projects.length === 0 ? (
            <p className="py-16 text-center text-sm text-slate-500">No projects yet</p>
          ) : (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={projectData}>
                <XAxis dataKey="name" tick={{ fontSize: 11 }} interval={0} tickFormatter={(n) => (n.length > 10 ? n.slice(0, 10) + "…" : n)} />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="progress" fill="#6366f1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl bg-white p-5 shadow-sm dark:bg-slate-800">
          <h3 className="mb-4 font-semibold">Upcoming Deadlines</h3>
          {upcoming.length === 0 ? (
            <p className="text-sm text-slate-500">Nothing due. Nice! 🎉</p>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-slate-700">
              {upcoming.map((t) => (
                <li key={t.id} className="flex items-center justify-between py-2 text-sm">
                  <span>{t.title}</span>
                  <div className="flex items-center gap-2">
                    <Badge text={t.priority} />
                    <span className="text-slate-500">{t.dueDate}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-xl bg-white p-5 shadow-sm dark:bg-slate-800">
          <h3 className="mb-4 font-semibold">Recent Activity</h3>
          {activity.length === 0 ? (
            <p className="text-sm text-slate-500">No activity yet. Try adding a project or task.</p>
          ) : (
            <ul className="space-y-3">
              {activity.slice(0, 6).map((a) => (
                <li key={a.id} className="flex gap-3 text-sm">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-indigo-500" />
                  <div>
                    {a.text}
                    <span className="block text-xs text-slate-400">{timeAgo(a.time)}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard

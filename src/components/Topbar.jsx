import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Avatar from './Avatar'

function timeAgo(iso) {
  const mins = Math.floor((Date.now() - new Date(iso)) / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  if (mins < 1440) return `${Math.floor(mins / 60)}h ago`
  return `${Math.floor(mins / 1440)}d ago`
}

function Topbar({ onMenuClick }) {
  const { user, logout, activity, darkMode, setDarkMode } = useApp()
  const [showNotif, setShowNotif] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-800 md:px-6">
      <button onClick={onMenuClick} className="text-2xl md:hidden" aria-label="Open menu">
        ☰
      </button>
      <h1 className="hidden text-sm text-slate-500 md:block">Welcome back, {user?.name} 👋</h1>

      <div className="flex items-center gap-3">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-700"
          aria-label="Toggle dark mode"
        >
          {darkMode ? '☀️' : '🌙'}
        </button>

        {/* notifications */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotif(!showNotif)
              setShowProfile(false)
            }}
            className="relative rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-700"
            aria-label="Notifications"
          >
            🔔
            {activity.length > 0 && <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />}
          </button>
          {showNotif && (
            <div className="fade-in absolute right-0 z-20 mt-2 w-72 rounded-xl border border-slate-200 bg-white p-3 shadow-lg dark:border-slate-700 dark:bg-slate-800">
              <p className="mb-2 text-sm font-semibold">Notifications</p>
              {activity.length === 0 ? (
                <p className="text-sm text-slate-500">No notifications yet</p>
              ) : (
                <ul className="max-h-64 space-y-2 overflow-y-auto">
                  {activity.slice(0, 6).map((a) => (
                    <li key={a.id} className="text-sm">
                      {a.text}
                      <span className="block text-xs text-slate-400">{timeAgo(a.time)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* profile menu */}
        <div className="relative">
          <button
            onClick={() => {
              setShowProfile(!showProfile)
              setShowNotif(false)
            }}
            aria-label="Profile menu"
          >
            <Avatar name={user?.name} />
          </button>
          {showProfile && (
            <div className="fade-in absolute right-0 z-20 mt-2 w-48 rounded-xl border border-slate-200 bg-white py-2 shadow-lg dark:border-slate-700 dark:bg-slate-800">
              <p className="px-4 text-sm font-semibold">{user?.name}</p>
              <p className="mb-2 truncate px-4 text-xs text-slate-500">{user?.email}</p>
              <button
                onClick={() => {
                  setShowProfile(false)
                  navigate('/settings')
                }}
                className="block w-full px-4 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-700"
              >
                Settings
              </button>
              <button onClick={handleLogout} className="block w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-slate-100 dark:hover:bg-slate-700">
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export { timeAgo }
export default Topbar

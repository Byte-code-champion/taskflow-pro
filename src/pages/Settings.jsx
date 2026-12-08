import { useState } from 'react'
import toast from 'react-hot-toast'
import { useApp } from '../context/AppContext'
import Avatar from '../components/Avatar'
import Button from '../components/Button'
import FormField, { inputClass } from '../components/FormField'

function Settings() {
  const { user, login, darkMode, setDarkMode } = useApp()
  const [name, setName] = useState(user?.name || '')
  const [error, setError] = useState('')

  function saveProfile(e) {
    e.preventDefault()
    if (!name.trim()) {
      setError('Name cannot be empty')
      return
    }
    setError('')
    login(user.email, name.trim())
    toast.success('Profile updated')
  }

  function resetData() {
    if (window.confirm('This will remove all your changes and load the demo data again. Continue?')) {
      ;['tf_projects', 'tf_tasks', 'tf_members', 'tf_activity'].forEach((k) => localStorage.removeItem(k))
      window.location.reload()
    }
  }

  return (
    <div className="max-w-2xl space-y-6">
      <h2 className="text-2xl font-bold">Settings</h2>

      <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-slate-800">
        <h3 className="mb-4 font-semibold">Profile</h3>
        <div className="mb-4 flex items-center gap-4">
          <Avatar name={name || user?.name} size="lg" />
          <div>
            <p className="font-medium">{user?.name}</p>
            <p className="text-sm text-slate-500">{user?.email}</p>
          </div>
        </div>
        <form onSubmit={saveProfile}>
          <FormField label="Display Name" error={error}>
            <input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} />
          </FormField>
          <Button type="submit">Save Changes</Button>
        </form>
      </div>

      <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-slate-800">
        <h3 className="mb-4 font-semibold">Preferences</h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Dark Mode</p>
            <p className="text-sm text-slate-500">Switch between light and dark theme</p>
          </div>
          <button
            role="switch"
            aria-checked={darkMode}
            aria-label="Dark mode"
            onClick={() => setDarkMode(!darkMode)}
            className={`relative h-6 w-11 rounded-full transition ${darkMode ? 'bg-indigo-600' : 'bg-slate-300'}`}
          >
            <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${darkMode ? 'left-5' : 'left-0.5'}`} />
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-red-200 bg-white p-6 shadow-sm dark:border-red-900 dark:bg-slate-800">
        <h3 className="mb-2 font-semibold text-red-600">Reset Data</h3>
        <p className="mb-4 text-sm text-slate-500">Clear saved projects, tasks and members and load the demo data again.</p>
        <Button variant="danger" onClick={resetData}>Reset to Demo Data</Button>
      </div>
    </div>
  )
}

export default Settings

import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useApp } from '../context/AppContext'
import FormField, { inputClass } from '../components/FormField'
import Button from '../components/Button'

const DEMO_EMAIL = 'demo@taskflow.com'
const DEMO_PASSWORD = 'demo123'

function Login() {
  const { user, login } = useApp()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  if (user) return <Navigate to="/" replace />

  function validate() {
    const errs = {}
    if (!form.email) errs.email = 'Email is required'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Enter a valid email'
    if (!form.password) errs.password = 'Password is required'
    else if (form.password.length < 6) errs.password = 'Password must be at least 6 characters'
    return errs
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    setLoading(true)
    // fake a small delay like a real API call
    setTimeout(() => {
      setLoading(false)
      if (form.email === DEMO_EMAIL && form.password === DEMO_PASSWORD) {
        login(form.email, 'Demo User')
        toast.success('Logged in successfully')
        navigate('/')
      } else {
        setErrors({ form: 'Invalid email or password' })
      }
    }, 700)
  }

  function fillDemo() {
    setForm({ email: DEMO_EMAIL, password: DEMO_PASSWORD })
    setErrors({})
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-700 p-4">
      <div className="fade-in w-full max-w-sm rounded-2xl bg-white p-8 shadow-2xl dark:bg-slate-800 dark:text-slate-100">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-xl font-bold text-white">T</div>
          <h1 className="text-2xl font-bold">Welcome to TaskFlow Pro</h1>
          <p className="text-sm text-slate-500">Sign in to manage your projects</p>
        </div>

        {errors.form && <p className="mb-4 rounded-lg bg-red-50 p-2 text-center text-sm text-red-600">{errors.form}</p>}

        <form onSubmit={handleSubmit} noValidate>
          <FormField label="Email" error={errors.email}>
            <input
              type="email"
              className={inputClass}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
            />
          </FormField>
          <FormField label="Password" error={errors.password}>
            <input
              type="password"
              className={inputClass}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="••••••"
            />
          </FormField>

          <Button type="submit" className="mt-2 w-full" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </Button>
        </form>

        <div className="mt-6 rounded-lg bg-slate-100 p-3 text-center text-xs text-slate-600 dark:bg-slate-700 dark:text-slate-300">
          Demo: {DEMO_EMAIL} / {DEMO_PASSWORD}
          <button onClick={fillDemo} className="ml-2 font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
            Use demo
          </button>
        </div>
      </div>
    </div>
  )
}

export default Login

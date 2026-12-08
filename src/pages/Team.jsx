import { useState } from 'react'
import toast from 'react-hot-toast'
import { useApp } from '../context/AppContext'
import Modal from '../components/Modal'
import Button from '../components/Button'
import Avatar from '../components/Avatar'
import EmptyState from '../components/EmptyState'
import FormField, { inputClass } from '../components/FormField'

const ROLES = ['Frontend Developer', 'Backend Developer', 'UI/UX Designer', 'Project Manager', 'QA Engineer']

function Team() {
  const { members, tasks, addMember } = useApp()
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', role: ROLES[0] })
  const [errors, setErrors] = useState({})

  const filtered = members.filter(
    (m) => m.name.toLowerCase().includes(search.toLowerCase()) || m.role.toLowerCase().includes(search.toLowerCase())
  )

  function handleSubmit(e) {
    e.preventDefault()
    const errs = {}
    if (!form.name.trim()) errs.name = 'Name is required'
    if (!form.email) errs.email = 'Email is required'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Enter a valid email'
    else if (members.some((m) => m.email === form.email)) errs.email = 'This email already exists'
    setErrors(errs)
    if (Object.keys(errs).length) return

    addMember({ ...form, name: form.name.trim() })
    toast.success('Member added')
    setForm({ name: '', email: '', role: ROLES[0] })
    setShowModal(false)
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold">Team Members</h2>
        <Button onClick={() => setShowModal(true)}>+ Add Member</Button>
      </div>

      <input
        className={`${inputClass} mb-6 sm:max-w-xs`}
        placeholder="Search by name or role..."
        aria-label="Search members"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filtered.length === 0 ? (
        <EmptyState title="No members found" text="Try another search." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((m) => {
            const assigned = tasks.filter((t) => t.assignee === m.id)
            const done = assigned.filter((t) => t.status === 'Completed').length
            return (
              <div key={m.id} className="fade-in rounded-xl bg-white p-5 text-center shadow-sm dark:bg-slate-800">
                <div className="mb-3 flex justify-center">
                  <Avatar name={m.name} size="lg" />
                </div>
                <h3 className="font-semibold">{m.name}</h3>
                <p className="text-sm text-indigo-600 dark:text-indigo-400">{m.role}</p>
                <p className="mt-1 truncate text-xs text-slate-500">{m.email}</p>
                <div className="mt-4 flex justify-around border-t border-slate-100 pt-3 text-sm dark:border-slate-700">
                  <div>
                    <p className="font-bold">{assigned.length}</p>
                    <p className="text-xs text-slate-500">Assigned</p>
                  </div>
                  <div>
                    <p className="font-bold">{done}</p>
                    <p className="text-xs text-slate-500">Completed</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {showModal && (
        <Modal title="Add Team Member" onClose={() => setShowModal(false)}>
          <form onSubmit={handleSubmit} noValidate>
            <FormField label="Full Name" error={errors.name}>
              <input className={inputClass} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoFocus />
            </FormField>
            <FormField label="Email" error={errors.email}>
              <input type="email" className={inputClass} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </FormField>
            <FormField label="Role">
              <select className={inputClass} value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                {ROLES.map((r) => <option key={r}>{r}</option>)}
              </select>
            </FormField>
            <div className="mt-4 flex justify-end gap-2">
              <Button type="button" variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
              <Button type="submit">Add Member</Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  )
}

export default Team

import { useState } from 'react'
import toast from 'react-hot-toast'
import { useApp } from '../context/AppContext'
import Modal from '../components/Modal'
import Button from '../components/Button'
import Badge from '../components/Badge'
import EmptyState from '../components/EmptyState'
import FormField, { inputClass } from '../components/FormField'

const STATUSES = ['Planning', 'In Progress', 'On Hold', 'Completed']
const PRIORITIES = ['Low', 'Medium', 'High']
const emptyForm = { name: '', status: 'Planning', priority: 'Medium', deadline: '', progress: 0 }

function ProjectForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(initial || emptyForm)
  const [errors, setErrors] = useState({})

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = {}
    if (!form.name.trim()) errs.name = 'Project name is required'
    if (!form.deadline) errs.deadline = 'Deadline is required'
    if (form.progress < 0 || form.progress > 100) errs.progress = 'Progress must be between 0 and 100'
    setErrors(errs)
    if (Object.keys(errs).length) return
    onSave({ ...form, name: form.name.trim(), progress: Number(form.progress) })
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <FormField label="Project Name" error={errors.name}>
        <input name="name" className={inputClass} value={form.name} onChange={handleChange} autoFocus />
      </FormField>
      <div className="grid grid-cols-2 gap-3">
        <FormField label="Status">
          <select name="status" className={inputClass} value={form.status} onChange={handleChange}>
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </FormField>
        <FormField label="Priority">
          <select name="priority" className={inputClass} value={form.priority} onChange={handleChange}>
            {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
          </select>
        </FormField>
      </div>
      <FormField label="Deadline" error={errors.deadline}>
        <input type="date" name="deadline" className={inputClass} value={form.deadline} onChange={handleChange} />
      </FormField>
      <FormField label={`Progress: ${form.progress}%`} error={errors.progress}>
        <input type="range" name="progress" min="0" max="100" step="5" className="w-full accent-indigo-600" value={form.progress} onChange={handleChange} />
      </FormField>
      <div className="mt-4 flex justify-end gap-2">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit">Save</Button>
      </div>
    </form>
  )
}

function Projects() {
  const { projects, addProject, updateProject, deleteProject } = useApp()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [modal, setModal] = useState(null) // null | 'add' | project object
  const [toDelete, setToDelete] = useState(null)

  const filtered = projects.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'All' || p.status === statusFilter
    return matchSearch && matchStatus
  })

  function handleSave(data) {
    if (modal === 'add') {
      addProject(data)
      toast.success('Project created')
    } else {
      updateProject(modal.id, data)
      toast.success('Project updated')
    }
    setModal(null)
  }

  function confirmDelete() {
    deleteProject(toDelete.id)
    toast.success('Project deleted')
    setToDelete(null)
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold">Projects</h2>
        <Button onClick={() => setModal('add')}>+ New Project</Button>
      </div>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <input
          className={`${inputClass} sm:max-w-xs`}
          placeholder="Search projects..."
          aria-label="Search projects"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select className={`${inputClass} sm:max-w-[180px]`} aria-label="Filter by status" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option>All</option>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title={projects.length === 0 ? 'No projects yet' : 'No matching projects'}
          text={projects.length === 0 ? 'Create your first project to get started.' : 'Try a different search or filter.'}
          action={projects.length === 0 && <Button onClick={() => setModal('add')}>+ New Project</Button>}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((p) => (
            <div key={p.id} className="fade-in rounded-xl bg-white p-5 shadow-sm transition hover:shadow-md dark:bg-slate-800">
              <div className="mb-3 flex items-start justify-between gap-2">
                <h3 className="font-semibold">{p.name}</h3>
                <Badge text={p.status} />
              </div>
              <div className="mb-4 flex items-center gap-2 text-sm text-slate-500">
                <Badge text={p.priority} />
                <span>Due {p.deadline}</span>
              </div>
              <div className="mb-1 flex justify-between text-xs text-slate-500">
                <span>Progress</span>
                <span>{p.progress}%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-700">
                <div className="h-2 rounded-full bg-indigo-600 transition-all" style={{ width: `${p.progress}%` }} />
              </div>
              <div className="mt-4 flex gap-2">
                <Button variant="secondary" className="flex-1" onClick={() => setModal(p)}>Edit</Button>
                <Button variant="danger" className="flex-1" onClick={() => setToDelete(p)}>Delete</Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {modal && (
        <Modal title={modal === 'add' ? 'New Project' : 'Edit Project'} onClose={() => setModal(null)}>
          <ProjectForm initial={modal === 'add' ? null : modal} onSave={handleSave} onCancel={() => setModal(null)} />
        </Modal>
      )}

      {toDelete && (
        <Modal title="Delete Project" onClose={() => setToDelete(null)}>
          <p className="text-sm">Are you sure you want to delete <b>{toDelete.name}</b>? This cannot be undone.</p>
          <div className="mt-6 flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setToDelete(null)}>Cancel</Button>
            <Button variant="danger" onClick={confirmDelete}>Delete</Button>
          </div>
        </Modal>
      )}
    </div>
  )
}

export default Projects

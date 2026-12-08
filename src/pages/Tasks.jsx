import { useState } from 'react'
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd'
import toast from 'react-hot-toast'
import { useApp } from '../context/AppContext'
import Modal from '../components/Modal'
import Button from '../components/Button'
import Badge from '../components/Badge'
import Avatar from '../components/Avatar'
import FormField, { inputClass } from '../components/FormField'

const COLUMNS = ['To Do', 'In Progress', 'Completed']
const PRIORITIES = ['Low', 'Medium', 'High']

function TaskForm({ initial, members, onSave, onCancel }) {
  const [form, setForm] = useState(
    initial || { title: '', priority: 'Medium', assignee: members[0]?.id || '', dueDate: '', status: 'To Do' }
  )
  const [errors, setErrors] = useState({})

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = {}
    if (!form.title.trim()) errs.title = 'Title is required'
    if (!form.assignee) errs.assignee = 'Please choose an assignee'
    if (!form.dueDate) errs.dueDate = 'Due date is required'
    setErrors(errs)
    if (Object.keys(errs).length) return
    onSave({ ...form, title: form.title.trim() })
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <FormField label="Title" error={errors.title}>
        <input name="title" className={inputClass} value={form.title} onChange={handleChange} autoFocus />
      </FormField>
      <div className="grid grid-cols-2 gap-3">
        <FormField label="Priority">
          <select name="priority" className={inputClass} value={form.priority} onChange={handleChange}>
            {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
          </select>
        </FormField>
        <FormField label="Status">
          <select name="status" className={inputClass} value={form.status} onChange={handleChange}>
            {COLUMNS.map((c) => <option key={c}>{c}</option>)}
          </select>
        </FormField>
      </div>
      <FormField label="Assignee" error={errors.assignee}>
        <select name="assignee" className={inputClass} value={form.assignee} onChange={handleChange}>
          <option value="">Select member</option>
          {members.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
        </select>
      </FormField>
      <FormField label="Due Date" error={errors.dueDate}>
        <input type="date" name="dueDate" className={inputClass} value={form.dueDate} onChange={handleChange} />
      </FormField>
      <div className="mt-4 flex justify-end gap-2">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit">Save</Button>
      </div>
    </form>
  )
}

function Tasks() {
  const { tasks, members, addTask, updateTask, moveTask, deleteTask } = useApp()
  const [modal, setModal] = useState(null) // null | 'add' | task object

  function getMember(id) {
    return members.find((m) => m.id === id)
  }

  function handleSave(data) {
    if (modal === 'add') {
      addTask(data)
      toast.success('Task added')
    } else {
      updateTask(modal.id, data)
      toast.success('Task updated')
    }
    setModal(null)
  }

  function handleDelete(task) {
    if (window.confirm(`Delete "${task.title}"?`)) {
      deleteTask(task.id)
      toast.success('Task deleted')
    }
  }

  function onDragEnd(result) {
    const { destination, draggableId, source } = result
    if (!destination || destination.droppableId === source.droppableId) return
    moveTask(draggableId, destination.droppableId)
    toast.success(`Moved to ${destination.droppableId}`)
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold">Task Board</h2>
          <p className="text-sm text-slate-500">Drag cards between columns or use the status dropdown</p>
        </div>
        <Button onClick={() => setModal('add')}>+ New Task</Button>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="grid gap-4 md:grid-cols-3">
          {COLUMNS.map((col) => {
            const colTasks = tasks.filter((t) => t.status === col)
            return (
              <Droppable droppableId={col} key={col}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={`min-h-[200px] rounded-xl p-3 transition ${
                      snapshot.isDraggingOver ? 'bg-indigo-50 dark:bg-indigo-900/20' : 'bg-slate-100 dark:bg-slate-800/60'
                    }`}
                  >
                    <div className="mb-3 flex items-center justify-between px-1">
                      <h3 className="font-semibold">{col}</h3>
                      <span className="rounded-full bg-white px-2 text-xs font-medium dark:bg-slate-700">{colTasks.length}</span>
                    </div>

                    {colTasks.length === 0 && (
                      <p className="py-6 text-center text-xs text-slate-400">No tasks here</p>
                    )}

                    {colTasks.map((task, index) => {
                      const member = getMember(task.assignee)
                      return (
                        <Draggable draggableId={task.id} index={index} key={task.id}>
                          {(provided) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className="mb-3 rounded-lg bg-white p-3 shadow-sm dark:bg-slate-800"
                            >
                              <div className="mb-2 flex items-start justify-between gap-2">
                                <p className="text-sm font-medium">{task.title}</p>
                                <Badge text={task.priority} />
                              </div>
                              <div className="mb-3 flex items-center gap-2 text-xs text-slate-500">
                                {member && <Avatar name={member.name} size="sm" />}
                                <span>{member ? member.name : 'Unassigned'}</span>
                                <span className="ml-auto">📅 {task.dueDate}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <select
                                  aria-label="Change status"
                                  className="flex-1 rounded border border-slate-300 bg-transparent px-1 py-1 text-xs dark:border-slate-600"
                                  value={task.status}
                                  onChange={(e) => {
                                    moveTask(task.id, e.target.value)
                                    toast.success(`Moved to ${e.target.value}`)
                                  }}
                                >
                                  {COLUMNS.map((c) => <option key={c}>{c}</option>)}
                                </select>
                                <button onClick={() => setModal(task)} className="text-xs text-indigo-600 hover:underline dark:text-indigo-400">Edit</button>
                                <button onClick={() => handleDelete(task)} className="text-xs text-red-600 hover:underline">Delete</button>
                              </div>
                            </div>
                          )}
                        </Draggable>
                      )
                    })}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            )
          })}
        </div>
      </DragDropContext>

      {modal && (
        <Modal title={modal === 'add' ? 'New Task' : 'Edit Task'} onClose={() => setModal(null)}>
          <TaskForm initial={modal === 'add' ? null : modal} members={members} onSave={handleSave} onCancel={() => setModal(null)} />
        </Modal>
      )}
    </div>
  )
}

export default Tasks

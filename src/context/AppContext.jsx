import { createContext, useContext, useEffect, useState } from 'react'
import { seedMembers, seedProjects, seedTasks } from '../data/seed'

const AppContext = createContext()

// small helper so every piece of state is saved to localStorage
function useStoredState(key, defaultValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved ? JSON.parse(saved) : defaultValue
    } catch {
      return defaultValue
    }
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}

const makeId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6)

export function AppProvider({ children }) {
  const [user, setUser] = useStoredState('tf_user', null)
  const [projects, setProjects] = useStoredState('tf_projects', seedProjects)
  const [tasks, setTasks] = useStoredState('tf_tasks', seedTasks)
  const [members, setMembers] = useStoredState('tf_members', seedMembers)
  const [activity, setActivity] = useStoredState('tf_activity', [])
  const [darkMode, setDarkMode] = useStoredState('tf_dark', false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  function logActivity(text) {
    const item = { id: makeId(), text, time: new Date().toISOString() }
    setActivity((prev) => [item, ...prev].slice(0, 15))
  }

  // auth (mock)
  function login(email, name) {
    setUser({ email, name })
  }
  function logout() {
    setUser(null)
  }

  // projects
  function addProject(data) {
    setProjects((prev) => [...prev, { ...data, id: makeId() }])
    logActivity(`Project "${data.name}" was created`)
  }
  function updateProject(id, data) {
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, ...data } : p)))
    logActivity(`Project "${data.name}" was updated`)
  }
  function deleteProject(id) {
    const project = projects.find((p) => p.id === id)
    setProjects((prev) => prev.filter((p) => p.id !== id))
    logActivity(`Project "${project?.name}" was deleted`)
  }

  // tasks
  function addTask(data) {
    setTasks((prev) => [...prev, { ...data, id: makeId() }])
    logActivity(`Task "${data.title}" was added`)
  }
  function updateTask(id, data) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...data } : t)))
    logActivity(`Task "${data.title}" was updated`)
  }
  function moveTask(id, status) {
    const task = tasks.find((t) => t.id === id)
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)))
    logActivity(`Task "${task?.title}" moved to ${status}`)
  }
  function deleteTask(id) {
    const task = tasks.find((t) => t.id === id)
    setTasks((prev) => prev.filter((t) => t.id !== id))
    logActivity(`Task "${task?.title}" was deleted`)
  }

  // team
  function addMember(data) {
    setMembers((prev) => [...prev, { ...data, id: makeId() }])
    logActivity(`${data.name} joined the team`)
  }

  const value = {
    user, login, logout,
    projects, addProject, updateProject, deleteProject,
    tasks, addTask, updateTask, moveTask, deleteTask,
    members, addMember,
    activity,
    darkMode, setDarkMode,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  return useContext(AppContext)
}

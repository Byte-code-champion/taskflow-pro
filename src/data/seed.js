// Starting data shown the first time the app opens.
// After that everything is read from localStorage.

export const seedMembers = [
  { id: 'm1', name: 'Aarav Sharma', role: 'Frontend Developer', email: 'aarav@taskflow.com' },
  { id: 'm2', name: 'Priya Verma', role: 'UI/UX Designer', email: 'priya@taskflow.com' },
  { id: 'm3', name: 'Rohan Gupta', role: 'Backend Developer', email: 'rohan@taskflow.com' },
  { id: 'm4', name: 'Sneha Patel', role: 'Project Manager', email: 'sneha@taskflow.com' },
]

export const seedProjects = [
  { id: 'p1', name: 'Website Redesign', status: 'In Progress', priority: 'High', deadline: '2026-12-20', progress: 60 },
  { id: 'p2', name: 'Mobile App MVP', status: 'Planning', priority: 'Medium', deadline: '2027-01-15', progress: 15 },
  { id: 'p3', name: 'Marketing Dashboard', status: 'Completed', priority: 'Low', deadline: '2026-11-30', progress: 100 },
  { id: 'p4', name: 'Payment Integration', status: 'On Hold', priority: 'High', deadline: '2027-01-05', progress: 35 },
]

export const seedTasks = [
  { id: 't1', title: 'Design new landing page', priority: 'High', assignee: 'm2', dueDate: '2026-12-12', status: 'In Progress' },
  { id: 't2', title: 'Setup authentication API', priority: 'High', assignee: 'm3', dueDate: '2026-12-14', status: 'To Do' },
  { id: 't3', title: 'Write sprint report', priority: 'Low', assignee: 'm4', dueDate: '2026-12-10', status: 'Completed' },
  { id: 't4', title: 'Build navbar component', priority: 'Medium', assignee: 'm1', dueDate: '2026-12-11', status: 'Completed' },
  { id: 't5', title: 'Fix responsive issues', priority: 'Medium', assignee: 'm1', dueDate: '2026-12-16', status: 'To Do' },
  { id: 't6', title: 'Client feedback meeting', priority: 'Low', assignee: 'm4', dueDate: '2026-12-18', status: 'In Progress' },
]

const styles = {
  High: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
  Medium: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
  Low: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300',
  Planning: 'bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300',
  'In Progress': 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300',
  Completed: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300',
  'On Hold': 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300',
}

function Badge({ text }) {
  return <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${styles[text] || styles['On Hold']}`}>{text}</span>
}

export default Badge

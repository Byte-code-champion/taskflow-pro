const colors = ['bg-indigo-500', 'bg-pink-500', 'bg-emerald-500', 'bg-amber-500', 'bg-sky-500', 'bg-violet-500']

function Avatar({ name = '?', size = 'md' }) {
  const initials = name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  // pick a colour based on the name so it stays the same
  const color = colors[name.length % colors.length]
  const sizes = { sm: 'w-7 h-7 text-xs', md: 'w-9 h-9 text-sm', lg: 'w-14 h-14 text-lg' }

  return (
    <div className={`${color} ${sizes[size]} rounded-full text-white font-semibold flex items-center justify-center shrink-0`}>
      {initials}
    </div>
  )
}

export default Avatar

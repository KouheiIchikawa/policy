type Item = {
  id: string
  label: string
}

type Props = {
  title: string
  items: Item[]
  activeId: string
  onSelect: (id: string) => void
}

export function Toc({ title, items, activeId, onSelect }: Props) {
  return (
    <nav
      aria-label={title}
      className="glass-panel rounded-[1.9rem] border-white/[0.2]  p-4 lg:max-h-[calc(100vh-8rem)] lg:overflow-auto"
    >
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-teal-950">
        {title}
      </p>

      <ul className="space-y-2">
        {items.map((item) => {
          const active = activeId === item.id
          return (
            <li key={item.id}>
              <button
                type="button"
                aria-current={active ? "location" : undefined}
                onClick={() => onSelect(item.id)}
                className={`group flex w-full items-center justify-between rounded-2xl px-3 py-3 text-left text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/80 ${
                  active
                    ? ' text-teal-950 '
                    : 'bg-white/[0.08] text-teal-950 hover:bg-white/[0.14] hover:text-teal-950'
                }`}
              >
                <span className="toc-label-clamp">{item.label}</span>
                <span
                  className={`ml-3 h-2.5 w-2.5 rounded-full transition ${
                    active ? 'bg-teal-600' : 'bg-slate-400/[0.4] group-hover:bg-cyan-200/[0.7]'
                  }`}
                />
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

import { stats } from '../data/content'

export function StatsStrip() {
  return (
    <section className="border-y border-border bg-surface/50">
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-border md:grid-cols-5">
        {stats.map((stat) => (
          <div key={stat.label} className="px-6 py-10 text-center">
            <p className="mb-2 text-2xl font-bold text-white md:text-3xl">
              {stat.value}
            </p>
            <p className="text-xs leading-relaxed text-muted md:text-sm">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

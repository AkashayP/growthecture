import { motion } from 'framer-motion'
import {
  BarChart3,
  Building2,
  Diamond,
  Hexagon,
  Target,
  TrendingUp,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { services } from '../data/content'
import { SectionHeader } from '../components/SectionHeader'

const iconMap: Record<string, LucideIcon> = {
  diamond: Diamond,
  target: Target,
  hexagon: Hexagon,
  building: Building2,
  trending: TrendingUp,
  chart: BarChart3,
}

export function Services() {
  return (
    <section id="services" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          tag="WHAT WE DO"
          title="Performance Solutions Built For Scale"
          highlight="Scale"
          description="We combine media buying expertise, conversion optimization, and analytics to build growth systems that compound over time."
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] ?? Diamond
            return (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="group rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent/30"
              >
                <div className="mb-6 flex items-start justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface-elevated text-accent">
                    <Icon size={18} />
                  </div>
                  <span className="text-sm font-medium text-border">
                    {service.number}
                  </span>
                </div>
                <h3 className="mb-3 text-lg font-semibold text-white">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

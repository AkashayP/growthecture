import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { performanceGains, whyUsItems } from '../data/content'
import { SectionHeader } from '../components/SectionHeader'

export function WhyUs() {
  return (
    <section id="why-us" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          tag="WHY GROWTHECTURE"
          title="Why Ambitious Brands Choose Us"
          highlight="Us"
        />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-8">
            {whyUsItems.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="flex gap-4"
              >
                <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                  <ChevronRight size={14} />
                </div>
                <div>
                  <h3 className="mb-2 font-semibold text-white">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-border bg-surface p-8"
          >
            <p className="mb-8 text-xs font-semibold tracking-widest text-muted uppercase">
              Typical Client Performance Gains
            </p>
            <div className="space-y-6">
              {performanceGains.map((gain) => (
                <div key={gain.label}>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm text-white">{gain.label}</span>
                    <span className="text-sm font-semibold text-success-bright">
                      {gain.value}
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-surface-elevated">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${gain.width}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className="h-full rounded-full bg-accent"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import { caseStudies } from '../data/content'
import { SectionHeader } from '../components/SectionHeader'

export function CaseStudies() {
  return (
    <section id="case-studies" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          tag="PROOF OF WORK"
          title="Results That Speak for Themselves"
          highlight="Speak"
          description="Real campaigns. Real numbers. These aren't projections — they're what our clients saw after 90 days of working with Growthecture."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {caseStudies.map((study, index) => (
            <motion.article
              key={study.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col rounded-2xl border border-border bg-surface p-8"
            >
              <span className="mb-4 inline-block w-fit rounded border border-accent/40 px-3 py-1 text-[10px] font-semibold tracking-widest text-accent">
                {study.tag}
              </span>
              <h3 className="mb-3 text-2xl font-bold text-white">
                {study.title}
              </h3>
              <p className="mb-8 text-sm leading-relaxed text-muted">
                {study.description}
              </p>

              <div className="mb-8 grid grid-cols-2 gap-4">
                {study.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-border bg-surface-elevated p-4"
                  >
                    <p className="text-2xl font-bold text-success-bright">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-xs text-muted">{metric.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-auto rounded-xl border border-border bg-background/50 p-4">
                <p className="text-sm leading-relaxed text-muted">
                  <span className="font-semibold text-white">Strategy: </span>
                  {study.strategy}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

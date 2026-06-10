import { motion } from 'framer-motion'
import { processSteps } from '../data/content'
import { SectionHeader } from '../components/SectionHeader'

export function HowWeWork() {
  return (
    <section id="process" className="border-t border-border py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          tag="HOW WE WORK"
          title="From Brief to Revenue Growth"
          highlight="Revenue"
          description="A systematic approach to growth — every engagement follows the same proven path from intelligence to scale."
        />

        <div className="relative">
          <div className="absolute top-6 right-0 left-0 hidden h-px bg-border lg:block" />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-6">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="relative"
              >
                <div className="relative z-10 mb-4 flex h-12 w-12 items-center justify-center rounded-lg border border-border bg-surface-elevated text-sm font-bold text-accent">
                  {step.number}
                </div>
                <h3 className="mb-2 text-sm font-semibold text-white">
                  {step.title}
                </h3>
                <p className="text-xs leading-relaxed text-muted">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

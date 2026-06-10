import { motion } from 'framer-motion'
import { Button } from '../components/Button'

export function CTA() {
  return (
    <section id="contact" className="py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="mb-4 inline-block text-xs font-semibold tracking-[0.2em] text-accent uppercase">
            GET STARTED
          </span>
          <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl lg:text-5xl">
            Ready to Scale Your Business?
          </h2>
          <p className="mb-8 text-base leading-relaxed text-muted">
            Let&apos;s build a revenue engine tailored to your market, your goals,
            and your growth stage. No generic proposals.
          </p>
          <div className="mb-6 flex flex-wrap justify-center gap-4">
            <Button href="#contact" showArrow>
              Book Growth Strategy Call
            </Button>
            <Button href="#case-studies" variant="secondary">
              View Case Studies
            </Button>
          </div>
          <p className="text-xs text-muted">
            // 30-min call · No obligation · Revenue-focused audit included
          </p>
        </motion.div>
      </div>
    </section>
  )
}

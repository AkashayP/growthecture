import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { testimonials } from '../data/content'
import { SectionHeader } from '../components/SectionHeader'

export function Testimonials() {
  return (
    <section className="border-t border-border py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          tag="CLIENT VOICES"
          title="Trusted by Ambitious Brands"
          highlight="Ambitious"
          align="center"
        />

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex flex-col rounded-2xl border border-border bg-surface p-6"
            >
              <div className="mb-4 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className="fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <p className="mb-6 flex-1 text-sm leading-relaxed text-muted italic">
                &ldquo;{item.quote}&rdquo;
              </p>
              <div className="mb-4 flex items-center gap-3">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white"
                  style={{ backgroundColor: item.color }}
                >
                  {item.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{item.name}</p>
                  <p className="text-xs text-muted">{item.role}</p>
                </div>
              </div>
              <p className="text-sm font-semibold text-success-bright">
                {item.highlight}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

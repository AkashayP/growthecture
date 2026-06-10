import { motion } from 'framer-motion'
import { clientGroups } from '../data/content'
import { SectionHeader } from '../components/SectionHeader'

function ClientGrid({
  clients,
  startIndex,
}: {
  clients: { name: string; icon: string }[]
  startIndex: number
}) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-5 md:gap-x-6">
      {clients.map((client, index) => (
        <motion.div
          key={client.name}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, delay: (startIndex + index) * 0.03 }}
          className="flex flex-col items-center gap-3"
        >
          <span className="text-3xl leading-none" role="img" aria-label={client.name}>
            {client.icon}
          </span>
          <span className="text-center text-sm font-medium text-white">
            {client.name}
          </span>
        </motion.div>
      ))}
    </div>
  )
}

export function Clients() {
  const firstGroupCount = clientGroups[0].clients.length

  return (
    <section id="clients" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          tag="OUR CLIENTS"
          title="Trusted Across High-Growth Industries"
          highlight="Industries"
        />

        <div className="rounded-2xl border border-border bg-surface px-6 py-10 md:px-10 md:py-12">
          <ClientGrid clients={clientGroups[0].clients} startIndex={0} />

          <div className="my-10 border-t border-border" />

          <ClientGrid
            clients={clientGroups[1].clients}
            startIndex={firstGroupCount}
          />
        </div>
      </div>
    </section>
  )
}

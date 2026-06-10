import { motion } from 'framer-motion'
import { TrendingUp } from 'lucide-react'
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from 'recharts'
import { revenueChartData } from '../data/content'
import { Button } from '../components/Button'

const dashboardCards = [
  {
    label: 'LIVE CAMPAIGN ROAS',
    value: '5.4x',
    sub: '▲ 38% vs last month',
    subColor: 'text-success-bright',
    large: true,
  },
  {
    label: 'REVENUE MOM',
    value: '+₹4.2Cr',
    valueColor: 'text-success-bright',
  },
  {
    label: 'COST PER LEAD',
    value: '↓ 41%',
    valueColor: 'text-accent',
  },
  {
    label: 'CONV. RATE',
    value: '6.8%',
    valueColor: 'text-blue-metric',
  },
  {
    label: 'LEADS / DAY',
    value: '1,240',
    valueColor: 'text-purple-metric',
  },
]

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-24">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,77,0,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,77,0,0.03) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />
      <div className="pointer-events-none absolute top-0 right-0 h-[500px] w-[500px] rounded-full bg-accent/5 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-6 inline-block rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-accent">
            PERFORMANCE MARKETING AGENCY
          </span>
          <h1 className="mb-6 text-4xl leading-tight font-extrabold tracking-tight text-white md:text-5xl lg:text-6xl">
            We Don&apos;t Run Ads. We Build{' '}
            <span className="text-accent">Revenue</span> Engines.
          </h1>
          <p className="mb-8 max-w-lg text-lg leading-relaxed text-muted">
            Data-driven performance marketing for e-commerce brands and real
            estate developers who want measurable growth — not vanity metrics.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button href="#contact" showArrow>
              Book Growth Consultation
            </Button>
            <Button href="#case-studies" variant="secondary">
              View Case Studies
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-3"
        >
          <div className="rounded-xl border border-border bg-surface p-5">
            <p className="mb-1 text-[10px] font-semibold tracking-widest text-muted uppercase">
              {dashboardCards[0].label}
            </p>
            <p className="text-4xl font-bold text-success-bright">
              {dashboardCards[0].value}
            </p>
            <p className={`mt-1 text-sm ${dashboardCards[0].subColor}`}>
              {dashboardCards[0].sub}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {dashboardCards.slice(1, 3).map((card) => (
              <div
                key={card.label}
                className="rounded-xl border border-border bg-surface p-4"
              >
                <p className="mb-2 text-[10px] font-semibold tracking-widest text-muted uppercase">
                  {card.label}
                </p>
                <p className={`text-2xl font-bold ${card.valueColor}`}>
                  {card.value}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            {dashboardCards.slice(3).map((card) => (
              <div
                key={card.label}
                className="rounded-xl border border-border bg-surface p-4"
              >
                <p className="mb-2 text-[10px] font-semibold tracking-widest text-muted uppercase">
                  {card.label}
                </p>
                <p className={`text-2xl font-bold ${card.valueColor}`}>
                  {card.value}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-border bg-surface p-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-[10px] font-semibold tracking-widest text-muted uppercase">
                Revenue Growth — Last 12 Months
              </p>
              <TrendingUp size={14} className="text-accent" />
            </div>
            <div className="h-28">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueChartData}>
                  <defs>
                    <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#ff4d00" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="#ff4d00" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" hide />
                  <YAxis hide />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="#ff4d00"
                    strokeWidth={2}
                    fill="url(#revenueGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

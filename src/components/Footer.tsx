import {
  footerCompany,
  footerIndustries,
  footerServices,
} from '../data/content'
import { Logo } from './Logo'

function FooterColumn({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h4 className="mb-4 text-xs font-bold tracking-widest text-white uppercase">
        {title}
      </h4>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link}>
            <a
              href="#"
              className="text-sm text-muted transition-colors hover:text-white"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

const socialLinks = [
  { label: 'LinkedIn', abbr: 'in' },
  { label: 'Instagram', abbr: 'ig' },
  { label: 'X', abbr: 'X' },
  { label: 'YouTube', abbr: 'yt' },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo className="mb-6" />
            <p className="mb-6 text-sm leading-relaxed text-muted">
              Performance marketing agency helping e-commerce brands and real
              estate developers acquire customers, scale revenue, and maximize
              ROAS through data-driven campaigns.
            </p>
            <div className="flex gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href="#"
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-xs font-medium text-muted transition-colors hover:border-muted hover:text-white"
                >
                  {social.abbr}
                </a>
              ))}
            </div>
          </div>

          <FooterColumn title="Services" links={footerServices} />
          <FooterColumn title="Industries" links={footerIndustries} />
          <FooterColumn title="Company" links={footerCompany} />
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-xs text-muted">
            &copy; 2025 Growthecture. All rights reserved.
          </p>
          <p className="text-xs tracking-widest text-muted uppercase">
            Performance &bull; Analytics &bull; Scale
          </p>
        </div>
      </div>
    </footer>
  )
}

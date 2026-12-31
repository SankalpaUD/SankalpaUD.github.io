import { ArrowUp } from 'lucide-react'
import { navLinks, personalInfo } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#05070C]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 sm:flex-row sm:px-8">
        <div className="text-center sm:text-left">
          <p className="text-sm font-medium text-slate-300">
            © 2026 {personalInfo.name}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Built with React, Vite &amp; Tailwind CSS
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-400">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="transition-colors hover:text-cyan-300"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#top"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-400 transition-all hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-300"
          aria-label="Scroll back to top"
          title="Back to top"
        >
          <ArrowUp className="h-4 w-4" />
        </a>
      </div>
    </footer>
  )
}

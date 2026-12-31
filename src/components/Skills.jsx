import { Brain, Code2, Database, Globe, Terminal, Wrench } from 'lucide-react'
import { skillCategories } from '../data/portfolio'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const iconMap = {
  code: Code2,
  globe: Globe,
  database: Database,
  brain: Brain,
  wrench: Wrench,
  terminal: Terminal,
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="04"
            eyebrow="Technical Skills"
            title="Tools, Languages & Technologies"
            description="A versatile stack spanning web and mobile development, enterprise databases, microservices, and applied AI."
          />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, idx) => {
            const Icon = iconMap[category.icon] || Code2
            const isEven = idx % 2 === 0

            return (
              <Reveal key={category.title} delay={(idx % 3) * 60} className="h-full">
                <div className="surface-card group flex h-full flex-col rounded-2xl p-6">
                  <div className="mb-5 flex items-center gap-3.5">
                    <span
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-transform group-hover:scale-105 ${
                        isEven
                          ? 'border-cyan-400/25 bg-cyan-400/10 text-cyan-300'
                          : 'border-indigo-400/25 bg-indigo-400/10 text-indigo-300'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-base font-semibold text-slate-100">
                      {category.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-400/35 hover:bg-cyan-400/[0.08] hover:text-cyan-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

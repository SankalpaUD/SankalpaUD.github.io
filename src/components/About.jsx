import { Award, Briefcase, GraduationCap, Layers } from 'lucide-react'
import { highlights, personalInfo, softSkills } from '../data/portfolio'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const iconMap = {
  graduation: GraduationCap,
  layers: Layers,
  briefcase: Briefcase,
  award: Award,
}

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="01"
            eyebrow="About"
            title="Engineering systems across the full stack"
            description="Combining computer science fundamentals, enterprise software delivery, and applied AI research."
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-7">
            <p className="text-base leading-relaxed text-slate-300 sm:text-[1.05rem]">
              {personalInfo.summary}
            </p>

            <div className="mt-8">
              <h3 className="mb-3.5 font-mono text-xs font-medium tracking-widest text-slate-400 uppercase">
                Core Strengths
              </h3>
              <div className="flex flex-wrap gap-2">
                {softSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-sm text-slate-300 transition-colors hover:border-cyan-400/35 hover:text-cyan-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={100} className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            {highlights.map((item) => {
              const Icon = iconMap[item.icon] || Layers
              return (
                <div
                  key={item.value}
                  className="surface-card group rounded-2xl p-5"
                >
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 transition-transform group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="font-display text-xl font-bold tracking-tight text-slate-100">
                    {item.value}
                  </div>
                  <div className="mt-1 text-sm leading-snug text-slate-400">
                    {item.label}
                  </div>
                </div>
              )
            })}
          </Reveal>
        </div>
      </div>
    </section>
  )
}

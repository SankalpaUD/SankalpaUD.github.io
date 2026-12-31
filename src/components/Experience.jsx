import { Building2, Calendar, CheckCircle2, MapPin } from 'lucide-react'
import { experience } from '../data/portfolio'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Experience() {
  return (
    <section id="experience" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow="Experience"
            title="Professional Journey"
            description="Hands-on enterprise IT experience supporting mission-critical aviation business systems."
          />
        </Reveal>

        <div className="relative space-y-8 pl-6 sm:pl-10">
          {/* Vertical timeline line */}
          <div
            className="absolute top-3 bottom-3 left-2 w-px bg-gradient-to-b from-cyan-400/60 via-white/10 to-transparent sm:left-3"
            aria-hidden="true"
          />

          {experience.map((job, idx) => (
            <Reveal key={`${job.company}-${job.period}`} delay={idx * 80} className="relative">
              {/* Timeline dot */}
              <span
                className="absolute top-7 -left-[1.35rem] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-cyan-400 bg-[#07090F] shadow-[0_0_12px_rgba(34,211,238,0.65)] sm:-left-[2.1rem]"
                aria-hidden="true"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
              </span>

              <article className="surface-card rounded-2xl p-6 sm:p-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-slate-100 sm:text-2xl">
                      {job.role}
                    </h3>
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-slate-400">
                      <span className="inline-flex items-center gap-1.5 font-medium text-cyan-300">
                        <Building2 className="h-4 w-4" />
                        {job.company}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-slate-500" />
                        {job.location}
                      </span>
                    </div>
                  </div>

                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3.5 py-1 font-mono text-xs font-medium text-cyan-300">
                    <Calendar className="h-3.5 w-3.5" />
                    {job.period}
                  </span>
                </div>

                <ul className="mt-6 space-y-3">
                  {job.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-sm leading-relaxed text-slate-300 sm:text-[0.95rem]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400/80" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.06] pt-5">
                  {job.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

import { ArrowUpRight, Award, GraduationCap, Mail, Phone, UserCheck } from 'lucide-react'
import { certifications, education, references } from '../data/portfolio'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="05"
            eyebrow="Education & Credentials"
            title="Academic Background & Certifications"
            description="Strong computer science foundation complemented by industry-recognized certifications and academic references."
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Education Column */}
          <Reveal className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-2 font-mono text-xs font-medium tracking-widest text-slate-400 uppercase">
              <GraduationCap className="h-4 w-4 text-cyan-400" />
              <span>Education</span>
            </div>

            <div className="space-y-4">
              {education.map((edu) => (
                <article
                  key={`${edu.degree}-${edu.period}`}
                  className="surface-card rounded-2xl p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-base font-bold text-slate-100 sm:text-lg">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-cyan-300/90">
                        {edu.institution}
                      </p>
                    </div>
                    <span className="rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 font-mono text-xs font-medium text-cyan-300">
                      {edu.badge}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {edu.detail}
                  </p>

                  <p className="mt-3 font-mono text-xs text-slate-500">
                    {edu.period}
                  </p>
                </article>
              ))}
            </div>
          </Reveal>

          {/* Certifications Column */}
          <Reveal delay={100} className="lg:col-span-5">
            <div className="mb-4 flex items-center gap-2 font-mono text-xs font-medium tracking-widest text-slate-400 uppercase">
              <Award className="h-4 w-4 text-indigo-400" />
              <span>Certifications</span>
            </div>

            <div className="space-y-3.5">
              {certifications.map((cert) => (
                <a
                  key={cert.name}
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-card group flex items-start justify-between gap-4 rounded-2xl p-5 hover:-translate-y-0.5"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-400/10 text-indigo-300 transition-colors group-hover:border-cyan-400/35 group-hover:bg-cyan-400/10 group-hover:text-cyan-300">
                      <Award className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold leading-snug text-slate-100 transition-colors group-hover:text-cyan-200 sm:text-[0.95rem]">
                        {cert.name}
                      </h3>
                      <p className="mt-1 text-xs text-slate-400">{cert.issuer}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-500 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300" />
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Academic References */}
        <Reveal delay={140} className="mt-10">
          <div className="mb-4 flex items-center gap-2 font-mono text-xs font-medium tracking-widest text-slate-400 uppercase">
            <UserCheck className="h-4 w-4 text-cyan-400" />
            <span>Academic References</span>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {references.map((ref) => (
              <div
                key={ref.email}
                className="surface-card flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:p-6"
              >
                <div>
                  <h3 className="text-base font-semibold text-slate-100">
                    {ref.name}
                  </h3>
                  <p className="mt-0.5 text-sm text-cyan-300/90">{ref.title}</p>
                  <p className="mt-1 text-xs text-slate-400">{ref.department}</p>
                </div>

                <div className="flex flex-col gap-1.5 text-xs text-slate-300 sm:items-end">
                  <a
                    href={`mailto:${ref.email}`}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-cyan-300"
                  >
                    <Mail className="h-3.5 w-3.5 text-slate-500" />
                    <span>{ref.email}</span>
                  </a>
                  <a
                    href={`tel:${ref.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-cyan-300"
                  >
                    <Phone className="h-3.5 w-3.5 text-slate-500" />
                    <span>{ref.phone}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

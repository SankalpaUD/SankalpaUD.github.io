import { useState } from 'react'
import { ArrowUpRight, Building2, GitBranch, Lock } from 'lucide-react'
import { projectCategories, projects } from '../data/portfolio'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { GithubIcon } from './SocialIcons'

const categoryStyles = {
  'Full-Stack': 'border-cyan-400/25 bg-cyan-400/10 text-cyan-300',
  'AI & Research': 'border-indigo-400/25 bg-indigo-400/10 text-indigo-300',
  Enterprise: 'border-amber-400/25 bg-amber-400/10 text-amber-300',
}

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === selectedCategory)

  const getCount = (category) =>
    category === 'All'
      ? projects.length
      : projects.filter((p) => p.category === category).length

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              index="03"
              eyebrow="Projects"
              title="Selected Engineering Work"
              description="Full-stack web platforms, microservices architectures, neuro-symbolic AI research, and enterprise reporting solutions."
            />

            <div
              className="mb-12 flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter projects by category"
            >
              {projectCategories.map((category) => {
                const isActive = selectedCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition-all ${
                      isActive
                        ? 'border-cyan-400/50 bg-cyan-400/15 text-cyan-200 shadow-sm shadow-cyan-500/10'
                        : 'border-white/[0.08] bg-white/[0.02] text-slate-400 hover:border-white/20 hover:text-slate-200'
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] ${
                        isActive
                          ? 'bg-cyan-400/20 text-cyan-200'
                          : 'bg-white/[0.05] text-slate-500'
                      }`}
                    >
                      {getCount(category)}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project, idx) => {
            const SourceIcon =
              project.sourceLabel === 'Bitbucket' ? GitBranch : GithubIcon
            const badgeStyle =
              categoryStyles[project.category] ||
              'border-white/10 bg-white/5 text-slate-300'

            return (
              <Reveal key={project.title} delay={(idx % 2) * 80} className="h-full">
                <article className="surface-card group relative flex h-full flex-col overflow-hidden rounded-2xl p-6 hover:-translate-y-1">
                  {/* Subtle top accent bar */}
                  <span
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  />

                  {/* Top row: category + timeframe + source */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${badgeStyle}`}
                      >
                        {project.category}
                      </span>
                      <span className="font-mono text-xs text-slate-500">
                        {project.period}
                      </span>
                    </div>

                    {project.sourceUrl ? (
                      <a
                        href={project.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-200"
                        aria-label={`View source code for ${project.title} on ${project.sourceLabel}`}
                      >
                        <SourceIcon className="h-3.5 w-3.5" />
                        <span>Source</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 text-xs text-slate-500">
                        {project.category === 'Enterprise' ? (
                          <Building2 className="h-3.5 w-3.5" />
                        ) : (
                          <Lock className="h-3.5 w-3.5" />
                        )}
                        <span>{project.sourceLabel}</span>
                      </span>
                    )}
                  </div>

                  {/* Title & role */}
                  <div className="mt-4">
                    <h3 className="text-lg font-bold leading-snug text-slate-100 transition-colors group-hover:text-cyan-200 sm:text-xl">
                      {project.title}
                    </h3>
                    {project.role && (
                      <p className="mt-1 font-mono text-xs text-cyan-400/85">
                        {project.role}
                      </p>
                    )}
                  </div>

                  {/* Summary */}
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {project.summary}
                  </p>

                  {/* Highlights */}
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-300">
                    {project.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/80"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech stack tags */}
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

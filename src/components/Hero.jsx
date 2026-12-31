import { ArrowRight, Download, GitBranch, Mail, MapPin } from 'lucide-react'
import { personalInfo } from '../data/portfolio'
import { GithubIcon, LinkedinIcon } from './SocialIcons'

const codeLines = [
  { num: 1, content: <><span className="text-indigo-400">const</span> <span className="text-cyan-300">developer</span> <span className="text-slate-400">=</span> <span className="text-slate-300">{'{'}</span></> },
  { num: 2, content: <>&nbsp;&nbsp;<span className="text-slate-300">name:</span> <span className="text-emerald-300">'{personalInfo.name}'</span><span className="text-slate-500">,</span></> },
  { num: 3, content: <>&nbsp;&nbsp;<span className="text-slate-300">role:</span> <span className="text-emerald-300">'Full-Stack &amp; AI Engineer'</span><span className="text-slate-500">,</span></> },
  { num: 4, content: <>&nbsp;&nbsp;<span className="text-slate-300">education:</span> <span className="text-emerald-300">'BSc (Hons) CS · Univ. of Ruhuna'</span><span className="text-slate-500">,</span></> },
  { num: 5, content: <>&nbsp;&nbsp;<span className="text-slate-300">gpa:</span> <span className="text-amber-300">3.62</span><span className="text-slate-500">,</span> <span className="text-slate-500">// Second Class (Upper)</span></> },
  { num: 6, content: <>&nbsp;&nbsp;<span className="text-slate-300">experience:</span> <span className="text-emerald-300">'SriLankan Airlines (Intern)'</span><span className="text-slate-500">,</span></> },
  { num: 7, content: <>&nbsp;&nbsp;<span className="text-slate-300">location:</span> <span className="text-emerald-300">'{personalInfo.location}'</span><span className="text-slate-500">,</span></> },
  { num: 8, content: <>&nbsp;&nbsp;<span className="text-slate-300">stack:</span> <span className="text-slate-300">[</span></> },
  { num: 9, content: <>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-emerald-300">'React'</span><span className="text-slate-500">,</span> <span className="text-emerald-300">'Node.js'</span><span className="text-slate-500">,</span> <span className="text-emerald-300">'Spring Boot'</span><span className="text-slate-500">,</span></> },
  { num: 10, content: <>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-emerald-300">'PostgreSQL'</span><span className="text-slate-500">,</span> <span className="text-emerald-300">'MongoDB'</span><span className="text-slate-500">,</span> <span className="text-emerald-300">'Docker'</span><span className="text-slate-500">,</span></> },
  { num: 11, content: <>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-emerald-300">'Python'</span><span className="text-slate-500">,</span> <span className="text-emerald-300">'PyTorch'</span><span className="text-slate-500">,</span> <span className="text-emerald-300">'LLMs / RAG'</span></> },
  { num: 12, content: <>&nbsp;&nbsp;<span className="text-slate-300">]</span><span className="text-slate-500">,</span></> },
  { num: 13, content: <>&nbsp;&nbsp;<span className="text-slate-300">openToWork:</span> <span className="text-cyan-300">true</span></> },
  { num: 14, content: <><span className="text-slate-300">{'}'}</span> <span className="text-indigo-400">as const</span><span className="text-slate-500">;</span></> },
]

export default function Hero() {
  const socialLinks = [
    {
      label: personalInfo.socials.github.label,
      href: personalInfo.socials.github.url,
      icon: GithubIcon,
    },
    {
      label: personalInfo.socials.linkedin.label,
      href: personalInfo.socials.linkedin.url,
      icon: LinkedinIcon,
    },
    {
      label: personalInfo.socials.bitbucket.label,
      href: personalInfo.socials.bitbucket.url,
      icon: GitBranch,
    },
    {
      label: personalInfo.socials.email.label,
      href: personalInfo.socials.email.url,
      icon: Mail,
    },
  ]

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24"
    >
      {/* Background grid and ambient glows */}
      <div
        className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_30%,#000_40%,transparent_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-40 left-1/4 h-[34rem] w-[34rem] rounded-full bg-cyan-500/12 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-20 right-0 h-[28rem] w-[28rem] rounded-full bg-indigo-500/12 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left content */}
        <div className="lg:col-span-7">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-400/[0.08] px-3.5 py-1.5 text-xs font-medium text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>{personalInfo.availability}</span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-slate-100 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            {personalInfo.firstName}{' '}
            <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
              {personalInfo.lastName}
            </span>
          </h1>

          <p className="mt-4 font-display text-lg font-medium text-slate-300 sm:text-xl">
            {personalInfo.title}
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-[1.05rem]">
            {personalInfo.heroPitch}
          </p>

          <div className="mt-4 inline-flex items-center gap-1.5 text-sm text-slate-500">
            <MapPin className="h-4 w-4 text-cyan-400/80" />
            <span>{personalInfo.location}</span>
            <span className="mx-1.5 text-slate-700">•</span>
            <span>{personalInfo.subtitle}</span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all hover:bg-cyan-300 hover:shadow-cyan-400/30"
            >
              <span>Explore Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href={personalInfo.cvPath}
              download="Udara-Sankalpa-Dias-CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-5 py-3 text-sm font-medium text-slate-200 transition-all hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-white"
            >
              <Download className="h-4 w-4 text-cyan-400" />
              <span>Download CV</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-transparent px-4 py-3 text-sm font-medium text-slate-300 transition-colors hover:text-cyan-300"
            >
              <span>Contact Me</span>
            </a>
          </div>

          <div className="mt-8 flex items-center gap-2.5">
            {socialLinks.map((item) => {
              const Icon = item.icon
              const isExternal = item.href.startsWith('http')
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  aria-label={item.label}
                  title={item.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-slate-400 transition-all hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-300"
                >
                  <Icon className="h-4 w-4" />
                </a>
              )
            })}
          </div>
        </div>

        {/* Right Profile Code Card */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-lg lg:max-w-none">
            <div
              className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-br from-cyan-400/20 via-transparent to-indigo-500/20 blur-xl"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0B0F19]/95 shadow-2xl shadow-black/50 backdrop-blur-sm">
              {/* Window chrome */}
              <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.02] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="rounded-md border border-white/[0.06] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-slate-400">
                  profile.ts
                </span>
                <span className="w-10" aria-hidden="true" />
              </div>

              {/* Code body */}
              <div className="overflow-x-auto p-5 font-mono text-[12.5px] leading-6 sm:text-[13px]">
                {codeLines.map((line) => (
                  <div key={line.num} className="flex gap-4 whitespace-nowrap">
                    <span className="w-5 shrink-0 select-none text-right text-slate-600">
                      {line.num}
                    </span>
                    <div>{line.content}</div>
                  </div>
                ))}
              </div>

              {/* Status bar */}
              <div className="flex items-center justify-between border-t border-white/[0.08] bg-white/[0.02] px-4 py-2 font-mono text-[11px] text-slate-500">
                <span className="inline-flex items-center gap-1.5 text-emerald-400/90">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Ready to collaborate
                </span>
                <span>TypeScript · UTF-8</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

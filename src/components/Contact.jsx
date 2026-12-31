import { useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Copy,
  GitBranch,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import { personalInfo } from '../data/portfolio'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { GithubIcon, LinkedinIcon } from './SocialIcons'

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      const input = document.createElement('input')
      input.value = personalInfo.email
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      document.body.removeChild(input)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (error) setError('')
    if (submitted) setSubmitted(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please fill in your name, email address, and message.')
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(form.email.trim())) {
      setError('Please enter a valid email address.')
      return
    }

    const subject = encodeURIComponent(
      form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`
    )
    const body = encodeURIComponent(
      `Hi Udara,\n\n${form.message.trim()}\n\nBest regards,\n${form.name.trim()}\n${form.email.trim()}`
    )

    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`
    setSubmitted(true)
    setForm(initialForm)
  }

  const socialCards = [
    {
      label: personalInfo.socials.linkedin.label,
      handle: personalInfo.socials.linkedin.handle,
      href: personalInfo.socials.linkedin.url,
      icon: LinkedinIcon,
    },
    {
      label: personalInfo.socials.github.label,
      handle: personalInfo.socials.github.handle,
      href: personalInfo.socials.github.url,
      icon: GithubIcon,
    },
    {
      label: personalInfo.socials.bitbucket.label,
      handle: personalInfo.socials.bitbucket.handle,
      href: personalInfo.socials.bitbucket.url,
      icon: GitBranch,
    },
  ]

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="06"
            eyebrow="Contact"
            title="Let's build something reliable together"
            description="Open to full-stack developer, software engineering, and AI/ML opportunities. Feel free to reach out directly."
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left column: Direct contact + socials */}
          <Reveal className="space-y-4 lg:col-span-5">
            <div className="surface-card rounded-2xl p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] tracking-wider text-slate-500 uppercase">
                      Email
                    </p>
                    <a
                      href={personalInfo.emailHref}
                      className="mt-0.5 block break-all text-sm font-medium text-slate-100 transition-colors hover:text-cyan-300"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-200"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-300">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <a
              href={personalInfo.phoneHref}
              className="surface-card flex items-center gap-3.5 rounded-2xl p-5"
            >
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-400/10 text-indigo-300">
                <Phone className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-[11px] tracking-wider text-slate-500 uppercase">
                  Phone
                </p>
                <p className="mt-0.5 text-sm font-medium text-slate-100">
                  {personalInfo.phone}
                </p>
              </div>
            </a>

            <div className="surface-card flex items-center gap-3.5 rounded-2xl p-5">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-[11px] tracking-wider text-slate-500 uppercase">
                  Location
                </p>
                <p className="mt-0.5 text-sm font-medium text-slate-100">
                  {personalInfo.location}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {socialCards.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="surface-card group flex items-center justify-between gap-2 rounded-xl px-4 py-3.5 hover:-translate-y-0.5"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <Icon className="h-4 w-4 shrink-0 text-cyan-400" />
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-slate-100">
                          {social.label}
                        </div>
                        <div className="truncate font-mono text-[11px] text-slate-500">
                          {social.handle}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-500 transition-colors group-hover:text-cyan-300" />
                  </a>
                )
              })}
            </div>
          </Reveal>

          {/* Right column: Contact form */}
          <Reveal delay={100} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="surface-card rounded-2xl p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Name <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/10 bg-[#07090F]/80 px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-cyan-400/60 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Email <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-[#07090F]/80 px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-cyan-400/60 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Opportunity, collaboration, or question"
                  className="w-full rounded-xl border border-white/10 bg-[#07090F]/80 px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-cyan-400/60 focus:outline-none"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Message <span className="text-cyan-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your role, team, or project..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#07090F]/80 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-cyan-400/60 focus:outline-none"
                  required
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="mt-4 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs text-rose-300"
                >
                  {error}
                </p>
              )}

              {submitted && (
                <p
                  role="status"
                  className="mt-4 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs text-emerald-300"
                >
                  Your default email client has been opened with your message pre-filled. You can also copy my email directly at {personalInfo.email}.
                </p>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-slate-500">
                  Opens your mail app with a pre-filled draft.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all hover:bg-cyan-300"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

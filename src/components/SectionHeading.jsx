export default function SectionHeading({ index, eyebrow, title, description }) {
  return (
    <div className="mb-12 max-w-2xl">
      <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-medium tracking-widest text-cyan-400 uppercase">
        <span className="text-cyan-400/70">{index}.</span>
        <span>{eyebrow}</span>
        <span className="ml-1 h-px w-8 bg-cyan-400/40" aria-hidden="true" />
      </div>
      <h2 className="text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-slate-400">
          {description}
        </p>
      )}
    </div>
  )
}

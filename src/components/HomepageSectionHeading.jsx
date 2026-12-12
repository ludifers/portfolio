function HomepageSectionHeading({ label, title }) {
  return (
    <header className="border-t border-zinc-800 pt-5 sm:pt-6">
      <p className="flex items-center gap-3 font-mono text-xs tracking-widest text-cyan-400">
        <span aria-hidden="true" className="h-px w-5 bg-cyan-500/70"></span>
        {label}
      </p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
    </header>
  )
}

export default HomepageSectionHeading

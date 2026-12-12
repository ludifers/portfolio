function ProjectTechTags({ technologies, className = "" }) {
  return (
    <ul aria-label="Technologies" className={`flex flex-wrap gap-1.5 ${className}`}>
      {technologies.map((technology) => (
        <li key={technology} className="rounded-md bg-zinc-900 px-2 py-1 text-xs text-zinc-300">
          {technology}
        </li>
      ))}
    </ul>
  )
}

export default ProjectTechTags

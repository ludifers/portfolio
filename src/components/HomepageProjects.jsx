import { Link } from "react-router-dom"
import { ledgerProjects } from "../data/projects"
import HomepageSectionHeading from "./HomepageSectionHeading"
import ProjectTechTags from "./ProjectTechTags"

const statusStyles = {
  COMPLETE: "text-emerald-300",
  IN_PROGRESS: "text-amber-300",
  PLANNED: "text-violet-300",
}

function ProjectCard({ project }) {
  return (
    <Link
      to={`/projects/${project.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 transition hover:border-cyan-500/70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
    >
      {project.image && (
        <div className="aspect-[2/1] w-full overflow-hidden border-b border-zinc-800 bg-zinc-900">
          <img
            src={project.image}
            alt={project.imageAlt || `${project.title} preview`}
            className={`h-full w-full ${project.imageFit === "contain" ? "object-contain p-3" : `object-cover ${project.imagePosition || "object-center"}`}`}
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 font-mono text-xs">
          <p className="tracking-wide text-cyan-300">{project.category}</p>
          <span className={statusStyles[project.status] || "text-zinc-400"}>{project.status}</span>
        </div>
        <h3 className="mt-3 text-xl font-semibold tracking-tight text-white transition group-hover:text-cyan-200 sm:text-2xl">
          {project.title}
        </h3>
        <p className="mb-4 mt-3 text-sm leading-relaxed text-zinc-300">{project.summary}</p>
        <ProjectTechTags technologies={project.stack} className="mt-auto border-t border-zinc-800 pt-4" />
      </div>
    </Link>
  )
}

function HomepageProjects() {
  return (
    <section className="mx-auto w-full max-w-6xl">
      <HomepageSectionHeading label="SELECTED_WORK" title="Selected Work" />
      <p className="mt-3 max-w-2xl leading-relaxed text-zinc-300">
        Engineering projects spanning embedded systems, digital design,
        software, and AI-assisted development workflows.
      </p>

      <ul className="mt-5 grid gap-4 sm:mt-6 md:grid-cols-3">
        {ledgerProjects.map((project) => (
          <li key={project.id} className="min-w-0">
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-col gap-5 rounded-xl border border-cyan-800/70 border-l-4 border-l-cyan-400 bg-zinc-950 bg-linear-to-r from-cyan-950/60 to-zinc-950 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <div>
          <p className="font-mono text-xs font-semibold tracking-widest text-cyan-300">NEXT_SIGNAL</p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">
            Interested in building something together?
          </h3>
        </div>
        <Link
          to="/contact"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-cyan-300 px-5 py-3 font-mono text-sm font-semibold text-black transition hover:bg-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
        >
          View Terminal
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  )
}

export default HomepageProjects

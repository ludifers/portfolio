import { Link } from "react-router-dom"
import { ledgerProjects } from "../data/projects"
import ProjectImage from "./ProjectImage"

const statusLabels = {
  COMPLETE: "Complete",
  IN_PROGRESS: "In Progress",
}

const statusStyles = {
  COMPLETE: "text-emerald-300",
  IN_PROGRESS: "text-amber-300",
}

function ProjectCard({ project, lead = false }) {
  const imageMode = project.imageFit === "contain" || project.imageFit === "portrait"
    ? "object-contain"
    : `object-cover ${project.imagePosition || "object-center"}`
  const image = project.image && (
    <ProjectImage
      project={project}
      alt={project.imageAlt || ""}
      className={lead
        ? `block h-[21rem] w-full rounded-xl border border-cyan-800/60 object-cover lg:h-[23rem] ${project.imagePosition || "object-center"}`
        : `aspect-[2/1] w-full border-b border-zinc-800 bg-zinc-900 ${imageMode} ${project.imageFit === "contain" ? "p-4" : ""}`}
    />
  )

  return (
    <li id={`featured-${project.id}`} className={lead ? "min-w-0 md:col-span-2" : "min-w-0"}>
      <Link
        to={`/projects/${project.id}`}
        className={`group h-full border transition hover:border-cyan-500/70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400 ${lead
          ? "grid items-center gap-6 rounded-3xl border-cyan-900/60 bg-[radial-gradient(ellipse_at_top_right,#122a33,#0d141b_45%,#09090b_75%)] p-5 sm:p-8 md:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-10 lg:p-10"
          : "flex flex-col overflow-hidden rounded-xl border-zinc-800 bg-zinc-950"}`}
      >
        {!lead && image}

        <div className={lead ? "min-w-0" : "flex flex-1 flex-col p-4 sm:p-5"}>
          <p className={`font-mono text-xs tracking-wide ${statusStyles[project.status]}`}>
            {statusLabels[project.status]}
          </p>
          <h2 className={`mt-3 font-semibold tracking-tight text-white transition group-hover:text-cyan-200 ${lead ? "text-3xl sm:text-5xl" : "text-xl sm:text-2xl"}`}>
            {project.title}
          </h2>
          <p className={`mt-3 max-w-xl leading-relaxed text-zinc-300 ${lead ? "sm:text-lg" : "mb-4 text-sm"}`}>
            {project.summary}
          </p>
          {!project.image && (
            <ul className="mb-4 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <li key={tech} className="rounded-md bg-zinc-900 px-2 py-1 text-xs text-zinc-300">
                  {tech}
                </li>
              ))}
            </ul>
          )}
          <span
            aria-hidden="true"
            className={`font-mono text-sm font-medium text-cyan-200 ${lead
              ? "mt-6 inline-flex rounded-lg border border-cyan-800 bg-cyan-950/40 px-4 py-3 transition group-hover:border-cyan-400"
              : "mt-auto border-t border-zinc-800 pt-4"}`}
          >
            View project →
          </span>
        </div>

        {lead && image}
      </Link>
    </li>
  )
}

function Projects() {
  return (
    <main className="bg-black px-5 pb-12 pt-24 text-white sm:px-8 sm:pb-16 sm:pt-28">
      <div className="mx-auto max-w-6xl">
        <h1 className="border-b border-zinc-800 pb-4 text-4xl font-bold tracking-tight sm:pb-5 sm:text-5xl">
          Selected Work
        </h1>

        <ul className="mt-5 grid gap-4 sm:mt-6 md:grid-cols-2">
          {ledgerProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} lead={index === 0} />
          ))}
        </ul>

        <Link
          to="/projects/archive"
          className="mt-6 inline-flex rounded-lg border border-cyan-800 bg-cyan-950/40 px-4 py-3 font-mono text-sm font-semibold text-cyan-200 transition hover:border-cyan-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
        >
          Browse Project Archive →
        </Link>
      </div>
    </main>
  )
}

export default Projects

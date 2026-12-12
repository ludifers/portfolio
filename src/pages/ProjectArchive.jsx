import { Link } from "react-router-dom"
import { projects } from "../data/projects"

const archiveDescriptions = [
  ["warehouse-simulator", "A C++ warehouse simulator for comparing robot pathfinding and traffic coordination."],
  ["outlookai-template", "A reusable Outlook add-in template for AI-assisted email replies."],
  ["studyrewards", "A study platform with flashcards, quizzes, points, and unlockable themes."],
  ["contact-manager", "A full-stack address book with account login and searchable contacts."],
  ["food-finder", "A restaurant discovery prototype with budget, distance, and craving filters."],
  ["two-trials", "A Roblox game with two trials and custom level design."],
]

const completedProjects = archiveDescriptions.map(([id, summary]) => ({
  ...projects.find((project) => project.id === id),
  summary,
}))
const plannedProjects = projects.filter((project) => project.status === "PLANNED")

function ArchiveList({ entries }) {
  return (
    <ul className="divide-y divide-zinc-800 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
      {entries.map((project) => (
        <li key={project.id}>
          <Link
            to={`/projects/${project.id}`}
            className="group grid gap-1 px-5 py-4 transition hover:bg-zinc-900 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-cyan-400 md:grid-cols-[minmax(0,15rem)_1fr] md:items-baseline md:gap-4"
          >
            <span className="font-semibold text-white group-hover:text-cyan-300">{project.title}</span>
            <p className="text-sm leading-relaxed text-gray-400">{project.summary}</p>
          </Link>
        </li>
      ))}
    </ul>
  )
}

function ProjectArchive() {
  return (
    <main className="min-h-screen bg-black px-5 pb-16 pt-28 text-white sm:px-8 sm:pt-36">
      <div className="mx-auto max-w-6xl">
        <Link to="/projects" className="text-sm text-cyan-300 underline-offset-4 hover:underline">
          ← Selected Work
        </Link>
        <h1 className="mt-4 text-4xl font-bold sm:text-5xl">Project Archive</h1>
        <div className="mb-8 mt-6 h-px w-20 bg-cyan-400"></div>
        <section aria-labelledby="completed-projects">
          <h2 id="completed-projects" className="mb-5 text-2xl font-bold">Completed Projects</h2>
          <ArchiveList entries={completedProjects} />
        </section>

        <section aria-labelledby="planned-projects" className="mt-12">
          <h2 id="planned-projects" className="mb-5 text-2xl font-bold">Planned Projects</h2>
          <ArchiveList entries={plannedProjects} />
        </section>
      </div>
    </main>
  )
}

export default ProjectArchive

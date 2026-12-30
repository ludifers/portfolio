import { Fragment, useEffect, useRef, useState } from "react"
import { Navigate, useNavigate, useParams } from "react-router-dom"
import { projects } from "../data/projects"
import ProjectStatus from "../components/ProjectStatus"
import ProjectImage from "../components/ProjectImage"
import ProjectTechTags from "../components/ProjectTechTags"
import { ProjectPrototypeTesting, ProjectSystemDesign } from "../components/ProjectEngineeringSections"

function ProjectDetail() {
  const { projectId } = useParams()
  const navigate = useNavigate()
  const titleMenuRef = useRef(null)
  const [titleMenuOpen, setTitleMenuOpen] = useState(false)
  const projectIndex = projects.findIndex((item) => item.id === projectId)

  useEffect(() => {
    function handleOutsideClick(event) {
      if (!titleMenuRef.current?.contains(event.target)) {
        setTitleMenuOpen(false)
      }
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        setTitleMenuOpen(false)
      }
    }

    document.addEventListener("mousedown", handleOutsideClick)
    document.addEventListener("keydown", handleEscape)

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick)
      document.removeEventListener("keydown", handleEscape)
    }
  }, [])

  if (projectIndex === -1) {
    return <Navigate to="/projects" replace />
  }

  const project = projects[projectIndex]
  const items = project.requirements ?? project.features
  const imagePositionClass = project.imagePosition || "object-center"
  const sideImageMode =
    project.imageFit === "logo"
      ? "bg-white object-contain p-6"
      : project.imageFit === "contain"
      ? "bg-zinc-950 object-contain p-4"
      : `bg-zinc-950 lg:object-cover ${imagePositionClass}`
  const youtubeId = project.links.demo?.match(/(?:youtu\.be\/|[?&]v=)([\w-]{11})/)?.[1]
  const demoLink = project.links.demo && (
    <a
      href={youtubeId ? "#demo-video" : project.links.demo}
      {...(youtubeId ? {} : { target: "_blank", rel: "noreferrer" })}
      className="rounded-lg border border-cyan-800 bg-cyan-950/40 px-4 py-3 text-sm font-semibold text-cyan-300 transition hover:border-cyan-400 hover:text-white"
    >
      {youtubeId ? "Watch Demo ↓" : project.links.demoLabel || "Live Demo"}
    </a>
  )
  const githubLink = project.links.github ? (
    <a
      href={project.links.github}
      target="_blank"
      rel="noreferrer"
      className="inline-flex w-fit shrink-0 items-center rounded-lg border border-cyan-800/70 bg-cyan-500/10 px-4 py-3 text-sm font-semibold text-cyan-400 transition hover:border-cyan-500 hover:text-cyan-300"
      aria-label={`Open GitHub repository for ${project.title}`}
    >
      GitHub ↗
    </a>
  ) : (
    <button
      type="button"
      onClick={() => window.alert("Coming soon")}
      className="inline-flex w-fit shrink-0 rounded-lg border border-cyan-800/70 bg-cyan-500/10 px-4 py-3 text-sm font-semibold text-cyan-400 transition hover:border-cyan-500 hover:text-cyan-300"
      aria-label={`GitHub repository unavailable for ${project.title}`}
    >
      GitHub
    </button>
  )

  return (
    <main className="terminal-scrollbar min-h-screen overflow-y-auto bg-black text-white">
      <div className="mx-auto max-w-6xl px-5 pt-24 pb-16 sm:px-8 sm:pt-28">
        <section className="border-b border-zinc-800 py-8">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-end">
            <div>
              <div ref={titleMenuRef} className="relative max-w-full">
                <div className="flex max-w-full flex-wrap items-center gap-x-8 gap-y-3">
                  <h1 className="max-w-full text-4xl font-bold leading-tight sm:text-5xl">
                    <button
                      type="button"
                      onClick={() => setTitleMenuOpen((open) => !open)}
                      className="inline-flex rounded-lg border border-transparent bg-black py-1 pr-2 text-left outline-none transition focus-visible:border-cyan-400"
                      aria-expanded={titleMenuOpen}
                      aria-haspopup="listbox"
                      aria-label="Choose a project from the title"
                    >
                      {project.title}
                    </button>
                  </h1>

                </div>

                {titleMenuOpen && (
                  <div
                    className="absolute left-0 z-20 mt-3 w-[min(22rem,calc(100vw-2.5rem))] overflow-hidden rounded-lg border border-cyan-900/70 bg-zinc-950 shadow-2xl shadow-black/50"
                    role="listbox"
                    aria-label="Project pages"
                  >
                    {projects.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setTitleMenuOpen(false)
                          navigate(`/projects/${item.id}`)
                        }}
                        className={`block w-full px-3 py-2.5 text-left text-sm transition ${
                          item.id === project.id
                            ? "bg-cyan-950/50 text-cyan-300"
                            : "text-gray-300 hover:bg-zinc-900 hover:text-cyan-300"
                        }`}
                        role="option"
                        aria-selected={item.id === project.id}
                      >
                        {item.title}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <p className="text-xs font-semibold tracking-[0.28em] text-cyan-400 sm:tracking-[0.4em]">
                  {project.category}
                </p>
                <ProjectStatus status={project.status} />
              </div>

              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-300">
                {project.summary}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                {demoLink}
                {githubLink}
              </div>
            </div>

          </div>
        </section>

        <section className={`grid gap-8 border-b border-zinc-800 py-10 ${project.image
          ? "lg:grid-cols-[18rem_minmax(0,1fr)_22rem]"
          : "lg:grid-cols-[18rem_minmax(0,1fr)]"}`}>
          <div>
            <p className="text-xs font-semibold tracking-[0.28em] text-gray-400 sm:tracking-[0.4em]">
              {project.engineeringSections ? "PROJECT_OVERVIEW" : "OVERVIEW"}
            </p>
            <div className="mt-5 h-px w-20 bg-cyan-400"></div>
          </div>
          <div>
            <p className="max-w-3xl text-xl leading-relaxed text-gray-300">
              {project.details}
            </p>
            <ProjectTechTags technologies={project.stack} className="mt-6" />
          </div>
          {project.image && (
            <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
              <ProjectImage
                project={project}
                alt={project.imageAlt || `${project.title} preview`}
                className={`block h-auto w-full rounded-lg border border-zinc-800 lg:absolute lg:inset-0 lg:h-full ${sideImageMode} ${project.hoverImage ? "max-lg:aspect-square" : ""}`}
              />
            </div>
          )}
        </section>

        {project.keyResults && (
          <section aria-label="Key results" className="border-b border-zinc-800 py-8">
            <dl className="grid gap-3 sm:grid-cols-3">
              {project.keyResults.map((item) => (
                <div key={item.label} className="rounded-xl border border-cyan-900/60 bg-cyan-950/20 px-5 py-4">
                  <dt className="text-sm text-gray-400">{item.label}</dt>
                  <dd className="mt-1 text-3xl font-semibold tracking-tight text-cyan-200">{item.value}</dd>
                  {item.note && <dd className="mt-1 text-xs text-gray-400">{item.note}</dd>}
                </div>
              ))}
            </dl>
          </section>
        )}

        <section className="border-b border-zinc-800 py-4">
          {[
            ["MY_ROLE", project.role],
            ["PROBLEM", project.problem],
            ["SOLUTION", project.solution],
          ].map(([label, text]) => (
            <Fragment key={label}>
              <article className="grid gap-4 border-b border-zinc-900 py-7 last:border-b-0 lg:grid-cols-[18rem_minmax(0,1fr)]">
                <p className="text-xs font-semibold tracking-[0.24em] text-gray-400">
                  {label}
                </p>
                <p className="max-w-3xl leading-relaxed text-gray-400">{text}</p>
              </article>
              {label === "SOLUTION" && project.systemDesign && (
                <ProjectSystemDesign paths={project.systemDesign.paths} diagrams={project.systemDesign.diagrams} />
              )}
            </Fragment>
          ))}
        </section>

        {items?.length > 0 && (
        <section className="grid gap-8 border-b border-zinc-800 py-10 lg:grid-cols-[18rem_minmax(0,1fr)]">
          <div>
            <p className="text-xs font-semibold tracking-[0.28em] text-gray-400 sm:tracking-[0.4em]">
              {project.requirements ? "DESIGN_REQUIREMENTS" : "FEATURES"}
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {items.map((feature) => (
              <div
                key={feature}
                className="rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-gray-300"
              >
                {feature}
              </div>
            ))}
          </div>
        </section>
        )}

        {project.engineeringSections?.map(({ title, text, pending }) => (
          <section key={title} className="grid gap-5 border-b border-zinc-800 py-8 lg:grid-cols-[18rem_minmax(0,1fr)]">
            <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-gray-400">
              {title}
            </h2>
            <div className="max-w-3xl">
              <p className="leading-relaxed text-gray-300">{text}</p>
              {pending && (
                <ul className="mt-4 grid gap-3">
                  {pending.map((item) => (
                    <li key={item} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-dashed border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-zinc-300">
                      {item}
                      <span className="font-mono text-xs text-zinc-400">Planned</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}

        {project.prototypeTesting && <ProjectPrototypeTesting tests={project.prototypeTesting} />}

        {youtubeId && (
          <section
            id="demo-video"
            aria-labelledby="demo-video-heading"
            className="scroll-mt-24 grid gap-5 border-b border-zinc-800 py-8 lg:grid-cols-[18rem_minmax(0,1fr)]"
          >
            <h2 id="demo-video-heading" className="text-xs font-semibold tracking-[0.28em] text-gray-400 sm:tracking-[0.4em]">DEMO_VIDEO</h2>
            <div className="aspect-video w-full max-w-3xl overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
                title={`${project.title} demo video`}
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
          </section>
        )}

        {project.futureWork && (
          <section
            aria-labelledby="reflection-heading"
            className="grid gap-5 border-b border-zinc-800 py-8 lg:grid-cols-[18rem_minmax(0,1fr)]"
          >
            <h2 id="reflection-heading" className="text-xs font-semibold tracking-[0.28em] text-gray-400 sm:tracking-[0.4em]">REFLECTION</h2>
            <div className="min-w-0 rounded-xl border border-zinc-800 bg-zinc-950 p-4 sm:p-5">
              <h3 className="font-semibold text-white">Future Work</h3>
              <p className="mt-2 max-w-3xl leading-relaxed text-zinc-300">{project.futureWork}</p>
            </div>
          </section>
        )}

        {project.developmentProcess && (
          <section
            className="grid gap-8 border-b border-zinc-800 py-10 lg:grid-cols-[18rem_minmax(0,1fr)]"
            aria-labelledby="development-process-heading"
          >
            <div>
              <h2
                id="development-process-heading"
                className="text-xs font-semibold tracking-[0.28em] text-gray-400 sm:tracking-[0.4em]"
              >
                DEVELOPMENT_PROCESS
              </h2>
              <div className="mt-5 h-px w-20 bg-cyan-400"></div>
            </div>
            <div className="min-w-0">
              <p className="max-w-3xl leading-relaxed text-gray-300">
                {project.developmentProcess.intro}
              </p>
              <details key={project.id} className="group mt-6">
                <summary className="inline-flex cursor-pointer list-none items-center gap-3 rounded-lg border border-cyan-800/70 bg-cyan-500/10 px-4 py-3 text-sm font-semibold text-cyan-300 transition hover:border-cyan-400 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400 [&::-webkit-details-marker]:hidden">
                  <span className="group-open:hidden">Read more</span>
                  <span className="hidden group-open:inline">Read less</span>
                  <span aria-hidden="true" className="transition-transform group-open:rotate-180">
                    ↓
                  </span>
                </summary>
                <div className="mt-8 max-w-3xl space-y-8">
                  {project.developmentProcess.sections.map((section, index) => (
                    <article key={section.title} className="border-l border-cyan-900/70 pl-5 sm:pl-6">
                      <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-cyan-500">
                        STEP {String(index + 1).padStart(2, "0")}
                      </p>
                      <h3 className="text-lg font-semibold text-white">{section.title}</h3>
                      <div className="mt-3 space-y-4 leading-relaxed text-gray-400">
                        {section.paragraphs.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
              </details>
            </div>
          </section>
        )}
      </div>
    </main>
  )
}

export default ProjectDetail

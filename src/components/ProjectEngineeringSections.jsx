import { Fragment } from "react"

export function ProjectSystemDesign({ paths, diagrams }) {
  return (
    <section
      aria-labelledby="project-system-architecture"
      className="grid gap-5 border-b border-zinc-900 py-8 lg:grid-cols-[18rem_minmax(0,1fr)]"
    >
      <h2 id="project-system-architecture" className="text-xs font-semibold tracking-[0.28em] text-cyan-300 sm:tracking-[0.4em]">
        SYSTEM_ARCHITECTURE
      </h2>

      <div className="min-w-0">
        <details open className="rounded-xl border border-zinc-800 bg-zinc-950">
          <summary className="cursor-pointer rounded-xl px-4 py-3 text-sm font-semibold text-cyan-300 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400">
            Signal Flow
          </summary>
        <figure
          aria-label="Signal flow through the N.A.V.I. prototype"
          className="grid gap-5 border-t border-zinc-800 p-4 sm:p-5"
        >
          {paths.map((path) => (
            <div key={path.title}>
              <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wide text-cyan-300">
                {path.title}
              </h3>
              <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)]">
                {path.nodes.map((node, index) => (
                  <Fragment key={node.title}>
                    {index > 0 && (
                      <span aria-hidden="true" className="self-center justify-self-center text-lg text-cyan-400">
                        <span className="sm:hidden">↓</span>
                        <span className="hidden sm:inline">→</span>
                      </span>
                    )}
                    <div className="rounded-lg border border-cyan-900/70 bg-cyan-950/20 p-3">
                      <p className="text-sm font-semibold text-white">{node.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-zinc-300">{node.description}</p>
                    </div>
                  </Fragment>
                ))}
              </div>
            </div>
          ))}
        </figure>
        </details>

        <details className="mt-5 rounded-xl border border-zinc-800 bg-zinc-950">
          <summary className="cursor-pointer rounded-xl px-4 py-3 text-sm font-semibold text-cyan-300 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400">
            Control Flow Details
          </summary>
          <div className="grid gap-6 border-t border-zinc-800 p-4">
            <p className="text-xs text-zinc-400 lg:hidden">Scroll the flowcharts sideways or open them at full size.</p>
            {diagrams.map((diagram) => (
              <figure key={diagram.image} className="min-w-0">
                <figcaption className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-semibold text-white">{diagram.title}</span>
                  <a
                    href={diagram.image}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-cyan-300 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-cyan-400"
                    aria-label={`View full-size ${diagram.title}`}
                  >
                    View full size ↗
                  </a>
                </figcaption>
                <div
                  role="region"
                  aria-label={`${diagram.title} diagram`}
                  tabIndex={0}
                  className="overflow-x-auto rounded-lg border border-zinc-800 focus-visible:outline-2 focus-visible:outline-cyan-400"
                >
                  <img
                    src={diagram.image}
                    alt={diagram.alt}
                    loading="lazy"
                    className="block h-auto w-full min-w-[44rem] brightness-[1.85]"
                  />
                </div>
              </figure>
            ))}
          </div>
        </details>
      </div>
    </section>
  )
}

const criticalColumns = [
  { key: "title", label: "Requirement" },
  { key: "target", label: "Target" },
  { key: "result", label: "Result" },
  { key: "outcome", label: "Pass / Fail" },
]

const overallColumns = [
  { key: "title", label: "Safety input" },
  { key: "trials", label: "Trials" },
  { key: "rearm", label: "Re-arm" },
  { key: "cut", label: "Cut" },
  { key: "confirmation", label: "Halt confirmation" },
  { key: "notes", label: "Notes" },
]

function TestResultsTable({ label, columns, rows }) {
  const [heading, ...metrics] = columns

  return (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      className="min-w-0 overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-950 focus-visible:outline-2 focus-visible:outline-cyan-400"
    >
      <table role="table" aria-label={label} className="w-full text-left text-sm max-sm:block sm:min-w-[34rem]">
        <thead className="bg-zinc-900 text-cyan-200 max-sm:sr-only">
          <tr>
            {columns.map(({ key, label: columnLabel }) => (
              <th key={key} scope="col" className="px-4 py-3 font-semibold">{columnLabel}</th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="divide-y divide-zinc-800 text-zinc-300 max-sm:block">
          {rows.map((row) => (
            <tr key={row[heading.key]} role="row" className="max-sm:grid max-sm:gap-2.5 max-sm:p-4">
              <th scope="row" role="rowheader" className="px-4 py-3 align-top font-medium text-white max-sm:p-0">
                {row[heading.key]}
              </th>
              {metrics.map(({ key, label: columnLabel }) => (
                <td key={key} role="cell" className="px-4 py-3 align-top max-sm:p-0">
                  <span aria-hidden="true" className="block text-xs font-semibold text-zinc-400 sm:hidden">
                    {columnLabel}
                  </span>
                  <span className={key === "outcome" && row[key] === "Pass" ? "font-semibold text-emerald-300" : undefined}>
                    {row[key] ?? "—"}
                  </span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function ProjectPrototypeTesting({ tests }) {
  return (
    <section
      aria-labelledby="prototype-testing-heading"
      className="grid gap-5 border-b border-zinc-800 py-8 lg:grid-cols-[18rem_minmax(0,1fr)]"
    >
      <h2 id="prototype-testing-heading" className="text-xs font-semibold tracking-[0.28em] text-cyan-300 sm:tracking-[0.4em]">
        PROTOTYPE_TESTING
      </h2>
      <div className="min-w-0">
        <details open className="rounded-xl border border-zinc-800 bg-zinc-950">
          <summary className="cursor-pointer rounded-xl px-4 py-3 text-sm font-semibold text-cyan-300 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400">
            Engineering Requirement Specifications
          </summary>
          <div className="border-t border-zinc-800 p-4">
            <TestResultsTable label="Engineering requirement specifications" columns={criticalColumns} rows={tests.criticalResults} />
          </div>
        </details>

        <details className="mt-5 rounded-xl border border-zinc-800 bg-zinc-950">
          <summary className="cursor-pointer rounded-xl px-4 py-3 text-sm font-semibold text-cyan-300 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400">
            Overall Test Results
          </summary>
          <div className="border-t border-zinc-800 p-4">
            <p className="mb-3 text-sm leading-relaxed text-zinc-300">
              Pi-side timings measure the round trip from the Raspberry Pi’s cut command to ESP32 halt confirmation.
            </p>
            <TestResultsTable label="Overall test results" columns={overallColumns} rows={tests.overallResults} />
          </div>
        </details>
      </div>
    </section>
  )
}

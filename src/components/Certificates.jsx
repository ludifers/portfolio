import { Link } from "react-router-dom"
import HomepageSectionHeading from "./HomepageSectionHeading"

const certificates = [
  {
    title: "AI for Game Programming Course - Best in Show",
    issuer: "University of Central Florida",
    date: "Issued August 20, 2026",
    image: "/certificates/ucf-ai-game-programming-best-in-show.png",
    summary:
      "Awarded for Dead Man's Tale, a game project built for UCF's AI for Game Programming course.",
  },
]

function Certificates() {
  return (
    <section className="mx-auto w-full max-w-6xl">
      <HomepageSectionHeading label="ACADEMIC_CREDENTIALS" title="Certificates" />
      <p className="mt-3 max-w-2xl leading-relaxed text-zinc-300">
        School achievements and coursework credentials that support my technical growth.
      </p>

      <div className="mt-5 grid gap-4 sm:mt-6">
        {certificates.map((certificate) => (
          <article
            key={certificate.title}
            className="grid overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 md:grid-cols-[minmax(0,19rem)_minmax(0,1fr)]"
          >
            <a
              href={certificate.image}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${certificate.title} certificate`}
              className="grid place-items-center border-b border-zinc-800 bg-zinc-900 p-4 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-cyan-400 md:border-b-0 md:border-r"
            >
              <img
                src={certificate.image}
                alt={`${certificate.title} certificate`}
                className="h-36 w-full rounded-md object-contain sm:h-40"
              />
            </a>

            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-mono text-xs tracking-widest text-cyan-300">CERTIFICATE</p>
                <p className="text-xs text-zinc-400">{certificate.date}</p>
              </div>
              <h3 className="mt-2 text-xl font-semibold text-white">{certificate.title}</h3>
              <p className="mt-2 text-sm text-zinc-200">{certificate.issuer}</p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{certificate.summary}</p>

              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={certificate.image}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-cyan-800 bg-cyan-950/40 px-3 py-2 text-sm text-cyan-200 transition hover:border-cyan-400 focus-visible:outline-2 focus-visible:outline-cyan-400"
                >
                  View Certificate
                </a>
                <Link
                  to="/projects/deadmans-tale"
                  className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-200 transition hover:border-cyan-400 focus-visible:outline-2 focus-visible:outline-cyan-400"
                >
                  View Dead Man's Tale
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Certificates

import { Link } from "react-router-dom"
import { projects } from "../data/projects"

const naviProject = projects.find((project) => project.id === "navi-smart-wheelchair")

function Hero() {
  return (
    <section className="mx-auto grid w-full max-w-6xl items-center gap-7 rounded-3xl border border-cyan-900/60 bg-[radial-gradient(ellipse_at_top_right,#122a33,#0d141b_45%,#09090b_75%)] p-5 sm:p-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-10 lg:p-10">
      <div>
        <p className="font-mono text-xs tracking-widest text-cyan-400">PORTFOLIO_INTERFACE</p>
        <p className="mt-2 text-base font-medium text-zinc-300">System Overview</p>
        <h1 className="mt-5 text-4xl font-bold leading-none tracking-tight text-white sm:text-6xl">
          Shaya Akbari
        </h1>

        <p className="mt-5 max-w-2xl font-mono text-sm leading-relaxed text-cyan-300 sm:text-base">
          COMPUTER ENGINEERING // EMBEDDED HARDWARE // PROTOTYPING &amp; TEST
        </p>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
          I build and test embedded hardware. My projects involve soldering and
          assembling electronics, integrating sensors with ESP32 and Raspberry Pi,
          and designing 3D-printable enclosures in Autodesk Fusion.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap">
          <Link
            to="/projects"
            className="rounded-lg bg-cyan-300 px-3 py-3 text-center font-mono text-sm font-semibold text-black transition hover:bg-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 sm:px-4"
          >
            VIEW_WORK
          </Link>
          <Link
            to="/contact#resume-download"
            className="rounded-lg border border-cyan-800 bg-cyan-950/40 px-3 py-3 text-center font-mono text-sm font-semibold text-cyan-200 transition hover:border-cyan-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 sm:px-4"
          >
            VIEW_RESUME
          </Link>
          <Link
            to="/contact#contact-form"
            className="col-span-2 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-center font-mono text-sm font-semibold text-zinc-200 transition hover:border-cyan-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
          >
            CONTACT_ME
          </Link>
        </div>
      </div>

      <Link
        to={`/projects/${naviProject.id}`}
        aria-label={`View ${naviProject.title}`}
        className="relative isolate block aspect-[4/3] overflow-hidden rounded-xl border border-cyan-800/60 bg-zinc-900 transition hover:border-cyan-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 lg:aspect-[4/5] lg:max-h-[28rem] lg:justify-self-end"
      >
        <img
          src="/projects/navi-homepage.webp"
          alt="A person seated in the N.A.V.I. Smart Wheelchair prototype"
          className="h-full w-full object-cover object-[center_40%] lg:object-center"
        />
        <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-zinc-950/95 px-4 py-3 text-sm font-medium text-zinc-100">
          {naviProject.title}
          <span aria-hidden="true" className="text-cyan-300">→</span>
        </span>
      </Link>
    </section>
  )
}

export default Hero

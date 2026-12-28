import HomepageSectionHeading from "./HomepageSectionHeading"

function About() {
  return (
    <section className="mx-auto w-full max-w-6xl">
      <HomepageSectionHeading label="OPERATOR_PROFILE" title="About Me" />

      <div className="mt-5 grid items-start gap-5 sm:mt-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] lg:gap-10">
        <div className="max-w-3xl space-y-4 text-base leading-relaxed text-zinc-300">
          <p className="text-zinc-100 sm:text-lg">
            I graduated from the University of Central Florida with a degree in Computer Engineering.
            I’m interested in embedded hardware, electronics prototyping, and
            hardware testing. I hope to pursue a master’s degree in Electrical Engineering.
          </p>

          <p>
            For my N.A.V.I. Smart Wheelchair senior design project, I worked on
            Raspberry Pi–ESP32 integration, wiring planning, and prototype testing.
            On my Interactive Desktop Aquarium, I’m assembling the electronics,
            checking connections with a multimeter, and designing a custom
            enclosure in Autodesk Fusion. I’m looking for an entry-level role
            where I can help build, debug, and test electronic systems.
          </p>
        </div>

        <dl className="grid divide-y divide-zinc-800 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:grid-cols-1 lg:divide-x-0 lg:divide-y">
          <div className="px-4 py-3.5">
            <dt className="font-mono text-xs tracking-widest text-zinc-400">FOCUS</dt>
            <dd className="mt-1 font-medium text-cyan-200">Embedded Hardware / Prototyping &amp; Test</dd>
          </div>
          <div className="px-4 py-3.5">
            <dt className="font-mono text-xs tracking-widest text-zinc-400">PROGRAM</dt>
            <dd className="mt-1 font-medium text-cyan-200">Computer Engineering · UCF</dd>
          </div>
          <div className="px-4 py-3.5">
            <dt className="font-mono text-xs tracking-widest text-zinc-400">STATUS</dt>
            <dd className="mt-1 font-medium text-cyan-200">Hardware Preferred · Open to Software</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}

export default About

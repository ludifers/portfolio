import HomepageSectionHeading from "./HomepageSectionHeading"

const skillGroups = [
  {
    title: "Hardware & Bench Testing",
    skills: ["Soldering", "Electronics Assembly", "Wiring", "Multimeter", "Bench Power Supply"],
  },
  {
    title: "Embedded Systems",
    skills: ["ESP32 / ESP32-S3", "Raspberry Pi", "Sensor Integration", "UART", "SPI", "I²C"],
  },
  {
    title: "Design & Simulation",
    skills: ["Autodesk Fusion", "3D-Printable Enclosure Design", "LTspice"],
  },
  {
    title: "Programming & Tools",
    skills: ["C/C++", "Python", "OpenCV", "Git", "GitHub"],
  },
]

function Skills() {
  return (
    <section className="mx-auto w-full max-w-6xl">
      <HomepageSectionHeading label="SYSTEM_CAPABILITIES" title="Skills" />

      <div className="mt-5 grid gap-3 sm:mt-6 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 sm:p-5"
          >
            <h3 className="text-sm font-semibold text-cyan-200">
              {group.title}
            </h3>

            <ul className="mt-3 flex flex-wrap gap-1.5">
              {group.skills.map((skill) => (
                <li
                  key={skill}
                  className="max-w-full rounded-md bg-zinc-900 px-2 py-1 text-sm text-zinc-300"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills

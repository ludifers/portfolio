import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

const reportRows = [
  ["OPERATOR", "Shaya Akbari"],
  ["PROGRAM", "Computer Engineering"],
  ["INSTITUTION", "University of Central Florida"],
  ["GRADUATION", "December 2026"],
  ["STATUS", "SEEKING JOB"],
  ["AVAILABILITY", "OPEN"],
];

const fieldClass = "w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-white placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none";
const labelClass = "mb-2 block font-mono text-xs font-medium tracking-wide text-zinc-300";

function Contact() {
  const { hash } = useLocation();
  const formRef = useRef(null);
  const resumeRef = useRef(null);
  const [formStatus, setFormStatus] = useState("idle");

  useEffect(() => {
    const card = resumeRef.current;
    if (hash !== "#resume-download" || !card) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pulse;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.9) return;
      observer.disconnect();
      const resting = { transform: "scale(1)", boxShadow: "0 0 0 0 rgb(34 211 238 / 0)" };
      const highlighted = {
        transform: reduceMotion ? "scale(1)" : "scale(1.05)",
        boxShadow: "0 0 0 4px rgb(34 211 238 / 0.35)",
      };
      pulse = card.animate(
        [
          { ...resting, easing: "ease-out" },
          { ...highlighted, offset: 1 / 6 },
          { ...highlighted, offset: 5 / 6, easing: "ease-in" },
          resting,
        ],
        { duration: 3000 }
      );
    }, { rootMargin: "-80px 0px 0px", threshold: 0.9 });
    observer.observe(card);

    return () => {
      observer.disconnect();
      pulse?.cancel();
    };
  }, [hash]);

  async function handleSubmit() {
    const form = formRef.current;
    if (!form || !form.reportValidity()) {
      return;
    }

    setFormStatus("sending");
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/mqpzgzlr", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Message failed to send");
      }

      form.reset();
      setFormStatus("success");
    } catch {
      setFormStatus("error");
    }
  }

  return (
    <main className="bg-black px-5 pb-12 pt-24 text-white sm:px-8 sm:pb-16 sm:pt-28">
      <div className="mx-auto max-w-6xl">
        <header className="rounded-3xl border border-cyan-900/60 bg-[radial-gradient(ellipse_at_top_right,#122a33,#0d141b_45%,#09090b_75%)] p-5 sm:p-8 lg:p-10">
          <p className="font-mono text-xs tracking-widest text-cyan-400">TERMINAL // CONTACT</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Get In Touch</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            I’m looking for entry-level hardware roles and am also open to
            software opportunities.
          </p>
        </header>

        <div className="mt-5 grid gap-4 sm:mt-6 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <section aria-labelledby="terminal-report" className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
            <h2 id="terminal-report" className="border-b border-zinc-800 px-5 py-4 font-mono text-xs font-semibold tracking-widest text-cyan-300 sm:px-6">
              SYSTEM_STATUS // REPORT
            </h2>
            <dl className="divide-y divide-zinc-800 px-5 sm:px-6">
              {reportRows.map(([label, value]) => (
                <div key={label} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3">
                  <dt className="font-mono text-xs tracking-wide text-zinc-400">{label}</dt>
                  <dd className="text-sm font-medium text-zinc-100">{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <div className="flex min-w-0 flex-col gap-4">
            <section aria-labelledby="terminal-links" className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
              <h2 id="terminal-links" className="border-b border-zinc-800 px-5 py-4 font-mono text-xs font-semibold tracking-widest text-cyan-300 sm:px-6">
                CONNECT // LINKS
              </h2>
              <ul className="divide-y divide-zinc-800 px-5 sm:px-6">
                <li>
                  <a
                    href="mailto:shaya.brz@gmail.com"
                    className="block break-words py-3 text-zinc-200 transition hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-cyan-400"
                  >
                    shaya.brz@gmail.com
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/ludifers"
                    target="_blank"
                    rel="noreferrer"
                    className="block py-3 text-zinc-200 transition hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-cyan-400"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/shaya-akbari-251630301/"
                    target="_blank"
                    rel="noreferrer"
                    className="block py-3 text-zinc-200 transition hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-cyan-400"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </section>

            <a
              ref={resumeRef}
              id="resume-download"
              href="/shay-akbari-resume.pdf"
              download
              className="flex min-h-16 grow items-center justify-center rounded-xl border border-cyan-800/70 bg-cyan-950/30 px-5 py-4 text-center font-mono text-base font-semibold text-cyan-200 transition hover:border-cyan-400 hover:bg-cyan-950/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 sm:px-6 sm:text-lg"
            >
              DOWNLOAD_RESUME.PDF
            </a>
          </div>
        </div>

        <section
          id="contact-form"
          aria-labelledby="terminal-form-heading"
          className="mt-6 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 sm:mt-8"
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-zinc-800 bg-zinc-900/70 px-5 py-4 sm:px-6">
            <div aria-hidden="true" className="flex gap-1.5">
              <span className="size-2.5 rounded-full bg-red-400"></span>
              <span className="size-2.5 rounded-full bg-amber-400"></span>
              <span className="size-2.5 rounded-full bg-emerald-400"></span>
            </div>
            <h2 id="terminal-form-heading" className="break-words font-mono text-xs text-cyan-200 sm:text-sm">
              guest@portfolio:~$ send-message
            </h2>
          </div>

          <form
            ref={formRef}
            onSubmit={(event) => event.preventDefault()}
            className="grid gap-4 p-5 sm:grid-cols-2 sm:gap-5 sm:p-6"
          >
            <input
              type="text"
              name="_gotcha"
              className="hidden"
              tabIndex="-1"
              autoComplete="off"
            />

            <div className="min-w-0">
              <label htmlFor="contact-name" className={labelClass}>NAME *</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="guest"
                required
                className={fieldClass}
              />
            </div>

            <div className="min-w-0">
              <label htmlFor="contact-email" className={labelClass}>EMAIL *</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="guest@company.com"
                required
                className={fieldClass}
              />
            </div>

            <div className="min-w-0 sm:col-span-2">
              <label htmlFor="contact-subject" className={labelClass}>SUBJECT *</label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                placeholder='--subject "Job Opportunity" '
                required
                className={fieldClass}
              />
            </div>

            <div className="min-w-0 sm:col-span-2">
              <label htmlFor="contact-message" className={labelClass}>MESSAGE *</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Type your message here..."
                required
                className={`h-36 resize-none ${fieldClass}`}
              />
            </div>

            <div className="sm:col-span-2">
              <button
                type="button"
                onClick={handleSubmit}
                disabled={formStatus === "sending"}
                className="w-full rounded-lg bg-cyan-300 px-5 py-3 font-mono text-sm font-semibold text-black transition hover:bg-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
              >
                {formStatus === "sending" ? "SENDING..." : "SEND_MESSAGE"}
              </button>

              {formStatus === "success" && (
                <p role="status" className="mt-4 font-semibold text-cyan-400">
                  MESSAGE_SENT // Thank you, your message was submitted
                  successfully.
                </p>
              )}

              {formStatus === "error" && (
                <p role="alert" className="mt-4 font-semibold text-red-400">
                  MESSAGE_FAILED // Please try again or email me directly.
                </p>
              )}
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}

export default Contact;

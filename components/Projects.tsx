import Image from "next/image";
import Reveal from "./Reveal";
import massTimes from "@/public/images/st-marys-mass-times.webp";
import { church, finalProject, otherProjects, projects } from "@/lib/content";

function ProjectLink({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="link mt-3 inline-block py-2">
      {children}
    </a>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="wrap py-12 md:py-16">
      <Reveal>
        <h2 className="text-head font-semibold tracking-[-0.02em]">Selected work</h2>
      </Reveal>

      <Reveal className="mt-8">
        <article
          id="final-project"
          className="grid gap-x-8 gap-y-10 rounded-2xl bg-panel p-6 sm:p-10 lg:grid-cols-12"
        >
          <div className="lg:col-span-6">
            <h3 className="text-lead font-semibold">{finalProject.title}</h3>
            <p className="text-muted">{finalProject.when}</p>
            <p className="mt-5 max-w-[54ch]">{finalProject.description}</p>
            <p className="mt-4 max-w-[54ch]">{finalProject.more}</p>
            <p className="mt-4 text-small text-muted">{finalProject.stack}</p>
            <ProjectLink href={finalProject.href}>Read the code</ProjectLink>
          </div>
          <figure className="flex flex-col justify-center lg:col-span-5 lg:col-start-8">
            <dl className="space-y-5">
              {finalProject.scores.map((s, i) => (
                <div key={s.name}>
                  <div className="flex justify-between font-medium">
                    <dt>{s.name}</dt>
                    <dd className="tabular-nums">{s.value.toFixed(2)}</dd>
                  </div>
                  <div aria-hidden className="mt-2 h-2 overflow-hidden rounded-full bg-[var(--track)]">
                    <div
                      className={`bar h-full rounded-full ${i === 0 ? "bg-accent" : "bg-muted"}`}
                      style={{ width: `${s.value * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </dl>
            <figcaption className="mt-6 text-small text-muted">
              R² score after 20 training rounds. Higher is better, and 1 is a
              perfect fit.
            </figcaption>
          </figure>
        </article>
      </Reveal>

      <div className="mt-14 grid gap-x-8 gap-y-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <article id="volunteer">
            <a
              href={church.href}
              target="_blank"
              rel="noreferrer"
              className="block overflow-hidden rounded-2xl bg-panel px-6 pt-6 sm:px-10 sm:pt-10"
            >
              <Image
                src={massTimes}
                alt="The Mass schedules page of the St. Mary’s Church website"
                sizes="(min-width: 1024px) 480px, 90vw"
                className="aspect-[5/4] w-full rounded-t-lg object-cover object-top"
              />
            </a>
            <h3 className="mt-6 text-lead font-semibold">{church.title}</h3>
            <p className="text-muted">{church.when}</p>
            <p className="mt-3 max-w-[54ch]">{church.description}</p>
            <p className="mt-3 text-small text-muted">{church.stack}</p>
            <ProjectLink href={church.href}>Visit the site</ProjectLink>
          </article>
        </Reveal>

        <div className="space-y-11 lg:col-span-5 lg:col-start-8">
          {projects.map((p) => (
            <Reveal key={p.title}>
              <article>
                <h3 className="text-lead font-semibold">{p.title}</h3>
                <p className="text-muted">{p.when}</p>
                <p className="mt-3 max-w-[54ch]">{p.description}</p>
                <p className="mt-3 text-small text-muted">{p.stack}</p>
                {p.href && <ProjectLink href={p.href}>See the code</ProjectLink>}
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal className="mt-20">
        <h2 className="text-head font-semibold tracking-[-0.02em]">More projects</h2>
        <ul className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {otherProjects.map((p) => (
            <li key={p.title}>
              <h3 className="font-semibold">{p.title}</h3>
              <p className="mt-1">{p.body}</p>
              <p className="mt-2 text-small text-muted">
                {p.when}. {p.stack}.
              </p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

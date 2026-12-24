import { EMAIL, GITHUB, LINKEDIN, facts } from "@/lib/content";

export default function Hero() {
  return (
    <section id="top" className="wrap pb-14 pt-16 md:pb-20 md:pt-28">
      <div className="grid items-end gap-x-8 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h1 className="text-title font-medium tracking-[-0.03em]">
            <span className="block">Jeremy Perera</span>
            <span className="block text-muted">Software engineer at IFS</span>
          </h1>
          <p className="mt-6 max-w-[46ch] text-lead">
            I work on web, backend and machine learning, and I hold a First
            Class Honours degree in Software Engineering.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
            <a href={`mailto:${EMAIL}`} className="btn">
              Email me
            </a>
            <a href={GITHUB} target="_blank" rel="noreferrer" className="link py-2.5">
              GitHub
            </a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer" className="link py-2.5">
              LinkedIn
            </a>
          </div>
        </div>
        <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:col-span-4 lg:col-start-9 lg:grid-cols-1">
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="text-small text-muted">{f.label}</dt>
              <dd className="font-medium">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

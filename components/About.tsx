import { outside } from "@/lib/content";

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="wrap grid gap-x-16 gap-y-10 pt-16 md:pt-24 lg:grid-cols-[5fr_7fr]"
    >
      <div>
        <h2 id="about-title" className="text-head font-bold tracking-[-0.01em]">
          Outside work
        </h2>
        <p className="mt-5 max-w-[42ch] text-lead">
          I’ve spent years debating competitively, and it taught me to talk
          things through with the people I work with. In code, I care about
          clean architecture, readability and small details.
        </p>
      </div>
      <dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:pt-1.5">
        {outside.map((o) => (
          <div key={o.title}>
            <dt className="font-semibold">{o.title}</dt>
            <dd className="mt-1 text-small text-muted">{o.body}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

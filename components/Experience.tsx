import { education, roles } from "@/lib/content";

export default function Experience() {
  return (
    <section
      id="experience"
      aria-label="Experience and education"
      className="wrap grid gap-x-16 gap-y-14 pt-16 md:pt-24 lg:grid-cols-[7fr_5fr]"
    >
      <div>
        <h2 className="text-head font-bold tracking-[-0.01em]">Experience</h2>
        <div className="mt-6 space-y-10">
          {roles.map((r) => (
            <article key={r.company}>
              <h3 className="text-lead font-bold">
                {r.title}, {r.company}
              </h3>
              <p className="text-small text-muted">
                {r.period}, {r.location}
              </p>
              <div className="mt-3 max-w-[58ch] space-y-1.5">
                {r.points.map((point) => (
                  <p key={point}>{point}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
      <div id="education">
        <h2 className="text-head font-bold tracking-[-0.01em]">Education</h2>
        <div className="mt-6 space-y-10">
          {education.map((e) => (
            <article key={e.title}>
              <h3 className="text-lead font-bold">{e.title}</h3>
              <p className="font-medium">{e.result}</p>
              <p className="mt-2 max-w-[46ch] text-small text-muted">{e.place}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import Section from "./Section";
import { roles } from "@/lib/content";

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="space-y-12">
        {roles.map((r) => (
          <article key={r.company}>
            <h3 className="text-lead font-semibold">
              {r.title}, {r.company}
            </h3>
            <p className="text-muted">
              {r.period}. {r.location}.
            </p>
            <ul className="mt-4 max-w-[62ch] space-y-2">
              {r.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}

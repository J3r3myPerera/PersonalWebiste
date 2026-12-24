import Section from "./Section";
import { skills } from "@/lib/content";

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
        {skills.map((s) => (
          <div key={s.title}>
            <dt className="font-semibold">{s.title}</dt>
            <dd className="mt-1 max-w-[44ch]">{s.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

import Section from "./Section";
import { education, outside } from "@/lib/content";

export default function Education() {
  return (
    <>
      <Section id="education" title="Education">
        <div className="space-y-10">
          {education.map((e, i) => (
            <article key={e.title}>
              <h3 className="text-lead font-semibold">{e.title}</h3>
              <p className={i === 0 ? "font-medium text-accent" : "text-muted"}>{e.result}</p>
              <p className="mt-2 max-w-[62ch]">{e.place}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section id="outside-work" title="Outside work">
        <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
          {outside.map((o) => (
            <article key={o.title}>
              <h3 className="font-semibold">{o.title}</h3>
              <p className="mt-1 max-w-[44ch]">{o.body}</p>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}

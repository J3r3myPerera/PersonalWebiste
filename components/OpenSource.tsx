import Section from "./Section";
import { contributions } from "@/lib/content";

export default function OpenSource() {
  return (
    <Section id="opensource" title="Open source">
      <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
        {contributions.map((c) => (
          <li key={c.repo}>
            <h3 className="break-words">
              <a href={c.href} target="_blank" rel="noreferrer" className="link">
                {c.repo}
              </a>
            </h3>
            <p className="mt-2 text-muted">{c.fact}</p>
            <p className="mt-2 max-w-[44ch]">{c.body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

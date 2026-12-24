"use client";

import { flushSync } from "react-dom";
import { useWorkFilter } from "./WorkFilter";
import { matches, projects, skills } from "@/lib/content";

export default function Skills() {
  const { setTag } = useWorkFilter();

  const show = (tag: string) => {
    // Render the filtered table first, so the page scrolls to where it ends up.
    flushSync(() => setTag(tag));
    const work = document.getElementById("work");
    work?.querySelector<HTMLElement>('[aria-pressed="true"]')?.focus({ preventScroll: true });
    work?.scrollIntoView();
  };

  return (
    <section id="skills" aria-labelledby="skills-title" className="wrap pt-16 md:pt-20">
      <h2 id="skills-title" className="text-head font-bold tracking-[-0.01em]">
        Skills
      </h2>
      <p className="mt-1 text-muted">Pick a blue one to see the projects I used it in.</p>
      <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-8 sm:gap-x-10 lg:grid-cols-4">
        {skills.map((group) => (
          <div key={group.title}>
            <dt className="font-semibold">{group.title}</dt>
            <dd className="mt-2">
              <ul>
                {group.items.map((item) => (
                  <li key={item}>
                    {projects.some((p) => matches(p, item)) ? (
                      <button
                        type="button"
                        onClick={() => show(item)}
                        className="link py-0.5 text-left"
                      >
                        {item}
                      </button>
                    ) : (
                      <span className="inline-block py-0.5">{item}</span>
                    )}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

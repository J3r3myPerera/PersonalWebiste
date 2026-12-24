import type { ReactNode } from "react";
import Reveal from "./Reveal";

/** Heading on the left, content on the right; stacked on small screens. */
export default function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="wrap py-12 md:py-16">
      <Reveal className="grid gap-x-8 gap-y-7 md:grid-cols-12">
        <h2 className="text-head font-semibold tracking-[-0.02em] md:col-span-4">{title}</h2>
        <div className="md:col-span-8">{children}</div>
      </Reveal>
    </section>
  );
}

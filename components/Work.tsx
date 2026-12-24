"use client";

import Image from "next/image";
import { useState } from "react";
import TrainingChart from "./TrainingChart";
import { useWorkFilter } from "./WorkFilter";
import massTimes from "@/public/images/st-marys-mass-times.webp";
import { baseFilters, matches, projects, type Project } from "@/lib/content";

function Filters() {
  const { tag, setTag } = useWorkFilter();
  const tags = tag && !baseFilters.includes(tag) ? [...baseFilters, tag] : baseFilters;
  const options = [
    { label: "All", value: null, count: projects.length },
    ...tags.map((t) => ({
      label: t,
      value: t,
      count: projects.filter((p) => matches(p, t)).length,
    })),
  ];

  return (
    <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-x-5 sm:gap-x-6">
      {options.map((o) => (
        <button
          key={o.label}
          type="button"
          aria-pressed={tag === o.value}
          onClick={() => setTag(o.value)}
          className="min-h-[44px] border-b-2 border-transparent text-small font-medium text-muted transition-colors duration-200 hover:text-ink aria-pressed:border-accent aria-pressed:text-ink"
        >
          {o.label} <span className="tabular-nums text-muted">{o.count}</span>
        </button>
      ))}
    </div>
  );
}

function Details({ project: p }: { project: Project }) {
  return (
    <div className="grid gap-x-12 gap-y-8 px-5 pb-9 pt-2 sm:px-7 lg:grid-cols-12">
      <div className={p.visual ? "lg:col-span-5" : "lg:col-span-7"}>
        <div className="max-w-[58ch] space-y-4">
          {p.body.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
        <p className="mt-5 text-small text-muted">
          {[p.role, p.when].filter(Boolean).join(", ")}
          <br />
          {p.stack.join(", ")}
        </p>
        {p.link && (
          <a
            href={p.link.href}
            target="_blank"
            rel="noreferrer"
            className="link mt-3 inline-block py-2"
          >
            {p.link.label}
            <span className="sr-only"> for {p.title}</span>
          </a>
        )}
      </div>
      {p.visual === "training" && (
        <div className="min-w-0 lg:col-span-7">
          <TrainingChart />
        </div>
      )}
      {p.visual === "church" && (
        <div className="lg:col-span-7">
          <Image
            src={massTimes}
            alt="The Mass schedules page of the St. Mary’s Church website"
            sizes="(min-width: 1024px) 600px, 90vw"
            className="aspect-[16/10] w-full rounded-md object-cover object-top ring-1 ring-line"
          />
        </div>
      )}
    </div>
  );
}

function Row({
  project: p,
  open,
  onToggle,
}: {
  project: Project;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <li className="border-t border-line">
      <h3 className="font-sans">
        <button
          type="button"
          id={`${p.id}-button`}
          aria-expanded={open}
          aria-controls={`${p.id}-details`}
          onClick={onToggle}
          className="work-grid group w-full py-4 text-left transition-colors duration-200 hover:bg-hover focus-visible:-outline-offset-2"
        >
          <span className="font-semibold transition-colors duration-200 [text-wrap:wrap] group-hover:text-accent">
            {p.title}
          </span>
          <span className="order-last col-span-3 mt-1 text-small text-muted lg:order-none lg:col-span-1 lg:mt-0">
            {p.summary}
          </span>
          <span className="hidden text-small text-muted lg:block">
            {p.stack.slice(0, 3).join(", ")}
          </span>
          <span className="text-right text-small tabular-nums text-muted">{p.year}</span>
          <svg
            aria-hidden
            viewBox="0 0 16 16"
            className="mt-1 h-4 w-4 self-start justify-self-end stroke-current text-muted transition-colors duration-200 group-hover:text-accent"
            strokeWidth="1.75"
            fill="none"
          >
            <path d="M2 8h12" />
            <path
              d="M8 2v12"
              className={`origin-center transition-transform duration-300 ${open ? "scale-y-0" : ""}`}
            />
          </svg>
        </button>
      </h3>
      <div
        id={`${p.id}-details`}
        role="region"
        aria-labelledby={`${p.id}-button`}
        data-open={open}
        className="drawer"
      >
        <div className="min-h-0 overflow-hidden">
          <Details project={p} />
        </div>
      </div>
    </li>
  );
}

export default function Work() {
  const { tag } = useWorkFilter();
  const [open, setOpen] = useState<string[]>([projects[0].id]);
  const visible = tag ? projects.filter((p) => matches(p, tag)) : projects;

  const toggle = (id: string) =>
    setOpen((ids) => (ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id]));

  return (
    <section id="work" aria-labelledby="work-title" className="wrap">
      <div className="sheet overflow-hidden">
        <div className="flex flex-wrap items-end justify-between gap-x-10 px-5 pt-5 sm:px-7">
          <h2 id="work-title" className="pb-2 text-head font-bold tracking-[-0.01em]">
            Work
          </h2>
          <Filters />
        </div>
        <ul>
          {visible.map((p) => (
            <Row key={p.id} project={p} open={open.includes(p.id)} onToggle={() => toggle(p.id)} />
          ))}
        </ul>
        <p role="status" className="sr-only">
          {tag ? `${visible.length} projects shown for ${tag}` : ""}
        </p>
      </div>
    </section>
  );
}

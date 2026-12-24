import { GITHUB, LINKEDIN } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="wrap mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-8 text-small text-muted">
      <p>© {new Date().getFullYear()} Jeremy Perera</p>
      <ul className="flex gap-7">
        {[
          { href: GITHUB, label: "GitHub" },
          { href: LINKEDIN, label: "LinkedIn" },
          { href: "#top", label: "Back to top" },
        ].map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              {...(l.href.startsWith("#") ? {} : { target: "_blank", rel: "noreferrer" })}
              className="flex min-h-[44px] items-center transition-colors duration-200 hover:text-ink"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}

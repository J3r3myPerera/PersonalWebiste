import { EMAIL, GITHUB, LINKEDIN } from "@/lib/content";

export default function Intro() {
  return (
    <section id="top" className="wrap pb-10 pt-6 md:pb-12 md:pt-12">
      <h1 className="max-w-[25ch] text-title font-bold tracking-[-0.02em]">
        I’m Jeremy Perera, a software engineer and researcher in Colombo.
      </h1>
      <p className="mt-4 max-w-[56ch] text-lead text-muted">
        I work at IFS, and most of what I build is web, backend or machine
        learning. I have a First Class Honours degree in Software Engineering,
        and I’ve had code merged into Hugging Face Transformers and Prefect.
      </p>
      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
        <a href={`mailto:${EMAIL}`} className="btn">
          Email me
        </a>
        <a href={GITHUB} target="_blank" rel="noreferrer" className="link py-2.5">
          GitHub
        </a>
        <a href={LINKEDIN} target="_blank" rel="noreferrer" className="link py-2.5">
          LinkedIn
        </a>
      </div>
    </section>
  );
}

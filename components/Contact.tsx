import CopyEmail from "./CopyEmail";
import { EMAIL } from "@/lib/content";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="wrap pt-16 md:pt-24">
      <div className="sheet flex flex-wrap items-center justify-between gap-x-12 gap-y-6 px-5 py-8 sm:px-7 sm:py-10">
        <div>
          <h2 id="contact-title" className="text-head font-bold tracking-[-0.01em]">
            Contact
          </h2>
          <p className="mt-2 max-w-[48ch] text-lead text-muted">
            Email me about a job or a project, or just to talk about debating or coffee.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <a href={`mailto:${EMAIL}`} className="btn">
            {EMAIL}
          </a>
          <CopyEmail />
        </div>
      </div>
    </section>
  );
}

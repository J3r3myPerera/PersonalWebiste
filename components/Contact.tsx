import Section from "./Section";
import { EMAIL } from "@/lib/content";

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="max-w-[50ch] text-lead">
        Write to me about a role, a project, debating or coffee. Email is the
        quickest way to reach me.
      </p>
      <a href={`mailto:${EMAIL}`} className="btn mt-7">
        {EMAIL}
      </a>
    </Section>
  );
}

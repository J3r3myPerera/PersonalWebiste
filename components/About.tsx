import Section from "./Section";

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="max-w-[62ch] space-y-5 text-lead">
        <p>
          I have finished my BEng (Hons) in Software Engineering and graduated
          with First Class Honours. I studied at the Informatics Institute of
          Technology in Colombo, affiliated with the University of Westminster,
          and spent the later part of the degree working at IFS.
        </p>
        <p>
          I care about clean architecture, readable code and the small details
          that make software feel solid. Years of debating taught me that good
          work is mostly a conversation.
        </p>
      </div>
    </Section>
  );
}

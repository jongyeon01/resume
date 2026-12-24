import Section from "./Section";
import { aboutParagraphs } from "@/data/about";

export default function About() {
  return (
    <Section title="About">
      <div className="about">
        {aboutParagraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Section>
  );
}

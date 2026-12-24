import Section from "./Section";
import { aboutParagraphs } from "@/data/about";
import { renderAccent } from "@/lib/accent";

export default function About() {
  return (
    <Section title="About">
      <div className="about">
        {aboutParagraphs.map((paragraph) => (
          <p key={paragraph}>{renderAccent(paragraph)}</p>
        ))}
      </div>
    </Section>
  );
}

import Row from "./Row";
import Section from "./Section";
import { education } from "@/data/education";

export default function Education() {
  return (
    <Section title="Education">
      {education.map((edu) => (
        <Row key={edu.school} period={edu.period}>
          <h3 className="minor">{edu.school}</h3>
          <p className="sub">{edu.degree}</p>
        </Row>
      ))}
    </Section>
  );
}

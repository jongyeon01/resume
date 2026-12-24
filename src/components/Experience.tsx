import Row, { Points, Tech } from "./Row";
import Section from "./Section";
import { experiences } from "@/data/experiences";

export default function Experience() {
  return (
    <Section title="Experience">
      {experiences.map((exp) => (
        <Row key={exp.company} period={exp.period} note={exp.employmentType}>
          <h3>{exp.company}</h3>
          <p className="sub">
            {[exp.jobFunction, exp.position].filter(Boolean).join(" · ")}
          </p>
          {exp.achievements.map((item) => (
            <section key={item.title} className="achievement">
              <h4>{item.title}</h4>
              {/* 성과가 하나면 재직 기간과 같아 되풀이하지 않는다 */}
              {exp.achievements.length > 1 && (
                <p className="sub">{item.period}</p>
              )}
              {item.role && <p className="sub">{item.role}</p>}
              <Tech items={item.skills} />
              <Points items={item.description} />
            </section>
          ))}
        </Row>
      ))}
    </Section>
  );
}

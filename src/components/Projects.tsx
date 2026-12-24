import EditorialLink from "./EditorialLink";
import Row, { Points, Tech } from "./Row";
import Section from "./Section";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { renderAccent } from "@/lib/accent";

export default function Projects() {
  const portfolio = profile.contacts.find((c) => c.label === "Portfolio")?.href;

  return (
    <Section title="Projects">
      {projects.map((project) => (
        <Row key={project.title} period={project.period}>
          <h3>{project.title}</h3>
          {project.highlight && <p>{project.highlight}</p>}
          {project.value && (
            <p className="value">{renderAccent(project.value)}</p>
          )}
          <Tech items={project.skills} />
          <Points items={project.description} />
          <Points items={project.achievements} />
        </Row>
      ))}
      {portfolio && (
        <p className="more">
          <EditorialLink href={portfolio}>포트폴리오에서 더 보기</EditorialLink>
        </p>
      )}
    </Section>
  );
}

import Section from "./Section";
import { skillCategories } from "@/data/skills";

export default function Skills() {
  return (
    <Section title="Skills">
      <dl className="skills">
        {skillCategories.map(({ category, items }) => (
          <div key={category}>
            <dt>{category}</dt>
            <dd>
              {[...items]
                .sort((a, b) => b.level - a.level)
                .map(({ name, level }, i) => (
                  <span key={name}>
                    {i > 0 && ", "}
                    {/* 숙련도는 글자 굵기로만 보인다 */}
                    <span className={level === 3 ? "font-bold" : undefined}>
                      {name}
                    </span>
                  </span>
                ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

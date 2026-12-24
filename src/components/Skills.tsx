import Section from "./Section";
import { skillCategories, type SkillLevel } from "@/data/skills";

/** 숙련도는 글자 위계로만 보인다. 주력은 굵게, 학습 중은 흐리게 */
const levelClass: Record<SkillLevel, string | undefined> = {
  3: "font-bold",
  2: undefined,
  1: "text-text-muted",
};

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
                    <span className={levelClass[level]}>{name}</span>
                  </span>
                ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

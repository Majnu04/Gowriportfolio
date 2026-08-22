import { SkillDataProvider } from "@/components/sub/skill-data-provider";
import { SkillText } from "@/components/sub/skill-text";

import { SKILL_CATEGORIES } from "@/constants";

export const Skills = () => {
  return (
    <section
      id="skills"
      style={{ transform: "scale(0.9)" }}
      className="flex flex-col items-center justify-center gap-3 h-full relative overflow-hidden py-20"
    >
      <SkillText />

      {SKILL_CATEGORIES.map(({ category, skills }) => (
        <div key={category} className="flex flex-col items-center w-full">
          <h3 className="text-[15px] font-semibold uppercase tracking-widest Welcome-text mt-6 mb-2">
            {category}
          </h3>
          <div className="flex flex-row justify-around flex-wrap gap-5 items-center">
            {skills.map((skill, i) => (
              <SkillDataProvider
                key={skill.name}
                src={"image" in skill ? skill.image : undefined}
                name={skill.name}
                width={"width" in skill ? skill.width : undefined}
                height={"height" in skill ? skill.height : undefined}
                index={i}
              />
            ))}
          </div>
        </div>
      ))}

      <div className="w-full h-full absolute">
        <div className="w-full h-full z-[-10] opacity-30 absolute flex items-center justify-center bg-cover">
          <video
            className="w-full h-auto"
            preload="false"
            playsInline
            loop
            muted
            autoPlay
          >
            <source src="/videos/skills-bg.webm" type="video/webm" />
          </video>
        </div>
      </div>
    </section>
  );
};

import { Icon } from "@/components/icons";
import { Section } from "@/components/layout/Section";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { skillGroups, skillsSection } from "@/data/portfolio";

export function Skills() {
  return (
    <Section id="skills" title={skillsSection.title} lede={skillsSection.lede}>
      <div className="grid gap-10 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-14">
        {skillGroups.map((group, index) => (
          <Reveal key={group.title} as="div" delay={index * 0.05}>
            <h3 className="type-heading text-xl text-text">{group.title}</h3>
            <p className="mt-1.5 text-[0.95rem] text-muted">{group.description}</p>
            <Reveal as="ul" className="mt-5 flex flex-wrap gap-2.5" staggerChildren={0.05} delay={0.1}>
              {group.skills.map((skill) => (
                <RevealItem
                  key={skill.name}
                  as="li"
                  className="glass group inline-flex items-center gap-2.5 rounded-full py-2 pr-4 pl-3 text-[0.95rem] font-medium text-text transition-[border-color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:border-white/18 hover:bg-white/[0.07]"
                >
                  <Icon
                    name={skill.icon}
                    className="size-[18px] text-muted transition-colors duration-300 group-hover:text-honey"
                  />
                  {skill.name}
                </RevealItem>
              ))}
            </Reveal>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}


import { Badge } from '@/components/ui/badge';
import type { Skill } from '@/lib/data';
import { Section } from '@/app/page';

export const SkillsSection = ({ skills }: { skills: Skill[] }) => {
    return (
        <Section id="skills" title="My Skills">
            <div className="flex flex-wrap justify-center gap-4">
                {skills.map((skill) => (
                    <Badge
                        key={skill.id}
                        variant="default"
                        className="px-6 py-3 text-lg cursor-pointer transition-all duration-300 bg-accent text-accent-foreground hover:bg-accent/90 interactive-glow"
                    >
                        {skill.name}
                    </Badge>
                ))}
            </div>
        </Section>
    );
};

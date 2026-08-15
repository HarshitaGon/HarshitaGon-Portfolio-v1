import { cn } from "@/lib/utils";

import type { Skill } from "../data/profile";

type SkillListProps = {
  skills: Skill[];
};

export function SkillList({ skills }: SkillListProps) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {skills.map((skill) => {
        const Icon = skill.icon;

        return (
          <span
            key={skill.label}
            className="inline-flex min-h-5 items-center gap-1.5 rounded-sm border border-border bg-card px-2 py-0.5 font-mono text-[10px] uppercase text-muted-foreground shadow-[0_8px_24px_rgb(0_0_0/0.03)] dark:shadow-none"
          >
            <Icon className={cn("size-3", skill.accent)} aria-hidden="true" />
            {skill.label}
          </span>
        );
      })}
    </div>
  );
}

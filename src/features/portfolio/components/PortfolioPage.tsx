import { ThemeToggle } from "@/components/design-system/ThemeToggle";

import { profile } from "../data/profile";
import { ActivitySection } from "./ActivitySection";
import { ContactSection } from "./ContactSection";
import { ProfileHero } from "./ProfileHero";
import { ProjectGrid } from "./ProjectGrid";
import { SectionHeader } from "./SectionHeader";
import { SiteFooter } from "./SiteFooter";
import { SkillList } from "./SkillList";
import { TerminalIntro } from "./TerminalIntro";
import { TimelineList, type TimelineItem } from "./TimelineList";
import { WritingList } from "./WritingList";

const experienceItems = profile.experience.map<TimelineItem>((item) => ({
  details: item.details,
  logoClassName: item.logoClassName,
  mark: item.mark,
  period: item.period,
  subtitle: item.role,
  title: item.company,
}));

const educationItems = profile.education.map<TimelineItem>((item) => ({
  logoClassName: item.logoClassName,
  mark: item.mark,
  period: item.period,
  subtitle: item.degree,
  title: item.school,
}));

export function PortfolioPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[var(--portfolio-shell)] px-0 text-foreground md:px-6">
      <section className="relative mx-auto min-h-screen w-full max-w-[952px] border-x border-border bg-background px-4 pb-7 pt-12 shadow-[0_0_80px_rgb(0_0_0/0.04)] min-[375px]:px-5 sm:px-9 md:px-12 lg:px-9 dark:shadow-[0_0_90px_rgb(0_0_0/0.28)]">
        <ThemeToggle />

        <ProfileHero
          location={profile.location}
          name={profile.name}
          socials={profile.socials}
          status={profile.status}
        />

        <TerminalIntro
          about={profile.about}
          location={profile.location}
          name={profile.name}
          projects={profile.projects.map((project) => ({
            description: project.description,
            href: project.caseStudyHref,
            name: project.name,
            techStack: project.techStack,
          }))}
          skills={profile.stack.map((skill) => skill.label)}
          socials={profile.socials}
          status={profile.status}
        />

        <div className="mt-16 space-y-10">
          <section className="space-y-6" aria-labelledby="about-heading">
            <SectionHeader id="about-heading" label="About" />
            <div className="space-y-5 break-words font-mono text-xs leading-7 text-muted-foreground">
              {profile.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section className="space-y-4" aria-labelledby="stack-heading">
            <SectionHeader id="stack-heading" label="Tech I work with" />
            <SkillList skills={profile.stack} />
          </section>

          <section className="space-y-5" aria-labelledby="experience-heading">
            <SectionHeader id="experience-heading" label="Experience" />
            <TimelineList items={experienceItems} />
          </section>

          <section className="space-y-5" aria-labelledby="education-heading">
            <SectionHeader id="education-heading" label="Education" />
            <TimelineList items={educationItems} />
          </section>

          <section className="space-y-5" aria-labelledby="projects-heading">
            <SectionHeader id="projects-heading" label="Projects" />
            <ProjectGrid projects={profile.projects} />
          </section>

          <section className="space-y-5" aria-labelledby="activity-heading">
            <SectionHeader id="activity-heading" label="Activity" />
            <ActivitySection githubActivities={profile.githubActivities} />
          </section>

          <section className="space-y-5" aria-labelledby="writings-heading">
            <SectionHeader id="writings-heading" label="Writings" />
            <WritingList writings={profile.writings} />
          </section>

          <ContactSection socials={profile.socials} />
        </div>

        <SiteFooter
          location={profile.location}
          name={profile.name}
          socials={profile.socials}
        />
      </section>
    </main>
  );
}

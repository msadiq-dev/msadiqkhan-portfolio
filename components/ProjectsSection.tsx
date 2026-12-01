import { Grid } from "@/components/Grid";
import { ProjectCard } from "@/components/ProjectCard";
import { Section } from "@/components/Section";
import { projects } from "@/data/projects";
import { getProjectScreenshots } from "@/lib/projects";

export function ProjectsSection() {
  return (
    <Section id="projects" label="Selected Work" title="Projects">
      <Grid variant="projects">
        {projects.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            screenshots={getProjectScreenshots(project.slug)}
          />
        ))}
      </Grid>
    </Section>
  );
}

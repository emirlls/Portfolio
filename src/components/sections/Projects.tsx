import { projects } from "../../content/projects";
import { ui } from "../../content/ui";
import { useLanguage } from "../../i18n/LanguageContext";
import { ProjectCard } from "../projects/ProjectCard";
import { Section } from "../ui/Section";
import "./Projects.css";

export function Projects() {
    const { t } = useLanguage();

    return (
        <Section id="projects" title={t(ui.sections.projects)}>
            <p className="projects__intro">{t(ui.projects.intro)}</p>
            <div className="projects">
                {projects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>
        </Section>
    );
}

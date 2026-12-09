import { useState } from "react";
import type { Project } from "../../content/types";
import { ui } from "../../content/ui";
import { useLanguage } from "../../i18n/LanguageContext";
import { LockIcon } from "../ui/icons";
import { TagList } from "../ui/TagList";
import { ProjectCover } from "./ProjectCover";
import { ScreenshotLightbox } from "./ScreenshotLightbox";
import { ScreenshotStrip } from "./ScreenshotStrip";
import "./ProjectCard.css";

export function ProjectCard({ project }: { project: Project }) {
    const { t } = useLanguage();
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const hasScreenshots = project.screenshots.length > 0;
    const className = project.featured ? "project project--featured" : "project";

    return (
        <article className={className}>
            <ProjectCover project={project} onOpen={() => setOpenIndex(0)} />

            <div className="project__body">
                <div className="project__heading">
                    <h3 className="project__name">{project.name}</h3>
                    <p className="project__summary">{t(project.summary)}</p>
                </div>
                <p className="project__desc">{t(project.description)}</p>
                <TagList items={project.stack} size="small" />

                <div className="project__links">
                    {project.links.length > 0 ? (
                        project.links.map((link) => (
                            <a
                                key={link.href}
                                className="link"
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {t(link.label)}
                            </a>
                        ))
                    ) : (
                        <span className="project__private">
                            <LockIcon width="14" height="14" />
                            {t(ui.projects.privateRepo)}
                        </span>
                    )}
                </div>
            </div>

            {hasScreenshots && project.screenshots.length > 1 && (
                <ScreenshotStrip project={project} onOpen={setOpenIndex} />
            )}

            {hasScreenshots && openIndex !== null && (
                <ScreenshotLightbox
                    project={project}
                    initialIndex={openIndex}
                    onClose={() => setOpenIndex(null)}
                />
            )}
        </article>
    );
}

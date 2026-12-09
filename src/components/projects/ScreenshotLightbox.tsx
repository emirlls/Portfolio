import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import type { Project } from "../../content/types";
import { ui } from "../../content/ui";
import { useLanguage } from "../../i18n/LanguageContext";
import { screenshotUrl } from "../../lib/asset";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from "../ui/icons";
import "./ScreenshotLightbox.css";

interface ScreenshotLightboxProps {
    project: Project;
    initialIndex: number;
    onClose: () => void;
}

/** A modal viewer for a project's screenshots, built on the native <dialog>. */
export function ScreenshotLightbox({ project, initialIndex, onClose }: ScreenshotLightboxProps) {
    const { t } = useLanguage();
    const dialog = useRef<HTMLDialogElement>(null);
    const [index, setIndex] = useState(initialIndex);

    const { screenshots } = project;
    const shot = screenshots[index];
    const count = screenshots.length;

    useEffect(() => {
        const element = dialog.current;
        // No close() on cleanup: removing the element ends the modal, and a
        // close event here would unmount the viewer under StrictMode.
        if (element && !element.open) element.showModal();
    }, []);

    const step = (delta: number) => setIndex((current) => (current + delta + count) % count);

    const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
        if (event.key === "ArrowRight") step(1);
        if (event.key === "ArrowLeft") step(-1);
    };

    // A click on the backdrop lands on the <dialog> element itself.
    const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
        if (event.target === event.currentTarget) dialog.current?.close();
    };

    return (
        <dialog
            ref={dialog}
            className="lightbox"
            aria-label={project.name}
            onClose={onClose}
            onKeyDown={handleKeyDown}
            onClick={handleClick}
        >
            <div className="lightbox__frame">
                <header className="lightbox__header">
                    <p className="lightbox__title">
                        <strong>{project.name}</strong> {t(shot.caption)}
                    </p>
                    <span className="lightbox__count">
                        {index + 1} / {count}
                    </span>
                    <button
                        className="icon-button lightbox__close"
                        type="button"
                        aria-label={t(ui.gallery.close)}
                        onClick={() => dialog.current?.close()}
                    >
                        <CloseIcon />
                    </button>
                </header>

                <img
                    className="lightbox__image"
                    src={screenshotUrl(project.id, shot.file)}
                    alt={`${project.name}: ${t(shot.caption)}`}
                    width="1600"
                    height="1000"
                />

                {count > 1 && (
                    <div className="lightbox__nav">
                        <button
                            className="icon-button"
                            type="button"
                            aria-label={t(ui.gallery.previous)}
                            onClick={() => step(-1)}
                        >
                            <ChevronLeftIcon />
                        </button>
                        <button
                            className="icon-button"
                            type="button"
                            aria-label={t(ui.gallery.next)}
                            onClick={() => step(1)}
                        >
                            <ChevronRightIcon />
                        </button>
                    </div>
                )}
            </div>
        </dialog>
    );
}

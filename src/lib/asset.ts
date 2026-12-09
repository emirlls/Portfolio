/** Resolves a file in public/ against the site's base path (/Portfolio/ on GitHub Pages). */
export function asset(path: string): string {
    return `${import.meta.env.BASE_URL}${path}`;
}

export function screenshotUrl(projectId: string, file: string, size: "full" | "thumb" = "full"): string {
    const suffix = size === "thumb" ? "-thumb" : "";
    return asset(`images/projects/${projectId}/${file}${suffix}.webp`);
}

import { useEffect, useState } from "react";

/**
 * Returns the id of the section crossing the middle of the viewport, or null
 * when none of them is (for example while the hero is in view).
 */
export function useActiveSection(sectionIds: readonly string[], heroId = "top"): string | null {
    const [active, setActive] = useState<string | null>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries.find((entry) => entry.isIntersecting);
                if (visible) setActive(sectionIds.includes(visible.target.id) ? visible.target.id : null);
            },
            { rootMargin: "-45% 0px -50% 0px" }
        );

        [heroId, ...sectionIds]
            .map((id) => document.getElementById(id))
            .forEach((element) => element && observer.observe(element));

        return () => observer.disconnect();
    }, [sectionIds, heroId]);

    return active;
}

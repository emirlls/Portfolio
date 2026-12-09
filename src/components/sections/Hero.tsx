import { profile } from "../../content/profile";
import { ui } from "../../content/ui";
import { useLanguage } from "../../i18n/LanguageContext";
import { asset } from "../../lib/asset";
import "./Hero.css";

export function Hero() {
    const { t } = useLanguage();

    return (
        <section className="hero container" id="top">
            <div className="hero__intro">
                <p className="hero__role">{t(profile.role)}</p>
                <h1 className="hero__name">{profile.name}</h1>
                <p className="hero__pitch">{t(profile.pitch)}</p>
                <div className="hero__actions">
                    <a className="button button--primary" href="#projects">
                        {t(ui.hero.seeProjects)}
                    </a>
                    <a className="button button--ghost" href={`mailto:${profile.email}`}>
                        {t(ui.hero.sendEmail)}
                    </a>
                </div>
            </div>

            <div className="hero__portrait">
                <img
                    src={asset(profile.photo)}
                    alt={t(ui.about.photoAlt)}
                    width="640"
                    height="802"
                    fetchPriority="high"
                    decoding="async"
                />
            </div>
        </section>
    );
}

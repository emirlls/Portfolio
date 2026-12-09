import { profile } from "../../content/profile";
import { ui } from "../../content/ui";
import { useLanguage } from "../../i18n/LanguageContext";
import "./Footer.css";

export function Footer() {
    const { t } = useLanguage();

    return (
        <footer className="site-footer">
            <div className="container site-footer__inner">
                <p>
                    © {new Date().getFullYear()} {profile.name}
                </p>
                <a className="link" href="#top">
                    {t(ui.nav.backToTop)}
                </a>
            </div>
        </footer>
    );
}

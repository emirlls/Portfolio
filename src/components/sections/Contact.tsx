import { profile } from "../../content/profile";
import { ui } from "../../content/ui";
import { useLanguage } from "../../i18n/LanguageContext";
import { Section } from "../ui/Section";
import "./Contact.css";

export function Contact() {
    const { t } = useLanguage();

    return (
        <Section id="contact" title={t(ui.sections.contact)}>
            <div className="contact">
                <p className="contact__lead">{t(ui.contact.lead)}</p>
                <a className="contact__mail" href={`mailto:${profile.email}`}>
                    {profile.email}
                </a>
                <ul className="contact__links">
                    {profile.links.map((link) => (
                        <li key={link.href}>
                            <a className="link" href={link.href} target="_blank" rel="noopener noreferrer">
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </Section>
    );
}

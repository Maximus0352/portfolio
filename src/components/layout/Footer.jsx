import { Github, Linkedin, Mail, FileText } from "lucide-react";
import { profile } from "../../data/profile";
import { asset } from "../../utils";

export default function Footer() {
  const { contact } = profile;
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__id">
          <strong>
            {profile.lastName} {profile.firstName}
          </strong>
          <span className="mono">© {new Date().getFullYear()} · Portfolio personnel</span>
        </div>
        <nav className="footer__links" aria-label="Liens professionnels">
          <a href={contact.github.url} target="_blank" rel="noopener noreferrer"><Github size={16} aria-hidden="true" />GitHub</a>
          <a href={contact.linkedin.url} target="_blank" rel="noopener noreferrer"><Linkedin size={16} aria-hidden="true" />LinkedIn</a>
          <a href={`mailto:${contact.email}`}><Mail size={16} aria-hidden="true" />E-mail</a>
          <a href={asset(contact.cv.url)} target="_blank" rel="noopener noreferrer"><FileText size={16} aria-hidden="true" />CV</a>
        </nav>
      </div>
    </footer>
  );
}

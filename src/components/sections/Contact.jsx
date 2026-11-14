import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, FileText, Github, Linkedin, Mail } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import Button from "../ui/Button";
import { profile } from "../../data/profile";
import { asset } from "../../utils";

export default function Contact() {
  const { contact } = profile;
  const [copied, setCopied] = useState(false);
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      /* presse-papiers indisponible : l'adresse reste cliquable */
    }
  };

  const links = [
    { Icon: Github, label: "GitHub", text: contact.github.label, href: contact.github.url, external: true },
    { Icon: Linkedin, label: "LinkedIn", text: contact.linkedin.label, href: contact.linkedin.url, external: true },
    { Icon: FileText, label: "CV", text: contact.cv.label, href: asset(contact.cv.url), external: true },
  ];

  return (
    <section className="contact" id="contact">
      <div className="container">
        <SectionHeading index="05" label="Contact" title="Un projet ou une opportunité ?" />
        <div className="contact__grid">
          <Reveal>
            <p className="contact__intro">{contact.intro}</p>
            <Button variant="primary" size="lg" icon={ArrowUpRight} href={`mailto:${contact.email}`}>
              M'écrire un e-mail
            </Button>
          </Reveal>

          <Reveal as="ul" className="contact__list" delay={80}>
            <li className="contact__item">
              <Mail size={20} aria-hidden="true" className="contact__icon" />
              <div className="contact__body">
                <span className="contact__label">E-mail</span>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </div>
              <button type="button" className="copy-btn" onClick={copyEmail} aria-label="Copier l'adresse e-mail">
                {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                <span className="copy-btn__label" aria-live="polite">{copied ? "copié" : "copier"}</span>
              </button>
            </li>
            {links.map(({ Icon, label, text, href, external }) => (
              <li className="contact__item" key={label}>
                <Icon size={20} aria-hidden="true" className="contact__icon" />
                <div className="contact__body">
                  <span className="contact__label">{label}</span>
                  <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                    {text}
                  </a>
                </div>
                <ArrowUpRight size={16} aria-hidden="true" className="contact__arrow" />
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

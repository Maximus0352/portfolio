import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Download, MapPin } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import Button from "../ui/Button";
import BrandIcon from "../ui/BrandIcon";
import { profile } from "../../data/profile";
import { asset } from "../../utils";

export default function Contact() {
  const { contact, location } = profile;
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
    { icon: "linkedin", label: "LinkedIn", text: contact.linkedin.label, href: contact.linkedin.url },
    { icon: "github", label: "GitHub", text: contact.github.label, href: contact.github.url },
  ];

  return (
    <section className="contact" id="contact">
      <Reveal className="container">
        <div className="contact__card">
          <div>
            <SectionHeading label="Contact" title="Un projet ou une opportunité ?" />
            <p className="contact__intro">{contact.intro}</p>
            <p className="contact__place">
              <MapPin size={14} aria-hidden="true" />
              {location.city}, {location.country}
            </p>
          </div>

          <div className="contact__list">
            <div className="contact__item">
              <BrandIcon name="gmail" mono />
              <div className="contact__body">
                <span className="contact__label">E-mail</span>
                <a className="contact__value" href={`mailto:${contact.email}`}>{contact.email}</a>
              </div>
              <button type="button" className="copy-btn" onClick={copyEmail} aria-label="Copier l'adresse e-mail">
                {copied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
                <span aria-live="polite">{copied ? "copié" : "copier"}</span>
              </button>
            </div>

            {links.map(({ icon, label, text, href }) => (
              <a className="contact__item" key={label} href={href} target="_blank" rel="noopener noreferrer">
                <BrandIcon name={icon} mono />
                <span className="contact__body">
                  <span className="contact__label">{label}</span>
                  <span className="contact__value">{text}</span>
                </span>
                <ArrowUpRight size={16} aria-hidden="true" className="contact__arrow" />
              </a>
            ))}

            <div className="contact__actions">
              <Button variant="primary" href={`mailto:${contact.email}`}>
                Me contacter par e-mail
              </Button>
              <Button variant="secondary" icon={Download} href={asset(contact.cv.url)} external>
                Mon CV
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

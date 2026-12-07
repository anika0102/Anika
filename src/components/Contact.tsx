import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import {
  faGithub,
  faInstagram,
  faLinkedinIn,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import CopyCommand from "./CopyCommand";
import { links } from "../data/portfolio";
import "../assets/styles/Contact.scss";

const socials = [
  { label: "Email", href: `mailto:${links.email}?subject=Let%27s%20Connect&body=Hi%20Anika,`, icon: faEnvelope },
  { label: "LinkedIn", href: links.linkedin, icon: faLinkedinIn },
  { label: "GitHub", href: links.github, icon: faGithub },
  { label: "Instagram", href: links.instagram, icon: faInstagram },
  { label: "X", href: links.x, icon: faXTwitter },
];

function Contact() {
  return (
    <section className="section contact" id="contact" aria-label="Contact">
      <div className="wrap">
        <div className="contact-card card spot reveal">
          <div className="contact-glow" aria-hidden="true" />
          <div className="contact-inner">
            <span className="eyebrow"><span className="idx">06</span> Contact</span>
            <h2 className="contact-title contact-code">
              <span className="tok-fn">console</span>
              <span className="tok-p">.</span>
              <span className="tok-fn">log</span>
              <span className="tok-p">(</span>
              <span className="tok-str">
                "Model confidence: <span className="tok-num">0.99</span> that we should work together. My inbox is
                always open.{" "}
                <a href={`mailto:${links.email}?subject=Let%27s%20Connect&body=Hi%20Anika,`}>{links.email}</a>"
              </span>
              <span className="tok-p">)</span>
              <span className="tok-caret" aria-hidden="true" />
            </h2>
            <p className="contact-open">
              Open to full-time <strong>Software Engineer</strong>, <strong>Machine Learning Engineer</strong>,{" "}
              <strong>AI Engineer</strong> and <strong>Data Engineer</strong> roles in the United States.
            </p>

            <div className="contact-ctas">
              <a className="btn btn-primary magnetic" href={links.calendly} target="_blank" rel="noreferrer">
                Book a 1:1 on Calendly
              </a>
              <CopyCommand command="mail" value={links.email} />
            </div>

            <div className="contact-socials">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.label === "Email" ? undefined : "_blank"}
                  rel="noreferrer"
                  aria-label={s.label}
                  title={s.label}
                >
                  <FontAwesomeIcon icon={s.icon} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;

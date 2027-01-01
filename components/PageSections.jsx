import { useState } from "react";
import { ArrowUp, ArrowRight, Mail, Copy, Check } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { AnimatedHeading } from "./Story";
import { email } from "../app/content";

export function SectionDivider() {
  return (
    <div className="section-divider" aria-hidden="true">
      <div className="wrap" />
    </div>
  );
}

export function Contact() {
  const [label, set] = useState("Copy email");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      set("Copied");
    } catch {
      set("Select the email to copy it");
    }
    setTimeout(() => set("Copy email"), 2500);
  }
  return (
    <footer id="contact" className="wrap block" aria-labelledby="contact-heading">
      <div>
        <AnimatedHeading id="contact-heading" title="LET’S TALK" rise />
        <a className="contact-email" href={"mailto:" + email}>
          {email.split("@")[0]}<span>@</span><br />gmail<span>.com</span>
        </a>
        <div className="actions">
          <button className="pill fill" onClick={copy} aria-live="polite">
            {label === "Copied" ? <Check /> : <Copy />} {label}
          </button>
          <a className="pill" href="#" onClick={event => event.preventDefault()}>
            Send project details <ArrowRight />
          </a>
        </div>
        <div className="contact-links">
          <a aria-label="LinkedIn" href="https://www.linkedin.com/in/darshanrami/"><FaLinkedinIn /></a>
          <a aria-label="GitHub" href="https://github.com/darshanrami"><FaGithub /></a>
          <a aria-label="Email" href={"mailto:" + email}><Mail /></a>
        </div>
      </div>
      <div className="contact-avatar" aria-hidden="true" />
      <div className="contact-bottom">
        <small>©2026 DARSH.DEV</small>
        <a href="#home">Back to top <ArrowUp size={17} /></a>
      </div>
    </footer>
  );
}

"use client";
import { useState } from "react";
import { motion, MotionConfig } from "motion/react";
import {
  Layers,
  Monitor,
  Database,
  Plus,
  ArrowUp,
  ArrowUpRight,
  Copy,
  Check,
} from "lucide-react";
import {
  SiWordpress,
  SiShopify,
  SiReact,
  SiNextdotjs,
  SiJavascript,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiGit,
  SiTypescript,
  SiTailwindcss,
} from "react-icons/si";
import Header, { Brand } from "../components/Header";
import Hero from "../components/Hero";
import Wave from "../components/Wave";
import About from "../components/About";
import Story from "../components/Story";
import Build from "../components/Build";
import { email, projects, services } from "./content";

function MotionLogo(props) {
  return (
    <svg {...props} viewBox="0 0 72 24" fill="currentColor" style={{ width: "1.65em" }}>
      <path d="M27 0 13 24H0L11 5Q14 0 19 0ZM51 0 37 24H17L28 5Q31 0 36 0Z" />
      <circle cx="59" cy="12" r="12" />
    </svg>
  );
}

const skills = {
  "React.js": SiReact,
  "Next.js": SiNextdotjs,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  "Tailwind CSS": SiTailwindcss,
  Motion: MotionLogo,
  "Node.js": SiNodedotjs,
  Express: SiExpress,
  MongoDB: SiMongodb,
  WordPress: SiWordpress,
  Git: SiGit,
  Shopify: SiShopify,
};

function SectionDivider() {
  return (
    <div className="section-divider" aria-hidden="true">
      <div className="wrap" />
    </div>
  );
}

function Section({ id, title, children }) {
  return (
    <section id={id} className="block">
      <motion.div
        className="wrap"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.48 }}
      >
        <h2>
          {title}
          <span>.</span>
        </h2>
        {children}
      </motion.div>
    </section>
  );
}

function Project({ item, index }) {
  const [expanded, set] = useState(false);
  const Icon = [Layers, Monitor, Database][index];
  return (
    <div className="col-md-4">
      <motion.button
        whileHover={{ y: -6 }}
        className={"card project p" + index}
        aria-expanded={expanded}
        onClick={() => set(!expanded)}
      >
        <span className="poster">
          <Icon />
          {item[0]}
        </span>
        <strong>
          {item[1]}
          <Plus style={{ rotate: expanded ? "45deg" : "0deg" }} />
        </strong>
        <small>{item[2]}</small>
        {expanded && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="detail"
          >
            {item[3]}
          </motion.span>
        )}
      </motion.button>
    </div>
  );
}

function Contact() {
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
    <Section id="contact" title="Let’s Talk">
      <p>Have a project in mind or a role to discuss?</p>
      <div className="actions">
        <a href={"mailto:" + email} className="pill fill">
          {email}
          <ArrowUpRight />
        </a>
        <button className="pill" onClick={copy} aria-live="polite">
          {label === "Copied" ? <Check /> : <Copy />}
          {label}
        </button>
      </div>
    </Section>
  );
}

export default function Page() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="loader" aria-hidden="true">
        &lt;DR /&gt;
      </div>
      <Header />
      <main>
        <Hero />
        <Wave />
        <SectionDivider />
        <About />
        <SectionDivider />
        <Story />
        <SectionDivider />
        <section id="skills" aria-label="Technical skills">
          <div className="skills-track">
            {[0, 1].map(copy => (
              <ul key={copy} aria-hidden={copy === 1}>
                {Object.entries(skills).map(([name, Icon]) => (
                  <li key={name}>
                    <Icon aria-hidden="true" />
                    {name}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </section>
        <SectionDivider />
        <Build />
        <SectionDivider />
        <Section id="projects" title="Featured projects">
          <div className="row g-3">
            {projects.map((item, i) => (
              <Project key={item[0]} index={i} item={item} />
            ))}
          </div>
        </Section>
        <SectionDivider />
        <Section id="services" title="Services">
          <div className="row g-3">
            {services.map(([name, text], i) => {
              const Icon = [Layers, Monitor, Database][i];
              return (
                <div className="col-md-4" key={name}>
                  <div className="card service">
                    <Icon />
                    <strong>{name}</strong>
                    <p>{text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Section>
        <SectionDivider />
        <Contact />
      </main>
      <SectionDivider />
      <footer className="wrap bar">
        <Brand />
        <small>© {new Date().getFullYear()} Darshan Rami</small>
        <a href="#home" aria-label="Back to top">
          <ArrowUp />
        </a>
      </footer>
    </MotionConfig>
  );
}

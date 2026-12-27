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
  SiReact,
  SiNextdotjs,
  SiJavascript,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiGit,
  SiTypescript,
} from "react-icons/si";
import Header, { Brand } from "../components/Header";
import Hero from "../components/Hero";
import Wave from "../components/Wave";
import About from "../components/About";
import Story from "../components/Story";
import { email, experience, projects, services } from "./content";

const skills = {
  React: SiReact,
  "Next.js": SiNextdotjs,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  "Node.js": SiNodedotjs,
  Express: SiExpress,
  MongoDB: SiMongodb,
  Git: SiGit,
};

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
        <About />
        <Story />
        <Section id="skills" title="Technical skills">
          <div className="row g-3">
            {Object.entries(skills).map(([name, Icon], i) => (
              <div className="col-6 col-md-3" key={name}>
                <motion.div
                  className="card skill"
                  initial={{ y: 12 }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.045 }}
                >
                  <Icon />
                  {name}
                </motion.div>
              </div>
            ))}
          </div>
        </Section>
        <Section id="experience" title="Work experience">
          {experience.map(([date, role, company, text]) => (
            <article className="row g-3" key={company}>
              <span className="col-lg-3">{date}</span>
              <div className="col-lg-4">
                <strong>{role}</strong>
                {company}
              </div>
              <p className="col-lg-5">{text}</p>
            </article>
          ))}
        </Section>
        <Section id="projects" title="Featured projects">
          <div className="row g-3">
            {projects.map((item, i) => (
              <Project key={item[0]} index={i} item={item} />
            ))}
          </div>
        </Section>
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
        <Contact />
      </main>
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

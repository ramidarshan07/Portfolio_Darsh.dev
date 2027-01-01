"use client";
import { MotionConfig } from "motion/react";
import { Contact, SectionDivider } from "../components/PageSections";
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
import Header from "../components/Header";
import Hero from "../components/Hero";
import Wave from "../components/Wave";
import About from "../components/About";
import Story from "../components/Story";
import Build from "../components/Build";
import Works from "../components/Works";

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
        <div className="charcoal">
          <Build />
        </div>
        <SectionDivider />
        <Works />
      </main>
      <SectionDivider />
      <div className="charcoal">
        <Contact />
      </div>
    </MotionConfig>
  );
}

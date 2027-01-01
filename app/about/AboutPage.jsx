"use client";

import Image from "next/image";
import { Globe, LaptopMinimal, Smile } from "lucide-react";
import { MotionConfig } from "motion/react";
import { SiReact, SiNextdotjs, SiNodedotjs } from "react-icons/si";
import { Contact, SectionDivider } from "../../components/PageSections";
import Toolbox from "./Toolbox";
import Header from "../../components/Header";
import { AnimatedHeading, InlineMark } from "../../components/Story";
import styles from "./about.module.css";

const journey = [
  ["01", "Graphic design & storefronts", "I started with type, colour and layout. WordPress and Shopify gave me my first chance to see how those choices shaped the way people browsed a store."],
  ["02", "Frontend systems", "Building similar screens in React taught me what to reuse. I turned recurring patterns like forms, filters and navigation into shared components."],
  ["03", "Full stack development", "I followed the data behind those screens, writing REST APIs with Node.js and Express and modelling bookings, invoices and accounts in MongoDB."],
  ["04", "Building apps", "For MyEventSetu, I connected quotes and payment tracking in one app, with separate workspaces for vendors and administrators."],
  ["Now", "Frontend systems & AI", "I’m building AI-enabled products around familiar interfaces. I’m especially interested in how people review a generated draft, correct it and decide what happens next."],
];

function PencilPortrait() {
  return (
    <div className={styles.art} aria-hidden="true">
      <Image src="/pencil.webp" width={1024} height={1536} sizes="(max-width: 760px) 78vw, 34vw" alt="" />
      <SiReact />
      <SiNextdotjs />
      <SiNodedotjs />
      <LaptopMinimal strokeWidth={1.5} />
    </div>
  );
}

export default function AboutPage() {
  return (
    <MotionConfig reducedMotion="user">
      <Header page="about" />
      <main id="home" className={styles.page}>
        <div className="wrap block">
          <div className={styles.title}>
            <AnimatedHeading as="h1" title="ABOUT" id="about-heading" rise />
          </div>
          <p className={styles.lead}>
            I’m Darshan Rami, a full stack developer in Ahmedabad.<br />
            I build frontend systems and AI-enabled products.
          </p>
        </div>
        <SectionDivider />
        <section className={`wrap block ${styles.bio}`} aria-label="My background">
          <div className={styles.copy}>
            <p>
              I started in <strong>graphic design</strong>. <InlineMark index={0} /> When I’m laying out a dashboard today, I still come back to a question I learned to ask as a designer. <InlineMark index={1} /> What should someone see first, and what can wait?
            </p>
            <p>
              After studying IT at Gandhinagar Institute of Technology, <InlineMark index={2} /> I joined <strong>Iflora Info</strong> in July 2024. I’ve built and maintained more than nine websites <InlineMark icon={Globe} /> there, alongside apps like Ifloriana, where salon teams manage bookings, billing and staff across branches.
            </p>
            <p>
              Today I work with <strong>React, Next.js and Motion</strong>. <InlineMark index={0} /> I like the small decisions that make an app easier to use, like keeping a booking in view while someone edits it. <InlineMark icon={Smile} /> Away from the screen, you’ll find me playing cricket.
            </p>
          </div>
          <PencilPortrait />
        </section>
        <SectionDivider />
        <div className="charcoal">
          <section className="wrap block" aria-labelledby="journey-heading">
            <AnimatedHeading title="HOW I GET THERE" id="journey-heading" rise />
            <ol className={styles.steps}>
              {journey.map(([step, title, text]) => (
                <li key={step}>
                  <span>{step}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>
        <SectionDivider />
        <Toolbox />
      </main>
      <SectionDivider />
      <div className="charcoal">
        <Contact />
      </div>
    </MotionConfig>
  );
}

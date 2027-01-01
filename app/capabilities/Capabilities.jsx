"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { MotionConfig } from "motion/react";
import Header from "../../components/Header";
import { Contact, SectionDivider } from "../../components/PageSections";
import { AnimatedHeading } from "../../components/Story";
import { capabilities } from "../content";
import styles from "./capabilities.module.css";

export default function Capabilities() {
  const stack = useRef(null);

  useEffect(() => {
    // Equal grid rows let one measurement keep tall cards readable on short screens.
    const container = stack.current;
    const observer = new ResizeObserver(([entry]) => {
      container.style.setProperty("--card-height", entry.target.offsetHeight + "px");
    });
    observer.observe(container.firstElementChild);
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Header page="capabilities" />
      <main id="home">
        <div className="wrap block">
          <div className={styles.title}>
            <AnimatedHeading as="h1" title="WHAT I BUILD" id="capabilities-heading" rise />
          </div>
          <p className={styles.lead}>
            Six things I do well, from first sketch to shipped, maintainable software.
          </p>
        </div>
        <SectionDivider />
        <div className="wrap block">
          <div ref={stack} className={styles.stack}>
            {capabilities.map(({ title, text, avatar, tags }, index) => (
              <section key={title} className={styles.card} aria-labelledby={"role-" + index}
                style={{ "--index": index }}>
                <div className={styles.copy}>
                  <span aria-hidden="true">0{index + 1}</span>
                  <h2 id={"role-" + index}>{title}</h2>
                  <p>{text}</p>
                  <ul>
                    {tags.map(tag => <li key={tag}>{tag}</li>)}
                  </ul>
                </div>
                <div className={styles.avatar}>
                  <Image src={avatar} width={733} height={1100} alt="" sizes="(max-width: 700px) 85vw, 40vw" />
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <SectionDivider />
      <div className="charcoal">
        <Contact />
      </div>
    </MotionConfig>
  );
}

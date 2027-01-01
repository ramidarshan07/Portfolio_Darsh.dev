import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { Globe } from "lucide-react";
import { marks } from "./About";
import styles from "./Story.module.css";

export function InlineMark({ index, icon: Icon }) {
  return (
    <i className={styles.mark} aria-hidden="true">
      {Icon ? <Icon strokeWidth={1.8} /> : <svg viewBox="0 0 24 24" fill="currentColor">
        {marks[index % marks.length]}
      </svg>}
    </i>
  );
}

export function AnimatedHeading({ title, id, rise = false, as: Heading = "h2" }) {
  const heading = useRef(null);
  const visible = useInView(heading);
  const reduceMotion = useReducedMotion();
  const [swap, setSwap] = useState(null);

  useEffect(() => {
    if (!visible || reduceMotion) {
      setSwap(null);
      return;
    }

    const positions = [...title.matchAll(/[A-Z]/g)].map(match => match.index);
    let previous;
    let icon = Math.floor(Math.random() * marks.length);
    function next() {
      const choices = positions.filter(index => index !== previous);
      previous = choices[Math.floor(Math.random() * choices.length)];
      icon = (icon + 1 + Math.floor(Math.random() * (marks.length - 1))) % marks.length;
      setSwap({ index: previous, icon });
    }
    next();
    const timer = setInterval(next, 1000);
    return () => clearInterval(timer);
  }, [visible, reduceMotion, title]);

  return (
    <>
    <Heading ref={heading} id={id} className={styles.heading}
      aria-label={title.replace("\n", " ")}>
      <span aria-hidden="true" className={rise && visible ? styles.rise : undefined}>
        {[...title].map((letter, index) => {
          if (letter === "\n") return <br key={index} />;
          if (letter === " ") return letter;
          return (
            <span key={index} className={styles.letter}>
              {letter}
              {swap?.index === index && (
                <svg viewBox="0 0 24 24" fill="currentColor">
                  {marks[swap.icon]}
                </svg>
              )}
            </span>
          );
        })}
      </span>
    </Heading>
    <div className={styles.rule} aria-hidden="true" />
    </>
  );
}

export default function Story() {
  return (
    <section className={styles.section} aria-labelledby="story-heading">
      <div className="wrap">
        <AnimatedHeading id="story-heading" title={"DESIGN FIRST, THEN\nCODE"} />
        <div className={styles.body}>
          <p>
            <InlineMark index={0} /> I’m Darshan Rami!{" "}
            <InlineMark index={1} /> I started out in graphic design and
            WordPress <InlineMark index={2} /> in Ahmedabad, Gujarat, then moved
            into frontend development and later took on the full stack. Today, I
            combine full-stack engineering <InlineMark index={0} /> with
            AI-enabled product automation to ship practical, reliable{" "}
            <span className={styles.tail}>
              products.{" "}
              <i className={styles.mark} aria-hidden="true">
                <Globe strokeWidth={1.6} />
              </i>
            </span>
          </p>
          <p>
            <InlineMark index={1} /> Design and frontend are still my strongest
            edge. They shape how I approach hierarchy, spacing, and every detail
            that makes an interface feel effortless <InlineMark index={2} /> —
            turning ideas into clean, scalable systems people genuinely enjoy
            using.
          </p>
        </div>
      </div>
    </section>
  );
}

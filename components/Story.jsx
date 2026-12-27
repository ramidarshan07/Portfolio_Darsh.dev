import { motion } from "motion/react";
import { Globe } from "lucide-react";
import { marks } from "./About";
import styles from "./Story.module.css";

function InlineMark({ index }) {
  return (
    <i className={styles.mark} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="currentColor">
        {marks[index % marks.length]}
      </svg>
    </i>
  );
}

export default function Story() {
  return (
    <section className={styles.section} aria-labelledby="story-heading">
      <motion.div
        className="wrap"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <h2 id="story-heading" className={styles.heading}>
          DESIGN FIRST, THEN
          <br />
          CODE
        </h2>
        <div className={styles.rule} aria-hidden="true" />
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
      </motion.div>
    </section>
  );
}

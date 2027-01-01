import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import Clients from "./Clients";
import { AnimatedHeading } from "./Story";
import styles from "./Works.module.css";

const projects = [
  {
    name: "Event Management",
    title: "Event Management System",
    text: "Customers, vendors and administrators each have a dedicated portal. They can follow an event from the first quotation through vendor coordination to final payment.",
    image: "/work-events.webp",
    color: "#c7ff3e",
  },
  {
    name: "Lead Marketing",
    title: "Lead Management & Marketing",
    text: "This SaaS platform uses Meta’s official APIs to bring leads, WhatsApp campaigns and Instagram automation into one workspace. Marketing teams can capture leads and manage follow-ups across channels.",
    image: "/work-marketing.webp",
    color: "#6dd9ff",
  },
  {
    name: "Salon & Spa",
    title: "Salon & Spa Management",
    text: "I focused on the frontend, building screens for appointment booking, staff scheduling and invoicing. A dedicated manager panel helps teams coordinate staff and bookings across branches.",
    image: "/work-salon.webp",
    color: "#ff98cb",
  },
  {
    name: "Project Management",
    title: "Project Management System",
    text: "I worked primarily on the backend, connecting project records, staff assignments, meeting minutes and audit logs so teams can trace decisions and changes over time.",
    image: "/work-tasks.webp",
    color: "#bba0ff",
  },
  {
    name: "Interior Quotations",
    title: "Interior Design Quotation System",
    text: "Design teams can record each client’s room and material requirements and automatically generate an itemized quotation. Multiple employees can prepare estimates for different clients in the same workspace.",
    image: "/work-interiors.webp",
    color: "#ffb277",
  },
];

export default function Works() {
  const [active, setActive] = useState(0);
  const panels = useRef(null);
  const visible = useInView(panels);
  const reducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [keyboardFocus, setKeyboardFocus] = useState(false);

  useEffect(() => {
    if (!visible || hovered || keyboardFocus || reducedMotion) return;
    const timer = setTimeout(() => setActive((active + 1) % projects.length), 3000);
    return () => clearTimeout(timer);
  }, [active, visible, hovered, keyboardFocus, reducedMotion]);

  return (
    <section id="projects" className="block wrap" aria-labelledby="works-heading">
      <AnimatedHeading id="works-heading" title="MY WORKS" rise />
      <div ref={panels} className={styles.panels}
        onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(true); }}
        onPointerLeave={() => setHovered(false)}
        onBlur={() => setKeyboardFocus(false)}>
        {projects.map((project, i) => (
          <button key={project.name} type="button" className={styles.panel}
            style={{ "--tone": project.color }}
            aria-expanded={active === i} aria-label={project.title}
            aria-describedby={active === i ? "work-description-" + i : undefined}
            onPointerEnter={event => {
              if (event.pointerType === "mouse" && window.matchMedia("(min-width: 801px)").matches) setActive(i);
            }}
            onFocus={event => {
              if (event.target.matches(":focus-visible")) {
                setKeyboardFocus(true);
                setActive(i);
              }
            }}
            onClick={() => setActive(i)}>
            <span className={styles.number}>0{i + 1}</span>
            <span className={styles.label}>{project.name}</span>
            <span className={styles.content} aria-hidden={active !== i}>
              <span>
                <strong>{project.title}</strong>
                <span id={"work-description-" + i}>{project.text}</span>
              </span>
              <Image className={styles.device} src={project.image} alt=""
                width={960} height={640} unoptimized />
            </span>
          </button>
        ))}
      </div>
      <Clients />
    </section>
  );
}

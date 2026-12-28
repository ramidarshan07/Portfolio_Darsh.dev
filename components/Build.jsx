import { useState } from "react";
import Image from "next/image";
import { Atom, Database, Cloud, CodeXml, LayoutDashboard, Blocks, Workflow,
  Users, PenTool, Palette, MousePointer2, PanelsTopLeft, Smartphone,
  Component, Accessibility, ShoppingCart, CreditCard, Package, Bot,
  Sparkles, Webhook } from "lucide-react";
import { SiWordpress } from "react-icons/si";
import { AnimatedHeading } from "./Story";
import { marks } from "./About";
import styles from "./Build.module.css";

const roles = [
  {
    title: "Full Stack Engineer",
    text: "I build web apps from the first screen to the database, connecting sign-in, payments and APIs in one product.",
    tools: [CodeXml, Database, Cloud, LayoutDashboard],
    mark: <path d="M7 1h10l-2 8 8-2v10l-8-2 2 8H7l2-8-8 2V7l8 2Z" />,
  },
  {
    title: "Custom Platforms",
    text: "I turn spreadsheets and manual handoffs into team dashboards, client portals and approval workflows.",
    tools: [Blocks, Users, Workflow, Database],
    mark: <path d="M0 0 12 12H0ZM12 0H24L12 12ZM24 12V24L12 12ZM12 12V24H0Z" />,
  },
  {
    title: "Design & UX",
    text: "I map user journeys, sketch wireframes and build clickable prototypes to test how people move through a product.",
    tools: [PenTool, Palette, MousePointer2, Smartphone],
    mark: marks[2],
  },
  {
    title: "Frontend System",
    text: "I build reusable React components for forms, navigation and layouts that work across screen sizes and input devices.",
    tools: [Component, PanelsTopLeft, Accessibility, CodeXml],
    mark: Array.from({ length: 12 }, (_, i) =>
      <path key={i} transform={`rotate(${i * 30} 12 12)`} d="M9 6 12 0 15 6 12 16Z" />),
  },
  {
    title: "WordPress & E-Commerce",
    text: "I create WordPress sites and Shopify stores with editable pages, product filters and straightforward checkout flows.",
    tools: [SiWordpress, ShoppingCart, CreditCard, Package],
    mark: Array.from({ length: 9 }, (_, i) =>
      <circle key={i} cx={4 + i % 3 * 8} cy={4 + Math.floor(i / 3) * 8} r="3.8" />),
  },
  {
    title: "AI & Automation",
    text: "I connect AI tools to existing apps to sort requests, summarize documents and route drafts to people for review.",
    tools: [Bot, Sparkles, Workflow, Webhook],
    mark: <Atom />,
  },
];

function SpinIcon({ children }) {
  function setSpeed(event, speed) {
    const animation = event.currentTarget.firstElementChild.getAnimations()[0];
    animation?.updatePlaybackRate(speed);
  }

  return (
    <span className={styles.spin} aria-hidden="true"
      onMouseEnter={event => setSpeed(event, 6)}
      onMouseLeave={event => setSpeed(event, 1)}>
      {children}
    </span>
  );
}

function SymbolIcon({ role }) {
  return <SpinIcon><svg viewBox="0 0 24 24" fill="currentColor">{role.mark}</svg></SpinIcon>;
}

export default function Build() {
  const [selected, setSelected] = useState(0);
  const [preview, setPreview] = useState(null);
  const active = preview ?? selected;

  return (
    <section id="build" className="block wrap" aria-labelledby="build-heading">
      <AnimatedHeading id="build-heading" title="WHAT I BUILD" />
      <div className={styles.layout}>
        <div className={styles.grid} onPointerLeave={() => setPreview(null)}>
          {roles.map((item, i) => (
            <button key={item.title} type="button" aria-pressed={selected === i}
              aria-controls="build-detail" data-active={i === active}
              onPointerEnter={e => { if (e.pointerType === "mouse") setPreview(i); }}
              onFocus={e => { if (e.target.matches(":focus-visible")) setPreview(i); }}
              onBlur={() => setPreview(null)}
              onClick={() => { setSelected(i); setPreview(null); }}>
              <SymbolIcon role={item} />
              {item.title}
            </button>
          ))}
        </div>
        <div className={styles.details} id="build-detail" aria-live="polite">
          {roles.map((role, i) => (
            <div key={role.title} className={styles.detail} data-active={active === i}>
              <div className={styles.badge}><SymbolIcon role={role} /></div>
              <h3>{role.title}</h3>
              <p>{role.text}</p>
              <div className={styles.tools} aria-hidden="true">
                {role.tools.map((Icon, index) => <Icon key={index} />)}
              </div>
              <Image src={`/build-${i}.webp`} width={733} height={1100}
                alt="" unoptimized loading="eager" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

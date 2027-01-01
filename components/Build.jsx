import { useEffect, useRef, useState } from "react";
import { capabilities } from "../app/content";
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
    ...capabilities[0],
    tools: [CodeXml, Database, Cloud, LayoutDashboard],
    mark: <path d="M7 1h10l-2 8 8-2v10l-8-2 2 8H7l2-8-8 2V7l8 2Z" />,
  },
  {
    ...capabilities[1],
    tools: [Blocks, Users, Workflow, Database],
    mark: <path d="M0 0 12 12H0ZM12 0H24L12 12ZM24 12V24L12 12ZM12 12V24H0Z" />,
  },
  {
    ...capabilities[2],
    tools: [PenTool, Palette, MousePointer2, Smartphone],
    mark: marks[2],
  },
  {
    ...capabilities[3],
    tools: [Component, PanelsTopLeft, Accessibility, CodeXml],
    mark: Array.from({ length: 12 }, (_, i) =>
      <path key={i} transform={`rotate(${i * 30} 12 12)`} d="M9 6 12 0 15 6 12 16Z" />),
  },
  {
    ...capabilities[4],
    tools: [SiWordpress, ShoppingCart, CreditCard, Package],
    mark: Array.from({ length: 9 }, (_, i) =>
      <circle key={i} cx={4 + i % 3 * 8} cy={4 + Math.floor(i / 3) * 8} r="3.8" />),
  },
  {
    ...capabilities[5],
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
  const layout = useRef(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setEntered(true);
      observer.disconnect();
    });
    observer.observe(layout.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="build" className="block wrap" aria-labelledby="build-heading">
      <AnimatedHeading id="build-heading" title="WHAT I BUILD" rise />
      <div ref={layout} className={styles.layout} data-entered={entered}>
        <div className={styles.grid} onPointerLeave={() => setPreview(null)}>
          {roles.map((item, i) => (
            <button key={item.title} type="button" aria-pressed={selected === i}
              style={{ "--order": i }} aria-controls="build-detail" data-active={i === active}
              onPointerEnter={e => { if (e.pointerType === "mouse") setPreview(i); }}
              onFocus={e => { if (e.target.matches(":focus-visible")) setPreview(i); }}
              onBlur={() => setPreview(null)}
              onClick={() => { setSelected(i); setPreview(null); }}>
              <SymbolIcon role={item} />
              {item.title}
            </button>
          ))}
        </div>
        <div className={styles.details} style={{ "--order": roles.length }} id="build-detail" aria-live="polite">
          {roles.map((role, i) => (
            <div key={role.title} className={styles.detail} style={{ "--order": i }} data-active={active === i}>
              <div className={styles.badge}><SymbolIcon role={role} /></div>
              <h3>{role.title}</h3>
              <p>{role.text}</p>
              <div className={styles.tools} aria-hidden="true">
                {role.tools.map((Icon, index) => <Icon key={index} />)}
              </div>
              <Image src={role.avatar} width={733} height={1100}
                alt="" unoptimized loading="eager" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

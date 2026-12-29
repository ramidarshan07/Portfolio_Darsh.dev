import Image from "next/image";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import styles from "./Clients.module.css";

const clients = [
  ["Iflora Info", "webp", true],
  ["Sendzyy", "png"],
  ["EventSetu", "png", true],
  ["Attami Claytech", "webp"],
  ["Aarti Consultants", "avif"],
  ["Veloxia Interiors", "png", true],
  ["Hexiqon Decor", "webp", true],
];

export default function Clients() {
  const section = useRef(null);
  const track = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const container = section.current;
    function updateReveal() {
      const top = container.getBoundingClientRect().top;
      const progress = Math.max(0, Math.min(1, (0.88 - top / window.innerHeight) / 0.22));
      container.style.setProperty("--center", (1 - progress) * 50 + "%");
      container.style.setProperty("--offset", (1 - progress) * 50 + "cqw");
      if (progress === 1) {
        container.dataset.ready = "true";
        window.removeEventListener("scroll", updateReveal);
        window.removeEventListener("resize", updateReveal);
      }
    }
    window.addEventListener("scroll", updateReveal, { passive: true });
    window.addEventListener("resize", updateReveal);
    updateReveal();
    return () => {
      window.removeEventListener("scroll", updateReveal);
      window.removeEventListener("resize", updateReveal);
    };
  }, [reduced]);

  useEffect(() => {
    if (reduced) return;
    const root = track.current;
    const items = Array.from(root.children);
    let width,
      size,
      rise,
      spacing,
      frame,
      last,
      lastY,
      boost = 0,
      phase = 0;

    function draw() {
      items.forEach((item, i) => {
        const x = (i - phase - 1) * spacing + spacing / 2;
        const y = rise * ((2 * x) / width - 1) ** 2;
        item.style.transform = `translate3d(${x - size / 2}px, ${y}px, 0)`;
      });
    }

    const resize = new ResizeObserver(() => {
      width = root.clientWidth;
      size = items[0].offsetWidth;
      rise = root.clientHeight - size * 1.3;
      spacing = Math.max(width / clients.length, size * 1.18);
      if (width) draw();
    });
    resize.observe(root);

    function tick(now) {
      const dt = Math.min((now - last) / 1000, 0.05);
      const scroll = Math.abs(window.scrollY - lastY);
      lastY = window.scrollY;
      last = now;
      boost = Math.min(275, boost * Math.exp(-5 * dt) + scroll * 5);
      if (width) {
        phase = (phase + ((40 + boost) * dt) / spacing) % clients.length;
        draw();
      }
      frame = requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) {
        last = performance.now();
        lastY = window.scrollY;
        boost = 0;
        frame = requestAnimationFrame(tick);
      }
    });
    observer.observe(root);
    return () => {
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [reduced]);

  return (
    <div ref={section} className={styles.clients}>
      <h3>
        <span className={styles.title}>Websites I Built<span>.</span></span>
      </h3>
      <div ref={track} className={styles.track}>
        {[...clients, ...clients].map(([name, ext, dark], i) => (
          <div
            key={i}
            className={styles.item}
            aria-hidden={i >= clients.length}
          >
            <div className={styles.circle}>
              <Image
                src={`/client-${(i % clients.length) + 1}.${ext}`}
                alt={name}
                width={200}
                height={200}
                unoptimized
                className={dark ? styles.dark : undefined}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

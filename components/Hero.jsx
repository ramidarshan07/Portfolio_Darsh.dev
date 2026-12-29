import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  Mail,
  Rocket,
  Sparkles,
  Blocks,
} from "lucide-react";
import {
  SiReact,
  SiMongodb,
  SiNodedotjs,
  SiJavascript,
  SiGithub,
} from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa";
import { email } from "../app/content";
import AvailabilityBadge from "./AvailabilityBadge";

const titles = ["Builder", "Designer", "Developer", "Engineer", "Visionary"];

function HeroHeadline() {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % titles.length);
    }, 2500);
    return () => clearInterval(timer);
  }, [reduced]);

  return (
    <h1
      className="headline"
      aria-label="Real products. Real system. A real builder."
    >
      <span>
        Real&nbsp;&nbsp;products.
        <svg className="headline-icon" viewBox="0 0 48 48" aria-hidden="true">
          {Array.from({ length: 6 }, (_, i) => (
            <rect
              key={i}
              x="21"
              y="1"
              width="6"
              height="46"
              rx="1"
              fill="currentColor"
              transform={`rotate(${i * 30} 24 24)`}
            />
          ))}
        </svg>
      </span>
      <span>
        Real&nbsp;&nbsp;system.
        <svg className="headline-icon" viewBox="0 0 48 48" aria-hidden="true">
          {[0, 60, 120].map((angle) => (
            <ellipse
              key={angle}
              cx="24"
              cy="24"
              rx="10"
              ry="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              transform={`rotate(${angle} 24 24)`}
            />
          ))}
          <circle cx="24" cy="24" r="4" fill="currentColor" />
        </svg>
      </span>
      <span>
        A&nbsp;&nbsp;real &nbsp;
        <AnimatePresence initial={false} mode="wait">
          <motion.span
            key={index}
            className="headline-word"
            initial={{ opacity: 0, y: "0.25em" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-0.25em" }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            {titles[index]}
            <span className="period">.</span>
          </motion.span>
        </AnimatePresence>
      </span>
    </h1>
  );
}

export default function Hero() {
  const reduced = useReducedMotion();
  const hero = useRef(null);
  const art = useRef(null);
  const [hovered, setHovered] = useState(false);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const pillX = useSpring(rawX, { stiffness: 420, damping: 32, mass: 0.45 });
  const pillY = useSpring(rawY, { stiffness: 420, damping: 32, mass: 0.45 });
  const { scrollYProgress } = useScroll({
    target: hero,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 55]);
  const fade = useTransform(scrollYProgress, [0, 0.35, 0.82], [0, 0.34, 1]);

  function updateCursor(e) {
    const rect = art.current?.getBoundingClientRect();
    if (!rect) return;
    rawX.set(e.clientX - rect.left);
    rawY.set(e.clientY - rect.top);
  }
  function handleEnter(e) {
    if (e.pointerType !== "mouse") return;
    updateCursor(e);
    pillX.jump(rawX.get());
    pillY.jump(rawY.get());
    setHovered(true);
  }
  function handleMove(e) {
    if (e.pointerType !== "mouse") return;
    updateCursor(e);
  }
  function handleLeave() {
    setHovered(false);
  }
  return (
    <section ref={hero} id="home" className="wrap hero">
      <motion.div
        className="intro"
        initial="hidden"
        animate="show"
        variants={{
          show: { transition: { staggerChildren: 0.08, delayChildren: 0.28 } },
        }}
      >
        {[
          <div key="role" className="role">
            <strong>Darshan Rami</strong>
            <span>Senior Full-Stack Developer</span>
          </div>,
          <HeroHeadline key="headline" />,
          <p key="bio" className="bio">
            I build <Rocket aria-hidden="true" /> useful products,{" "}
            <Sparkles aria-hidden="true" /> AI-enabled systems, and{" "}
            <Blocks aria-hidden="true" /> scalable web apps that solve real
            problems.
          </p>,
          <div key="actions" className="actions">
            <a className="pill fill" href="#projects">
              View Selected Work <ArrowUpRight />
            </a>
            <a className="pill" href="#contact">
              <Mail /> Contact Me
            </a>
          </div>,
          <div key="social" className="social">
            <a aria-label="GitHub" href="https://github.com/darshanrami">
              <SiGithub />
            </a>
            <a
              aria-label="LinkedIn"
              href="https://www.linkedin.com/in/darshanrami/"
            >
              <FaLinkedinIn />
            </a>
            <a aria-label="Email" href={"mailto:" + email}>
              <Mail />
            </a>
          </div>,
        ].map((child) => (
          <motion.div
            key={child.key}
            variants={{
              hidden: { opacity: 0, y: 14 },
              show: { opacity: 1, y: 0 },
            }}
          >
            {child}
          </motion.div>
        ))}
      </motion.div>
      <motion.div ref={art} className="art" style={{ y: reduced ? 0 : y }}>
        <div className="disc" />
        <div className="orbit" />
        <a
          href="#about"
          className="avatar-link"
          aria-label="About Darsh."
          onPointerEnter={handleEnter}
          onPointerMove={handleMove}
          onPointerLeave={handleLeave}
        >
          <Image
            preload
            unoptimized
            className="avatar"
            src="/hello.webp"
            width={800}
            height={1200}
            alt="Darshan smiling and waving hello"
          />
        </a>
        <AnimatePresence>
          {hovered && (
            <motion.div
              aria-hidden="true"
              className="avatar-tip"
              style={{ x: reduced ? rawX : pillX, y: reduced ? rawY : pillY }}
              initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.75 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.75 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <span>
                Hi, I'M Darshan.
                <i>
                  <ArrowUpRight size={17} strokeWidth={2.5} />
                </i>
              </span>
            </motion.div>
          )}
        </AnimatePresence>
        {[SiReact, SiNodedotjs, SiMongodb, SiJavascript].map((Icon, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.2, rotate: 12 }}
            className={"tile t" + i}
          >
            <Icon />
          </motion.div>
        ))}
        <b className="star">✦</b>
        <b className="star second">✦</b>
      </motion.div>
      <AvailabilityBadge />
      <a className="scroll" href="#about">
        <ArrowDown size={16} /> Scroll down
      </a>
      <motion.div
        aria-hidden="true"
        className="hero-fade"
        style={{ opacity: fade }}
      />
    </section>
  );
}

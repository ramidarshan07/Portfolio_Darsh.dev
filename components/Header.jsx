import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import face from "../app/icon.png";
import { links } from "../app/content";

export function Brand() {
  return (
    <a className="brand" href="#home">
      <Image src={face} width={44} height={44} alt="" />
      Darshan<span>.</span>
    </a>
  );
}

export default function Header() {
  const [open, toggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, set] = useState("Home");
  useEffect(() => {
    const sections = [...document.querySelectorAll("section")];
    function update() {
      setScrolled(window.scrollY > 0);
      set(
        sections
          .filter((s) => s.getBoundingClientRect().top < innerHeight * 0.4)
          .pop()?.id || "home",
      );
    }
    function close(e) {
      if (e.key === "Escape") toggle(false);
    }
    update();
    window.addEventListener("scroll", update);
    window.addEventListener("keydown", close);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("keydown", close);
    };
  }, []);
  return (
    <header className={scrolled ? "scrolled" : ""}>
      <div
        className="bar"
        onClick={(e) => {
          if (e.target.closest("a")) toggle(false);
        }}
      >
        <a className="brand brand-header" href="#home">
          <Image src={face} width={44} height={44} alt="" />
          <span className="brand-name">darsh</span>
          <span className="brand-dot">.</span>
          <span className="brand-ext">dev</span>
        </a>
        <a className="pill talk" href="#contact">
          Let’s Talk <ArrowUpRight size={19} />
        </a>
        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="navigation"
          className="menu"
          onClick={() => toggle(!open)}
        >
          <span />
          <span />
        </button>
        <nav id="navigation" className={open ? "open" : ""}>
          {links.map((label) => {
            const id = label.toLowerCase();
            return (
              <a
                key={id}
                href={"#" + id}
                aria-current={active === id ? "location" : undefined}
              >
                {label}
                {active === id && <motion.i layoutId="cursor" />}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

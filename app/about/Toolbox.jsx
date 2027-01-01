import { useEffect, useRef, useState } from "react";
import { FaAws } from "react-icons/fa";
import {
  SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiJavascript, SiBootstrap,
  SiNodedotjs, SiExpress, SiMongodb, SiMongoose, SiWordpress, SiShopify,
  SiFigma, SiGit, SiGithub, SiHostinger,
} from "react-icons/si";
import { AnimatedHeading } from "../../components/Story";
import styles from "./about.module.css";

const groups = {
  "Product and frontend": {
    React: SiReact, "Next.js": SiNextdotjs, TypeScript: SiTypescript,
    "Tailwind CSS": SiTailwindcss, JavaScript: SiJavascript, Bootstrap: SiBootstrap,
  },
  "Backend and data": {
    "Node.js": SiNodedotjs, Express: SiExpress, MongoDB: SiMongodb, Mongoose: SiMongoose,
  },
  "Commerce and content": {
    WordPress: SiWordpress, Shopify: SiShopify, Figma: SiFigma,
  },
  "Platform and delivery": {
    AWS: FaAws, Hostinger: SiHostinger, Git: SiGit, GitHub: SiGithub,
  },
};

export default function Toolbox() {
  const grid = useRef(null);
  const [shown, setShown] = useState(null);

  useEffect(() => {
    const element = grid.current;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let count = 0;
    let lastWheel = -Infinity;
    let holdingWheel = false;
    let touchY;
    let holdingTouch = false;

    function reveal(next) {
      count = next;
      setShown(next);
    }

    // The scroll that brings the grid into view reveals the first column.
    function checkPosition() {
      if (count === element.children.length) return;
      const bounds = element.getBoundingClientRect();
      if (bounds.bottom < 80 || reduced.matches) reveal(element.children.length);
      else if (!count && bounds.top < innerHeight - 80) reveal(1);
      else if (element.children[count].getBoundingClientRect().top < 80) {
        reveal(count + 1);
      }
    }

    function advance() {
      const next = element.children[count];
      if (!count || !next || reduced.matches || document.querySelector("dialog[open]")) return false;
      const rect = next.getBoundingClientRect();
      // Let stacked rows scroll into view before consuming another gesture.
      if (rect.top < 80 || rect.top > innerHeight - 110) return false;
      reveal(count + 1);
      return true;
    }

    function wheel(event) {
      if (event.ctrlKey || event.deltaY <= 0 || !event.cancelable) {
        holdingWheel = false;
        lastWheel = -Infinity;
        return;
      }
      if (event.timeStamp - lastWheel > 150) holdingWheel = advance();
      lastWheel = event.timeStamp;
      if (holdingWheel) event.preventDefault();
    }

    function start(event) {
      touchY = event.touches[0].clientY;
      holdingTouch = false;
    }

    function move(event) {
      if (event.touches.length !== 1 || !event.cancelable) return;
      if (touchY != null) {
        holdingTouch = event.touches[0].clientY < touchY && advance();
        touchY = null;
      }
      if (holdingTouch) event.preventDefault();
    }

    function showFocused(event) {
      if (event.target.closest("[data-pending]")) reveal(element.children.length);
    }
    reveal(0);
    checkPosition();
    element.addEventListener("focusin", showFocused);
    window.addEventListener("scroll", checkPosition);
    window.addEventListener("wheel", wheel, { capture: true, passive: false });
    window.addEventListener("touchstart", start, { passive: true });
    window.addEventListener("touchmove", move, { passive: false });
    return () => {
      element.removeEventListener("focusin", showFocused);
      window.removeEventListener("scroll", checkPosition);
      window.removeEventListener("wheel", wheel, true);
      window.removeEventListener("touchstart", start);
      window.removeEventListener("touchmove", move);
    };
  }, []);

  return (
    <section className="wrap block" aria-labelledby="toolbox-heading">
      <AnimatedHeading title="TOOLBOX" id="toolbox-heading" rise />
      <div className={styles.toolbox} ref={grid}>
        {Object.entries(groups).map(([category, tools], index) => (
          <div key={category} data-pending={shown !== null && index >= shown ? "" : undefined}>
            <h3>{category}</h3>
            <ul>
              {Object.entries(tools).map(([name, Icon]) => (
                <li key={name} tabIndex={0}>
                  <Icon aria-hidden="true" />
                  <span>{name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

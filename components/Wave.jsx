import { useEffect, useRef, useState } from "react";
import { Globe, Pause, Play } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { waveLabels } from "../app/content";

function Mark({ index }) {
  switch (index % 6) {
    case 0:
      return <path d="M0-30 Q3-4 30 0 Q3 4 0 30 Q-3 4-30 0 Q-3-4 0-30" />;
    case 1:
      return <Globe x="-26" y="-26" size={52} strokeWidth={1.6} />;
    case 2:
      return <circle r="20" />;
    case 3:
      return [0, 90, 180, 270].map((a) => (
        <path
          key={a}
          transform={"rotate(" + a + ")"}
          d="M0 0 Q-6-28 23-28 Q9-18 16 0Z"
        />
      ));
    case 4:
      return <path d="M0-29 8-9 29-9 12 5 18 26 0 13-18 26-12 5-29-9-8-9Z" />;
    default:
      return [0, 30, 60, 90, 120, 150].map((a) => (
        <rect
          key={a}
          transform={"rotate(" + a + ")"}
          x="-3"
          y="-27"
          width="6"
          height="54"
        />
      ));
  }
}

export default function Wave() {
  const svg = useRef(null);
  const distance = useRef(0);
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const root = svg.current;
    const path = root.querySelector("path");
    const items = Array.from(root.querySelectorAll("textPath"));
    const marks = root.querySelectorAll(".mark");
    let frame,
      last,
      lastY,
      visible = false,
      disposed = false;
    function draw(time) {
      const y = window.scrollY;
      if (last && time > last) {
        const elapsed = (time - last) / 1000;
        const velocity = Math.abs(y - lastY) / elapsed;
        const speed = 85 * (1 + 5.5 * Math.min(velocity / 650, 4));
        distance.current =
          (distance.current + Math.min(elapsed, 0.064) * speed) % period;
      }
      lastY = y;
      last = time;
      let x = 1100 - period + distance.current;
      items.forEach((item, i) => {
        item.setAttribute("startOffset", x);
        x += widths[i % widths.length] + 62;
        if (x < 1250 || x > 3700) {
          marks[i].setAttribute("visibility", "hidden");
          x += 62;
          return;
        }
        marks[i].setAttribute("visibility", "visible");
        const point = path.getPointAtLength(x);
        const next = path.getPointAtLength(x + 1);
        const angle =
          (Math.atan2(next.y - point.y, next.x - point.x) * 180) / Math.PI;
        marks[i].setAttribute(
          "transform",
          `translate(${point.x} ${point.y}) rotate(${angle})`,
        );
        x += 62;
      });
      if (visible && !paused && !reduced) frame = requestAnimationFrame(draw);
    }
    let widths, period;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      last = 0;
      if (visible) draw(0);
    });
    document.fonts.ready.then(() => {
      if (disposed) return;
      widths = items
        .slice(0, waveLabels.length)
        .map((item) => item.getComputedTextLength());
      period = widths.reduce((sum, w) => sum + w + 124, 0);
      root.style.opacity = 1;
      observer.observe(root);
    });
    return () => {
      disposed = true;
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [paused, reduced]);
  return (
    <div className="wave" role="group" aria-label={waveLabels.join(", ")}>
      <svg
        ref={svg}
        aria-hidden="true"
        viewBox="0 0 1800 320"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <path
            id="wave-line"
            d={"M-1350 160 " + "c150 88 300 88 450 0 s300-88 450 0 ".repeat(12)}
          />
        </defs>
        {[...waveLabels, ...waveLabels].map((label, i) => (
          <g key={i}>
            <text dy="31">
              <textPath href="#wave-line">{label}</textPath>
            </text>
            <g className="mark">
              <Mark index={i} />
            </g>
          </g>
        ))}
      </svg>
      <button
        onClick={() => setPaused(!paused)}
        aria-label={paused ? "Play scrolling text" : "Pause scrolling text"}
      >
        {paused ? <Play size={15} /> : <Pause size={15} />}
      </button>
    </div>
  );
}

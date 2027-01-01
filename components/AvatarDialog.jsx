import Image from "next/image";
import { useRef, useState } from "react";
import { X } from "lucide-react";
import { useReducedMotion } from "motion/react";
import face from "../app/icon.png";
import Portrait from "./Portrait";
import styles from "./AvatarDialog.module.css";

const greetings = ["Hi there!", "What’s up broo?", "Main character energy!", "Build something new!", "LOL!", "Let’s ship it!", "Hey, you!", "One more click?"];
const moods = ["wink", "laugh", "wow", "grin", "smirk", "love"];

function another(items, current) {
  const options = items.filter(item => item !== current);
  return options[Math.floor(Math.random() * options.length)];
}

export default function AvatarDialog({ onOpen }) {
  const trigger = useRef(null);
  const dialog = useRef(null);
  const circle = useRef(null);
  const closing = useRef(false);
  const entrance = useRef([]);
  const reduced = useReducedMotion();
  const [message, setMessage] = useState(greetings[0]);
  const [mood, setMood] = useState(moods[0]);

  function travel() {
    const panel = dialog.current;
    const button = circle.current;
    const from = trigger.current.getBoundingClientRect();
    const to = button.getBoundingClientRect();
    const dx = from.x + from.width / 2 - to.x - to.width / 2;
    const dy = from.y + from.height / 2 - to.y - to.height / 2;
    const options = {
      duration: reduced ? 0 : 570,
      easing: "cubic-bezier(.2,.8,.2,1)",
    };
    const fade = panel.animate([{ opacity: 0 }, { opacity: 1 }], options);
    const zoom = button.animate([
      { transform: "translate(" + dx + "px," + dy + "px) scale(" + from.width / to.width + ")" },
      { transform: "none" },
    ], options);
    entrance.current = [fade, zoom];
  }

  function show() {
    onOpen();
    setMessage(greetings[0]);
    setMood(moods[0]);
    dialog.current.showModal();
    travel();
  }

  function close() {
    if (closing.current) return;
    closing.current = true;
    function finish() {
      dialog.current.close();
      entrance.current.forEach(animation => animation.cancel());
      circle.current.removeAttribute("style");
      closing.current = false;
    }
    if (reduced || !entrance.current[1].currentTime) return finish();
    for (const animation of entrance.current) {
      animation.playbackRate = -1.5;
      animation.play();
    }
    entrance.current[1].onfinish = finish;
  }

  function follow(event) {
    if (reduced || closing.current) return;
    const el = circle.current;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const y = (event.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    const length = Math.max(1, Math.hypot(x, y));
    el.style.setProperty("--x", x / length);
    el.style.setProperty("--y", y / length);
  }

  function react(event) {
    if (closing.current) return;
    setMessage(text => another(greetings, text));
    setMood(value => another(moods, value));
    if (reduced) return;
    const rect = circle.current.getBoundingClientRect();
    const x = event.detail ? event.clientX : rect.left + rect.width / 2;
    const y = event.detail ? event.clientY : rect.top + rect.height / 2;
    for (let i = 0; i < 24; i++) {
      const dot = document.createElement("i");
      dot.className = styles.dot;
      const angle = i * Math.PI / 12 + Math.random() * .2;
      const radius = (Math.random() + .5) * Math.min(150, rect.width * .3);
      Object.assign(dot.style, {
        left: x + "px", top: y + "px", width: 5 + Math.random() * 10 + "px",
        background: i % 2 ? "var(--lime)" : "#101110",
      });
      dialog.current.append(dot);
      dot.animate([
        { transform: "scale(.4)" },
        { transform: "translate(" + Math.cos(angle) * radius + "px," + Math.sin(angle) * radius + "px)", offset: .65 },
        { transform: "translate(" + Math.cos(angle) * radius * 1.2 + "px," + (Math.sin(angle) * radius * 1.2 + 35) + "px) scale(0)" },
      ], { duration: 480 + Math.random() * 300, easing: "ease-out" }).onfinish = () => dot.remove();
    }
  }

  return (
    <>
      <button className={styles.trigger} aria-label="Open interactive avatar" aria-haspopup="dialog" onClick={show}>
        <Image ref={trigger} src={face} width={44} height={44} alt="" />
      </button>
      <dialog ref={dialog} data-lenis-prevent="" className={styles.overlay} aria-label="Darshan’s interactive avatar"
        onPointerMove={follow} onCancel={event => { event.preventDefault(); close(); }}
        onClick={event => { if (event.target === event.currentTarget) close(); }}>
        <div className={styles.bubble} aria-live="polite">{message}</div>
        <button ref={circle} className={styles.circle} onClick={react} aria-label="Change expression and greeting">
          <Portrait mood={mood} />
        </button>
        <div className={styles.hint}>Move around, then click my face</div>
        <button className={styles.close} onClick={close}>Close <X size={20} /></button>
      </dialog>
    </>
  );
}

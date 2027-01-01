import styles from "./AvatarDialog.module.css";

const positions = {
  wink: "0% 0%",
  laugh: "50% 0%",
  wow: "100% 0%",
  grin: "0% 100%",
  smirk: "50% 100%",
  love: "100% 100%",
};

export default function Portrait({ mood }) {
  return (
    <span
      aria-hidden="true"
      className={styles.portrait}
      style={{ backgroundPosition: positions[mood] }}
    />
  );
}

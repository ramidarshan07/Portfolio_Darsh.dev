import "bootstrap/dist/css/bootstrap-grid.min.css";
import "@fontsource-variable/manrope";
import "lenis/dist/lenis.css";
import SmoothScroll from "../components/SmoothScroll";
import "./style.css";

export const metadata = {
  title: "DARSH.DEV — Full Stack Developer",
  description:
    "Darshan Rami is a Senior Full-Stack Developer crafting design-first interfaces, AI-enabled systems, and scalable web apps built to solve real problems.",
};

export default function Layout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}

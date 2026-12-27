import "bootstrap/dist/css/bootstrap-grid.min.css";
import "@fontsource-variable/manrope";
import "./style.css";

export const metadata = {
  title: "Darshan Rami — Full Stack Developer",
  description:
    "Explore Darshan Rami’s MERN stack projects, experience and web development services, from React interfaces to Node.js APIs.",
};

export default function Layout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}

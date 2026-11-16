"use client";
export default function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const cur = root.getAttribute("data-theme");
    const dark = cur ? cur === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    root.setAttribute("data-theme", dark ? "light" : "dark");
  };
  return <button id="theme" type="button" aria-label="Switch colour theme" onClick={toggle}>Theme</button>;
}

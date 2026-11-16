"use client";
import { useEffect, useRef, useState } from "react";
import { PORTS, PROJECTS, EXPERIENCE, EMAIL, LINKS } from "@/lib/data";

const out = (c: string): string[] => {
  if (c === "help") return ["whoami  skills  projects  experience", "certs   contact  flag      clear"];
  if (c === "whoami") return ["Ajay M Nambiar, a.k.a. Spike.", "B.Tech CSE, CE Thalassery. Web app security, pentesting, DevSecOps."];
  if (c === "skills") return PORTS.map((p) => `${p.port}/open  ${p.label}`);
  if (c === "projects") return PROJECTS.map((p) => `[${p.status}] ${p.title}`);
  if (c === "experience") return EXPERIENCE.map((e) => `${e.when}: ${e.title}`);
  if (c === "certs") return ["Everything is on the Certificates page."];
  if (c === "contact") return [EMAIL, LINKS.github, LINKS.linkedin];
  if (c === "flag") return ["FLAG{h1re_aj4y_sp1k3_2026}", "You found it. Now say hello: " + EMAIL];
  if (c.startsWith("sudo")) return ["Nice try. Permission denied."];
  return [`command not found: ${c}. Try help.`];
};

export default function Terminal() {
  const [log, setLog] = useState<{ c?: string; o: string[] }[]>([{ o: ["Hi, I'm Ajay. This terminal is live.", "Type help, or tap a command below."] }]);
  const [v, setV] = useState("");
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => { box.current?.scrollTo({ top: box.current.scrollHeight }); }, [log]);
  const run = (raw: string) => {
    const c = raw.trim().toLowerCase();
    if (!c) return;
    if (c === "clear") { setLog([]); return; }
    setLog((l) => [...l, { c: raw, o: out(c) }]);
  };
  return (
    <div className="term">
      <header><i /><i /><i /><span>spike@portfolio: ~</span></header>
      <div className="tbox" ref={box} aria-live="polite">
        {log.map((e, i) => (
          <div key={i}>{e.c !== undefined && <p className="c">$ {e.c}</p>}{e.o.map((t, j) => <p key={j}>{t}</p>)}</div>
        ))}
      </div>
      <form className="tin" onSubmit={(e) => { e.preventDefault(); run(v); setV(""); }}>
        <span className="c">$</span>
        <input value={v} onChange={(e) => setV(e.target.value)} aria-label="Type a command" placeholder="try: flag" autoCapitalize="off" autoCorrect="off" spellCheck={false} />
      </form>
      <div className="tip">{["whoami", "skills", "projects", "flag"].map((c) => <button key={c} type="button" onClick={() => run(c)}>{c}</button>)}</div>
    </div>
  );
}

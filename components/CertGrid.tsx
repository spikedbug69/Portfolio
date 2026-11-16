"use client";
import { useState } from "react";
import { CERTS } from "@/lib/data";
const isImg = (f: string) => /\.(png|jpe?g|webp|gif)$/i.test(f);
export default function CertGrid() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const cats = ["All", ...Array.from(new Set(CERTS.map((c) => c.category)))];
  const s = q.trim().toLowerCase();
  const list = CERTS.filter((c) => (cat === "All" || c.category === cat) && (!s || `${c.title} ${c.issuer} ${c.year} ${c.category}`.toLowerCase().includes(s)));
  return (
    <>
      <div className="tools" role="search">
        <input id="q" type="search" placeholder="Search by title, issuer or year" aria-label="Search certificates" value={q} onChange={(e) => setQ(e.target.value)} />
        <div role="group" aria-label="Filter by category" style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {cats.map((c) => <button key={c} type="button" className="chip" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
        </div>
      </div>
      <p id="count" aria-live="polite">{list.length} of {CERTS.length} certificates</p>
      <main id="grid">
        {list.map((c) => {
          const href = "/resources/" + encodeURIComponent(c.file);
          return (
            <article className="card" key={c.file}>
              <div className="prev">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {isImg(c.file) ? <img src={href} alt={"Preview of " + c.title} loading="lazy" /> : c.file.split(".").pop()!.toUpperCase() + " document"}
              </div>
              <div className="info">
                <span className="tag">{c.category}</span>
                <h2>{c.title}</h2>
                <p className="meta">{c.issuer}{c.year ? ", " + c.year : ""}</p>
                <div className="acts"><a href={href} target="_blank" rel="noopener">View</a><a href={href} download>Download</a></div>
              </div>
            </article>
          );
        })}
        {!list.length && <p className="empty">No certificates match. Clear the search or pick another category.</p>}
      </main>
    </>
  );
}

import Link from "next/link";
import Nav from "@/components/Nav";
import Terminal from "@/components/Terminal";
import { EMAIL, LINKS, PROJECTS, EXPERIENCE, TRAINING, KIT, RECOGNITION, LEARNING } from "@/lib/data";

const MQ = ["Web pentesting", "Bug bounty", "OWASP Top 10", "Burp Suite", "Rust and eBPF", "CTF forensics", "Docker", "DevSecOps", "Python", "Linux"];
const Pairs = ({ items }: { items: string[][] }) => (
  <ul>{items.map(([a, b]) => <li key={a}>{a}<span>{b}</span></li>)}</ul>
);

export default function Home() {
  return (
    <>
      <div className="band">
        <div className="wrap">
          <Nav />
          <header className="hero">
            <div>
              <h1>Ajay M<br />Nambiar<span className="stk">a.k.a. spike</span></h1>
              <p className="lede"><strong>I break web apps, then I help fix them.</strong> Cybersecurity undergrad from Kannur, running CTFs, building security tools, and looking for my first security or DevSecOps role.</p>
              <div className="btns"><Link className="btn p" href="/#contact">Hire me</Link><Link className="btn" href="/#work">See my work</Link></div>
            </div>
            <Terminal />
          </header>
        </div>
      </div>
      <div className="mq" aria-hidden="true"><div>{[...MQ, ...MQ, ...MQ, ...MQ].map((t, i) => <span key={i}>{t}</span>)}</div></div>

      <div className="wrap">
        <section id="about"><div className="about">
          <div>
            <h2>About</h2>
            <p>I'm a Computer Science Engineering student passionate about cybersecurity, penetration testing, and digital privacy</p>
            <p>I enjoy exploring how systems work, uncovering vulnerabilities, and building practical solutions.</p>
            <p> Always learning, experimenting, and exploring technology beyond the surface.</p>
          </div>
          <div className="box">
            <dl>
              <dt>Studying</dt><dd>B.Tech CSE, College of Engineering Thalassery, 2023 to expected 2027</dd>
              <dt>Based in</dt><dd>Kannur, Kerala, India</dd>
              <dt>Open to</dt><dd>Internships, entry-level cybersecurity or DevSecOps roles, mini-project collaboration</dd>
              <dt>Ask me about</dt><dd>Pentest basics, web app security, bug bounty methods, Linux tools, reporting</dd>
            </dl>
          </div>
        </div></section>

        <section id="work">
          <h2>Challenge board</h2>
          <p className="sub">Each card is a project I took on. Open one to see how it went.</p>
          <div className="board">
            {PROJECTS.map((p, i) => (
              <details key={p.title} className={"ch k" + (i % 4)}>
                <summary>
  <div className="top">
    <span>
      {p.status === "Built"
        ? "Completed"
        : p.status === "Ongoing"
          ? "In progress"
          : p.status === "Final stage"
            ? "Final push"
            : "On-Hold"}
    </span>
    <b />
  </div>
  <h3>{p.title}</h3>
  <small>{p.role}</small>
</summary>
                <div className="body">
                  <ul>{p.points.map((t) => <li key={t}>{t}</li>)}</ul>
                  {(p.link || p.links) && <p>{(p.links ?? [["View on GitHub", p.link!]]).map(([l, h]) => <a key={h} href={h} style={{ marginRight: 16 }}>{l}</a>)}</p>}
                  {p.tags.length > 0 && <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>}
                </div>
              </details>
            ))}
          </div>
        </section>

        <section id="path">
          <div className="cols">
            <div>
              <h2>Experience</h2>
              <p className="sub">Community leadership and hands-on analysis.</p>
              <ol className="tl">{EXPERIENCE.map((e) => (
                <li key={e.title}><time>{e.when}</time><h3>{e.title}</h3><ul>{e.points.map((t) => <li key={t}>{t}</li>)}</ul></li>
              ))}</ol>
            </div>
            <div>
              <h2>Training</h2>
              <p className="sub">Courses and events along the way.</p>
              <ol className="tl">{TRAINING.map(([w, t]) => <li key={t}><time>{w}</time><h3>{t}</h3></li>)}</ol>
            </div>
          </div>
        </section>

        <section id="kit">
          <h2>Toolkit</h2>
          <p className="sub">What I reach for, grouped by the job it does.</p>
          <div className="kit">{KIT.map(([h, t]) => <div key={h}><h3>{h}</h3><p>{t}</p></div>)}</div>
        </section>

        <section id="proof"><div className="cols two">
          <div><h3 className="s">Recognition</h3><Pairs items={RECOGNITION} /></div>
          <div><h3 className="s">Learning</h3><Pairs items={LEARNING} /><p><Link href="/certificates">See all certificates</Link></p></div>
        </div></section>
      </div>

      <div className="cta"><div className="wrap"><section id="contact">
        <h2>Let’s talk</h2>
        <p className="sub">Hiring for a junior security role, or running a CTF I should join? Send me a message.</p>
        <a className="mail" href={"mailto:" + EMAIL}>{EMAIL}</a>
        <div className="links"><a href={LINKS.github}>GitHub</a><a href={LINKS.linkedin}>LinkedIn</a><a href={LINKS.x}>X</a></div>
      </section></div></div>
      <div className="wrap"><footer>Ajay M Nambiar, 2026. <q>The quieter you become, the more you are able to hear.</q></footer></div>
    </>
  );
}

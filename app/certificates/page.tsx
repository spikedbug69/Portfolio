import type { Metadata } from "next";
import Nav from "@/components/Nav";
import CertGrid from "@/components/CertGrid";
export const metadata: Metadata = { title: "Certificates | Ajay M Nambiar" };
export default function Certificates() {
  return (
    <div className="wrap">
      <Nav />
      <header style={{ padding: "40px 0 28px" }}>
        <h1>Certificates</h1>
        <p className="sub">Courses, programs and competitions, with the original files to view or download.</p>
      </header>
      <CertGrid />
      <footer>Files live in <code>public/resources</code>.</footer>
    </div>
  );
}

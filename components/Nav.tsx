import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
export default function Nav() {
  return (
    <nav>
      <b><Link href="/" style={{ color: "inherit", textDecoration: "none" }}>Ajay M Nambiar</Link></b>
      <div>
        <Link href="/#work">Projects</Link><Link href="/#path">Experience</Link><Link href="/#kit">Toolkit</Link>
        <Link href="/certificates">Certificates</Link><Link href="/#contact">Contact</Link><ThemeToggle />
      </div>
    </nav>
  );
}

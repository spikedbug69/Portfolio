import certs from "@/data/certificates.json";
export const EMAIL = "ajay9nambiar@gmail.com";
export const LINKS = { github: "https://github.com/spikedbug69", linkedin: "https://linkedin.com/in/ajay-m-nambiar-05636b322", x: "https://x.com/ajaymnambiar2" };

export const PORTS = [
  { port: "22", name: "ssh", label: "Linux and Kali", text: "Daily driver. Linux administration, Bash, Kali tooling and Windows for comparison." },
  { port: "53", name: "dns", label: "Networking", text: "TCP/IP, DNS, HTTP/HTTPS, firewalls, IDS/IPS, packet analysis." },
  { port: "443", name: "https", label: "Web app security", text: "OWASP Top 10 testing, XSS, CSRF, CORS and clear write-ups. Powers the Vulnerability Checker." },
  { port: "1337", name: "ctf", label: "CTF and forensics", text: "Teach digital forensics live and design steganography challenges at MuLearn." },
  { port: "2375", name: "docker", label: "DevSecOps", text: "Docker, Git, CI/CD and the SafeDB-CI migration reporter." },
  { port: "4444", name: "msf", label: "Exploitation tools", text: "Metasploit, Nmap, Shodan and Ghidra for authorised testing and labs." },
  { port: "8080", name: "proxy", label: "Burp Suite", text: "Intercepting and replaying requests to find broken logic and injection bugs." },
];

export const PROJECTS = [
  { status: "Final stage", tone: "b", title: "Vulnerability Checker", role: "Team lead", points: ["Leading a team building a web app that scans a target website and lists the OWASP vulnerabilities it finds.", "Currently finishing the final stage of programming."], tags: ["OWASP Top 10", "Web security", "Team leadership"] },
  { status: "Ongoing", tone: "a", title: "Multi-Tenant eBPF/XDP Orchestration Daemon", role: "Independent project, written in Rust", points: ["Networking daemon for isolated multi-tenant container environments on Linux.", "Bypasses the traditional Linux networking path for speed, with traffic routing, tenant-level isolation and edge-level security enforcement."], tags: ["Rust", "eBPF", "XDP", "Linux", "Containers"] },
  { status: "On-Hold", tone: "a", title: "Privacy-Preserving Federated Learning", role: "Research Project", points: ["Building a federated learning framework that defends against Gradient Inversion attacks.", "Designing a Convolutional Variational Bottleneck (CVB) and measuring the privacy and accuracy trade-off across architectures and image datasets."], tags: ["Python", "Machine learning", "Privacy"] },
  { status: "Built", tone: "c", title: "SafeDB-CI", role: "CLI developer and documentation lead", points: ["Git-based CLI that monitors and reports database migrations inside CI/CD pipelines.", "Logs schema changes and migration status so every change stays visible and traceable.", "Wrote the install, usage and pipeline integration docs."], tags: ["DevSecOps", "CI/CD", "Git", "CLI"], link: "https://github.com/arju-z/SafeDB-CI" },
  { status: "Built", tone: "c", title: "Vuln-Bank Analysis", role: "Web pentest and reporting", points: ["Deployed an intentionally vulnerable banking app in Docker, found its flaws, and wrote a concise report with steps to reproduce each one."], tags: ["Docker", "Web pentest", "Reporting"] },
  { status: "Ongoing", tone: "a", title: "TryHackMe and CTF practice", role: "Labs on detection, evasion and exploitation basics", points: ["Regular hands-on rooms and CTFs, including Advent of Cyber and c0c0n."], tags: ["TryHackMe", "CTF"] },
  { status: "Ongoing", tone: "a", title: "100 Day Cyber Challenge", role: "One hands-on security task every day", points: ["A daily practice log of labs, tools and write-ups."], tags: ["CTF", "Labs", "Write-ups"] },
  { status: "Built", tone: "c", title: "More builds", role: "Smaller tools and hackathon work", points: ["NASA Space Apps Challenge: real-time celestial body monitoring with NASA’s APIs.", "CV Mitra: hackathon tool that checks resume ATS friendliness, extracts skills and suggests fixes.", "GhostTrack: open-source OSINT tool adapted for my own investigations."], tags: [], links: [["NASA repo", "https://github.com/arju-z/NASA"], ["CV Mitra live", "https://cv-mitra-score-checker.vercel.app/"]] },
] as { status: string; tone: string; title: string; role: string; points: string[]; tags: string[]; link?: string; links?: string[][] }[];

export const EXPERIENCE = [
  { when: "May 2026 to present", title: "Cybersecurity Core Team Member, MuLearn Foundation", points: ["Organise bootcamps and Capture the Flag competitions for cybersecurity learners.", "Deliver live digital forensics sessions with hands-on CTF demos.", "Design forensics and steganography challenges for participants."] },
  { when: "Dec to Dec 2026", title: "Intern, SwiftAnt", points: ["Python Projects for Practical Experience"] },
  { when: "Jan to Feb 2026", title: "Breach Point Analysis Intern, ISAC", points: ["Analysed vulnerabilities and took part in simulated cyberattack scenarios.", "Identified threats and recommended mitigations.", "Studied real-world case studies to inform defensive practice."] },
  { when: "June 2025", title: "Data Science and Machine Learning Intern, Techmagi", points: ["Seven-day internship on data science and machine learning fundamentals."] },
];
export const TRAINING = [
  ["Feb 2026", "PostgreSQL course, University of Michigan"], ["Dec 2025", "Advent of Cyber, TryHackMe"], ["Jul to Oct 2025", "µLearn OWASP Bootcamp"],
  ["Jun to Sep 2025", "ISAC Bug Bounty Program"], ["Feb 2025", "National Cybersecurity Conclave, NIT Calicut"], ["2025", "CS50: Introduction to Cybersecurity"],
];
export const KIT = [
  ["Security work", "Vulnerability assessment, penetration testing, web app security, OWASP Top 10, XSS, CSRF, CORS, bug bounty methodology, threat and risk analysis, digital forensics"],
  ["Tools", "Burp Suite, Nmap, Wireshark, Metasploit, Shodan, Ghidra, Kali Linux"],
  ["Networking", "TCP/IP, DNS, HTTP/HTTPS, firewalls, IDS/IPS, reconnaissance, port scanning, packet analysis"],
  ["Languages", "Python, C, Rust, JavaScript, HTML, CSS, MySQL"],
  ["DevSecOps", "Git, GitHub, Docker, CI/CD, Linux, AWS IAM"],
  ["Design", "Figma for UI and UX"],
];
export const RECOGNITION = [["National Cybersecurity Hackathon, NIT Calicut", "Finalist"], ["HackZero ’26 CTF", "Certificate of Excellence, top 25 of 500"], ["c0c0n CTF", "Participant"]];
export const LEARNING = [["NCBBR Bug Bounty Researcher Program", "ISAC, completed"], ["Google Cybersecurity", "Completed"], ["IBM Pentester", "Completed"], ["NPTEL Cybersecurity and Privacy", "Completed"], ["PostgreSQL", "University of Michigan"], ["CS50: Introduction to Cybersecurity", "Harvard, completed"], ["Advent of Cyber", "TryHackMe"]];

export const CERTS = certs as { title: string; issuer: string; category: string; year: string; file: string }[];

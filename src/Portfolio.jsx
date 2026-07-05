import React, { useState } from "react";

// ─────────────────────────────────────────────────────────────
// Shahnawaz Khan — Cloud / SRE / Platform Engineering Portfolio
// Dark mode · full-width layout · enlarged type scale.
// ─────────────────────────────────────────────────────────────

const METRICS = [
  { value: "21%", label: "infrastructure cost reduction", context: "Accenture" },
  { value: "21 hrs/wk", label: "engineering time reclaimed via Python automation", context: "TCS" },
  { value: "67%", label: "reduction in daily deployment time", context: "TCS" },
  { value: "84%", label: "SLA resolution rate", context: "TCS" },
];

const EXPERIENCE = [
  {
    company: "Accenture",
    role: "Senior Analyst — Cloud Platform / DevOps",
    period: "Dec 2023 — Jun 2025",
    location: "India",
    points: [
      "Drove a 21% reduction in infrastructure costs through rightsizing, resource governance and continuous cost review across cloud environments.",
      "Built and maintained CI/CD pipelines and infrastructure-as-code (Terraform, Ansible) supporting multi-environment deployments.",
      "Improved observability with Prometheus, Grafana and CloudWatch dashboards, tightening alerting and reducing time to detect incidents.",
      "Worked across Kubernetes (EKS/AKS) workloads, automating operational tasks with Python and Bash.",
    ],
  },
  {
    company: "Tata Consultancy Services",
    role: "Systems Engineer — DevOps & Frontend",
    period: "2020 — Dec 2023",
    location: "India",
    points: [
      "Reclaimed 21 engineering hours per week by automating recurring operational workflows in Python.",
      "Cut daily deployment time by 67% by streamlining release pipelines and removing manual steps.",
      "Maintained an 84% SLA resolution rate across production incident queues.",
      "Delivered ReactJS/TypeScript features for enterprise client applications over ~1.5 years of frontend engineering.",
    ],
  },
];

const PROJECTS = [
  {
    name: "SCOPE",
    status: "active",
    tag: "MSc Capstone · AWS Lambda",
    stack: ["AWS Lambda", "Python", "CloudWatch", "Statistics"],
    description:
      "A cost-aware performance testing framework for serverless functions. Runs an adaptive testing loop across four Lambda memory tiers with coefficient-of-variation stopping criteria, producing statistically reliable cost–performance trade-off data and actionable configuration guidelines.",
  },
  {
    name: "DNS Management & Monitoring Platform",
    status: "active",
    tag: "Side project · AWS",
    stack: ["Route 53", "Terraform", "Python", "CloudWatch"],
    description:
      "A platform for managing and monitoring DNS records on AWS, provisioned end-to-end with Terraform. Automates record lifecycle operations and surfaces health and change monitoring through custom tooling.",
  },
];

const SKILLS = [
  { group: "Cloud", items: ["AWS", "Azure", "Serverless / Lambda", "EKS · AKS"] },
  { group: "Infrastructure as Code", items: ["Terraform", "Ansible", "CloudFormation"] },
  { group: "CI/CD & Automation", items: ["GitHub Actions", "Jenkins", "Python", "Bash"] },
  { group: "Observability", items: ["Prometheus", "Grafana", "CloudWatch"] },
  { group: "Frontend", items: ["ReactJS", "TypeScript", "JavaScript"] },
  { group: "Currently learning", items: ["Go", "AWS Solutions Architect Associate"] },
];

// Dark palette
const C = {
  bg: "#0C0E10",
  ink: "#E7E9EC",
  body: "#B9BEC5",
  muted: "#8B9199",
  faint: "#5C6269",
  green: "#34C08E",
  amber: "#F59E0B",
};

const StatusDot = ({ ok = true }) => (
  <span
    className="inline-block w-2 h-2 rounded-full mr-2 align-middle"
    style={{ backgroundColor: ok ? C.green : C.amber }}
  />
);

export default function Portfolio() {
  const [copied, setCopied] = useState(false);
  const email = "khan.ggshahnawaz@gmail.com"; // TODO: replace

  const copyEmail = () => {
    navigator.clipboard?.writeText(email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div style={{ backgroundColor: C.bg, color: C.ink }} className="min-h-screen antialiased">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@500;700;800&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');
        html { scroll-behavior: smooth; scroll-padding-top: 24px; }
        .display { font-family: 'Schibsted Grotesk', sans-serif; letter-spacing: -0.02em; }
        .body-font { font-family: 'Inter', sans-serif; }
        .mono { font-family: 'IBM Plex Mono', monospace; }
        .hairline { border-color: #24272B; }
        .hover-light:hover { background-color: rgba(255,255,255,0.05); }
        .hover-white:hover { color: #E7E9EC; }
        .card:hover { border-color: #383D43; }
        ::selection { background: rgba(52,192,142,0.3); }
        @media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
      `}</style>

      <div className="body-font w-full px-6 md:px-12 lg:px-20 xl:px-28">
        {/* ── Status bar ───────────────────────────── */}
        <header className="flex flex-wrap items-center justify-between gap-3 py-6 border-b hairline">
          <span className="mono text-sm" style={{ color: C.muted }}>
            <StatusDot /> shahnawaz — operational · Dublin, IE
          </span>
          <nav className="mono text-sm flex gap-6" style={{ color: C.muted }}>
            <a href="#experience" className="hover-white transition-colors">experience</a>
            <a href="#projects" className="hover-white transition-colors">projects</a>
            <a href="#skills" className="hover-white transition-colors">skills</a>
            <a href="#contact" className="hover-white transition-colors">contact</a>
          </nav>
        </header>

        {/* ── Hero ─────────────────────────────────── */}
        <section className="pt-24 pb-20">
          <p className="mono text-sm mb-6" style={{ color: C.green }}>
            SRE · DEVOPS · CLOUD PLATFORM ENGINEERING
          </p>
          <h1 className="display text-5xl md:text-7xl xl:text-8xl font-extrabold leading-tight">
            I build cloud infrastructure that stays cheap, observable and reliable.
          </h1>
          <p className="mt-8 text-xl md:text-2xl max-w-4xl leading-relaxed" style={{ color: C.muted }}>
            Shahnawaz Khan — 4+ years across DevOps, SRE and frontend engineering at Accenture and TCS,
            now finishing an MSc in Cloud Computing in Dublin. I care about cost-aware architecture,
            automation that removes real toil, and metrics that mean something.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="mono text-base px-6 py-3 rounded-md font-medium"
              style={{ backgroundColor: C.green, color: "#0C0E10" }}
            >
              View projects →
            </a>
            <a
              href="#contact"
              className="mono text-base px-6 py-3 rounded-md border hairline hover-light transition-colors"
              style={{ color: C.ink }}
            >
              Get in touch
            </a>
          </div>
        </section>

        {/* ── Metrics readout ──────────────────────── */}
        <section className="border-t border-b hairline py-12 grid grid-cols-2 md:grid-cols-4 gap-10">
          {METRICS.map((m) => (
            <div key={m.label}>
              <p className="mono text-4xl xl:text-5xl font-medium" style={{ color: C.green }}>{m.value}</p>
              <p className="mt-3 text-base leading-snug" style={{ color: C.body }}>{m.label}</p>
              <p className="mono text-sm mt-2" style={{ color: C.faint }}>{m.context}</p>
            </div>
          ))}
        </section>

        {/* ── Experience ───────────────────────────── */}
        <section id="experience" className="py-20">
          <h2 className="mono text-sm mb-12" style={{ color: C.muted }}>/ EXPERIENCE</h2>
          <div className="space-y-16">
            {EXPERIENCE.map((job) => (
              <div key={job.company} className="grid md:grid-cols-[300px_1fr] gap-6">
                <div>
                  <h3 className="display text-2xl font-bold">{job.company}</h3>
                  <p className="mono text-sm mt-2" style={{ color: C.muted }}>{job.period}</p>
                </div>
                <div>
                  <p className="font-semibold text-lg">{job.role}</p>
                  <ul className="mt-4 space-y-3 text-base leading-relaxed" style={{ color: C.body }}>
                    {job.points.map((p, i) => (
                      <li key={i} className="pl-5 relative">
                        <span className="absolute left-0" style={{ color: C.green }}>—</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Projects ─────────────────────────────── */}
        <section id="projects" className="py-20 border-t hairline">
          <h2 className="mono text-sm mb-12" style={{ color: C.muted }}>/ PROJECTS</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {PROJECTS.map((proj) => (
              <div key={proj.name} className="card border hairline rounded-lg p-8 transition-colors">
                <div className="flex items-center justify-between">
                  <h3 className="display text-xl xl:text-2xl font-bold">{proj.name}</h3>
                  <span className="mono text-sm" style={{ color: proj.status === "active" ? C.green : C.faint }}>
                    <StatusDot ok={proj.status === "active"} />
                    {proj.status === "active" ? "in progress" : "shipped"}
                  </span>
                </div>
                <p className="mono text-sm mt-2" style={{ color: C.faint }}>{proj.tag}</p>
                <p className="mt-5 text-base leading-relaxed" style={{ color: C.body }}>{proj.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {proj.stack.map((s) => (
                    <span key={s} className="mono text-sm px-2.5 py-1 rounded border hairline" style={{ color: C.muted }}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Skills ───────────────────────────────── */}
        <section id="skills" className="py-20 border-t hairline">
          <h2 className="mono text-sm mb-12" style={{ color: C.muted }}>/ SKILLS</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-x-10 gap-y-12">
            {SKILLS.map((s) => (
              <div key={s.group}>
                <p className="font-semibold text-lg mb-4">{s.group}</p>
                <ul className="space-y-2 text-base" style={{ color: C.muted }}>
                  {s.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ── Education & Certs ────────────────────── */}
        <section className="py-20 border-t hairline grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="mono text-sm mb-8" style={{ color: C.muted }}>/ EDUCATION</h2>
            <p className="font-semibold text-lg">MSc Cloud Computing</p>
            <p className="text-base mt-2" style={{ color: C.muted }}>
              National College of Ireland, Dublin · graduating August 2026
            </p>
          </div>
          <div>
            <h2 className="mono text-sm mb-8" style={{ color: C.muted }}>/ CERTIFICATIONS</h2>
            <p className="text-base">
              <StatusDot /> Microsoft Certified: Azure Developer Associate
            </p>
            <p className="text-base mt-3" style={{ color: C.muted }}>
              <StatusDot ok={false} /> AWS Solutions Architect Associate — in progress
            </p>
          </div>
        </section>

        {/* ── Contact ──────────────────────────────── */}
        <section id="contact" className="py-24 border-t hairline text-center">
          <h2 className="display text-4xl xl:text-5xl font-bold">Let's talk infrastructure.</h2>
          <p className="mt-5 text-base max-w-lg mx-auto" style={{ color: C.muted }}>
            Open to SRE, DevOps and Cloud Platform roles in Ireland.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <button
              onClick={copyEmail}
              className="mono text-base px-6 py-3 rounded-md font-medium"
              style={{ backgroundColor: C.green, color: "#0C0E10" }}
            >
              {copied ? "Copied ✓" : "Copy email"}
            </button>
            <a
              href="https://www.linkedin.com/in/shahnawaz-infra-engineer/" target="_blank" rel="noopener noreferrer"
              className="mono text-base px-6 py-3 rounded-md border hairline hover-light transition-colors"
              style={{ color: C.ink }}
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/KhanShahnawaz0703" target="_blank" rel="noopener noreferrer"
              className="mono text-base px-6 py-3 rounded-md border hairline hover-light transition-colors"
              style={{ color: C.ink }}
            >
              GitHub
            </a>
          </div>
        </section>

        <footer className="py-8 border-t hairline mono text-sm flex justify-between" style={{ color: C.faint }}>
          <span>© 2026 Shahnawaz Khan</span>
          <span><StatusDot /> all systems normal</span>
        </footer>
      </div>
    </div>
  );
}
"use client";

import { useEffect, useState } from "react";
import { FaArrowRight, FaGithub, FaLinkedin, FaFilePdf } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const resume = "/Dinkar_Pai_Portfolio_Resume.pdf";
const github = "https://github.com/Dinkarpai";
const linkedIn = "https://www.linkedin.com/in/dinkarnpai/";
const sampleLogs = [
  ["09:00:01", "INFO", "Application started"],
  ["09:01:12", "WARNING", "Disk usage at 80%"],
  ["09:02:45", "ERROR", "Database connection failed"],
  ["09:03:10", "INFO", "Retrying connection"],
  ["09:04:33", "ERROR", "Database connection failed"],
  ["09:05:20", "WARNING", "High memory usage"],
  ["09:06:00", "INFO", "User login successful"],
  ["09:07:18", "ERROR", "API timeout occurred"],
  ["09:08:40", "INFO", "Scheduled task completed"],
] as const;
type Filter = "ALL" | "INFO" | "WARNING" | "ERROR";
const filters: Filter[] = ["ALL", "INFO", "WARNING", "ERROR"];
const roles = [
  {
    date: "2019 – 2022", category: "ENTERPRISE TECHNOLOGY", title: "Level 2 Enterprise Support", organization: "Supporting Orange Business Services customers",
    bullets: [
      "Supported enterprise voice and collaboration services across Microsoft Teams Phone and Cisco CUCM, investigating external calling and connectivity issues.",
      "Reviewed SolarWinds voice gateway alerts and customer-reported symptoms to assess service impact and isolate affected users or sites.",
      "Prioritized incidents and service requests against SLA targets, documenting diagnostic findings, changes and resolution details in ServiceNow.",
      "Coordinated with Level 3 engineers and vendors on complex escalations, keeping customers informed through service restoration.",
      "Shared recurring issues and diagnostic observations with engineering teams to support problem management and root-cause investigations.",
    ],
    tools: ["ServiceNow", "SolarWinds", "Microsoft Teams Phone", "Cisco CUCM", "ITSM"],
  },
  {
    date: "SEP – DEC 2024", category: "APPLIED AI CO-OP", title: "AI Analysis Intern", organization: "Semper8 International · Toronto",
    bullets: [
      "Prepared text data with Python and SQL for a sentiment-analysis proof of concept.",
      "Reviewed classification results and documented model limitations and inconsistencies.",
      "Created visual summaries and written findings to communicate testing results and support prototype evaluation.",
    ],
    tools: ["Python", "SQL", "Data analysis", "NLP"],
  },
  {
    date: "OCT 2023 – PRESENT", category: "CUSTOMER-FACING OPERATIONS", title: "Concessions Attendant", organization: "Maple Leaf Sports & Entertainment · Toronto",
    bullets: [
      "Serve guests during high-volume sporting events, resolving routine concerns with patience and clear communication.",
      "Process transactions accurately and coordinate with teammates on orders, inventory and service readiness during peak periods.",
    ],
    tools: ["Customer service", "Team coordination", "High-volume operations"],
  },
];
const skills = [
  { code: "01", title: "Incident & service operations", description: "Professional experience", items: ["ServiceNow", "Incident triage", "SLA tracking", "Problem & change management", "Escalation coordination", "Technical documentation"] },
  { code: "02", title: "Enterprise support", description: "Professional experience", items: ["SolarWinds", "Microsoft Teams Phone", "Cisco CUCM", "VoIP", "Windows", "Connectivity troubleshooting"] },
  { code: "03", title: "Cloud, data & automation", description: "Education and personal projects", items: ["Azure Fundamentals", "AWS", "Docker", "Kubernetes", "Linux", "Python", "SQL", "Power BI", "REST APIs"] },
];
const education = [
  ["AZ-900", "Microsoft Certified: Azure Fundamentals", "Microsoft · Certification", "Cloud concepts, services, governance and security foundations"],
  ["2025", "Postgraduate Diploma in Applied Artificial Intelligence", "George Brown College · Toronto", "Machine learning, data analysis and practical AI applications"],
  ["2023", "Postgraduate Diploma in Cloud Computing", "George Brown College · Toronto", "Cloud infrastructure, containers and deployment fundamentals"],
  ["2018", "Bachelor of Engineering", "Rajiv Gandhi Institute of Technology · Mumbai", "Electronics and Telecommunications"],
];

function Tags({ items }: { items: string[] }) {
  return <ul className="tags" aria-label="Technologies">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}
function External({ href, children }: { href: string; children: React.ReactNode }) {
  return <a className="text-link" href={href} target="_blank" rel="noreferrer">{children}<FaArrowRight aria-hidden="true" /></a>;
}
function LogDemo() {
  const [filter, setFilter] = useState<Filter>("ALL");
  const rows = sampleLogs.filter(row => filter === "ALL" || row[1] === filter);
  return (
    <div className="log-demo" aria-label="Interactive sample log viewer">
      <div className="log-head"><span><i className="live-dot" /> Log analyzer</span><span className="small-label">SAMPLE DATA</span></div>
      <div className="log-stats">
        {(["INFO", "WARNING", "ERROR"] as const).map(level => <div key={level} className="log-stat"><span className={"severity " + level.toLowerCase()}>{level}</span><strong>{sampleLogs.filter(row => row[1] === level).length}</strong></div>)}
      </div>
      <div className="filter-row" aria-label="Filter by severity">
        {filters.map(level => <button key={level} type="button" aria-pressed={filter === level} onClick={() => setFilter(level)}>{level === "ALL" ? "All logs" : level}</button>)}
      </div>
      <div className="log-table" aria-live="polite">
        <div className="log-caption">{rows.length} of {sampleLogs.length} records · 23 Mar 2026</div>
        {rows.map(([time, severity, message]) => <div className="log-row" key={time}><time>{time}</time><span className={"severity " + severity.toLowerCase()}>{severity}</span><span>{message}</span></div>)}
      </div>
      <div className="log-foot"><span>Top error: <b>Database connection failed ×2</b></span><a href={github + "/log-file-analyzer-python/blob/main/output/log_summary.csv"} target="_blank" rel="noreferrer">View CSV ↗</a></div>
    </div>
  );
}
function MonitoringGraphic() {
  return (
    <div className="monitor-card hero-enter" aria-label="Illustrative incident triage workflow">
      <div className="monitor-top"><div className="window-dots"><i/><i/><i/></div><span>OPERATIONS WORKSPACE</span><span className="mini-pill">Illustration</span></div>
      <div className="monitor-body">
        <div className="monitor-heading"><div><p className="small-label">SERVICE OPERATIONS</p><h2>From signal to resolution.</h2></div><span className="pulse-icon" aria-hidden="true">↗</span></div>
        <div className="signal-chart" aria-hidden="true">
          <svg viewBox="0 0 450 100" preserveAspectRatio="none">
            <defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#4f72f5" stopOpacity=".25"/><stop offset="1" stopColor="#4f72f5" stopOpacity="0"/></linearGradient></defs>
            <path d="M0 77 L35 70 L55 76 L90 52 L120 62 L145 25 L175 49 L205 46 L225 70 L260 32 L290 45 L325 15 L350 38 L385 26 L415 41 L450 15 L450 100 L0 100 Z" fill="url(#area)"/>
            <path className="signal-path" d="M0 77 L35 70 L55 76 L90 52 L120 62 L145 25 L175 49 L205 46 L225 70 L260 32 L290 45 L325 15 L350 38 L385 26 L415 41 L450 15" fill="none" stroke="#355ce5" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" pathLength="1"/>
          </svg>
        </div>
        <div className="workflow">
          {["Detect", "Triage", "Escalate", "Restore"].map((step, i) => <div className="workflow-step" key={step} style={{"--step":i} as React.CSSProperties}><span>{String(i+1).padStart(2,"0")}</span><b>{step}</b></div>)}
        </div>
        <div className="monitor-footer"><span><i className="live-dot" /> Monitoring</span><span>Ticket ownership · SLA tracking</span></div>
      </div>
    </div>
  );
}

export default function Home() {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          (entry.target as HTMLElement).classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  return (
    <div className="portfolio">
      <a className="skip" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="nav-shell"><a className="brand" href="#main"><span className="brand-mark">DP<span>.</span></span><span>Dinkar Pai<small>IT OPERATIONS</small></span></a>
          <nav aria-label="Main navigation"><a href="#projects">Projects</a><a href="#experience">Experience</a><a href="#skills">Skills</a><a href="#education">Education</a></nav>
          <a className="nav-cta" href={resume} target="_blank" rel="noreferrer"><FaFilePdf aria-hidden="true"/> Résumé</a>
        </div>
      </header>
      <main id="main" className="shell">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow hero-enter"><span className="live-dot"/> TORONTO, ON · IT SUPPORT & OPERATIONS</p>
            <h1 id="hero-title" className="hero-enter">Dinkar Pai<span>.</span></h1>
            <p className="hero-role hero-enter">Keeping technology<br className="desktop-break"/> <em>reliable.</em></p>
            <p className="hero-desc hero-enter">Level 2 enterprise support professional with nearly four years supporting Orange Business Services customers. I combine incident management, infrastructure monitoring and customer-focused troubleshooting with postgraduate cloud and applied AI education.</p>
            <div className="hero-actions hero-enter"><a className="button primary" href={resume} target="_blank" rel="noreferrer"><FaFilePdf aria-hidden="true"/> View résumé</a><a className="button secondary" href="#projects">Explore projects <FaArrowRight aria-hidden="true"/></a></div>
            <div className="hero-links hero-enter"><a href={linkedIn} target="_blank" rel="noreferrer"><FaLinkedin aria-hidden="true"/> LinkedIn</a><a href={github} target="_blank" rel="noreferrer"><FaGithub aria-hidden="true"/> GitHub</a><a href="mailto:pai24rohit@gmail.com"><MdEmail aria-hidden="true"/> Email</a></div>
          </div>
          <MonitoringGraphic/>
        </section>
        <section className="proof-strip" aria-label="Key qualifications">
          <div><b>Nearly 4 years</b><span>Enterprise technical support</span></div>
          <div><b>AZ-900</b><span>Azure Fundamentals certified</span></div>
          <div><b>2 postgrad diplomas</b><span>Cloud Computing & Applied AI</span></div>
        </section>

        <section id="projects" className="section" aria-labelledby="projects-title">
          <div className="section-head" data-reveal><div><p className="eyebrow">01 / PROJECTS</p><h2 id="projects-title">Built for operational problems.</h2></div><p>Personal and academic work that connects troubleshooting, software, cloud and data. Demonstrations use sample data, not customer information.</p></div>
          <article className="feature-card" data-reveal>
            <div className="feature-copy"><span className="category">FEATURED · PERSONAL PROTOTYPE</span><h3>AI Incident Log Analyzer</h3><p>Explores how machine learning and similarity-based retrieval can support incident triage: classify issues, estimate severity and impact, and suggest a priority and possible resolution.</p><Tags items={["Python", "FastAPI", "Streamlit", "Scikit-learn", "Dockerfile"]}/><div className="project-links"><External href={github + "/AI-incident-analyser"}>View source</External><span className="project-note">Prototype; not a production system.</span></div></div>
            <div className="incident-preview"><div className="preview-head"><span><i className="live-dot"/> Example incident</span><span className="mini-pill">Illustrative</span></div><div className="sample-input"><span>INPUT · SAMPLE</span><p>Multiple users cannot access payroll and HR applications after an SSO outage.</p></div><div className="incident-output"><div><span>Category</span><b>Authentication</b></div><div><span>Impact</span><b>Multiple users</b></div><div><span>Severity</span><b>High</b></div><div><span>Suggested priority</span><b className="priority">P2</b></div></div><p className="resolution"><b>Suggested next step</b><br/>Restore SSO service and validate identity provider.</p><small>Example from project documentation; not a live prediction.</small></div>
          </article>
          <article className="feature-card log-feature" data-reveal><div className="feature-copy"><span className="category">IT OPERATIONS · INTERACTIVE SAMPLE</span><h3>Python Log File Analyzer</h3><p>Parses application logs, counts records by severity, identifies repeated error messages and exports a CSV summary. Try filtering the actual sample records from my repository.</p><Tags items={["Python", "Regular expressions", "CSV", "Log analysis"]}/><External href={github + "/log-file-analyzer-python"}>View source</External></div><LogDemo/></article>
          <div className="project-grid">
            <article className="project-card" data-reveal><div className="project-visual api-visual"><span className="small-label">API ENDPOINTS · REPOSITORY</span><div><b className="method post">POST</b><code>/tickets</code><span>Create</span></div><div><b className="method get">GET</b><code>/tickets</code><span>List</span></div><div><b className="method put">PUT</b><code>/tickets/&#123;ticket_id&#125;</code><span>Update</span></div><div><b className="method delete">DELETE</b><code>/tickets/&#123;ticket_id&#125;</code><span>Delete</span></div></div><span className="category">BACKEND · ITSM WORKFLOW</span><h3>Incident Ticket Tracker API</h3><p>A FastAPI and SQLite prototype for creating, viewing, updating and deleting support tickets. The API captures status, priority and assignment; Swagger UI supports local testing.</p><Tags items={["FastAPI", "SQLite", "Pydantic", "REST API"]}/><External href={github+"/incident-ticket-tracker-api"}>View source</External></article>
            <article className="project-card" data-reveal><div className="project-visual reporting-visual"><span className="small-label">ILLUSTRATIVE REPORT · NOT LIVE DATA</span><div className="report-bars" aria-hidden="true">{[["Access",62],["Network",84],["Voice",45],["App",70]].map(([label,value])=><div key={label}><span>{label}</span><i style={{"--width":value+"%"} as React.CSSProperties}/></div>)}</div><div className="report-footer">Ticket categories · sample visualization</div></div><span className="category">OPERATIONS REPORTING</span><h3>Power BI Incident Dashboard</h3><p>Built measures and visuals to summarize incident volumes and recurring ticket patterns. The illustration shows how incident categories could be visualized, rather than a screenshot of the original report.</p><Tags items={["Power BI", "Incident reporting", "Data visualization"]}/></article>
            <article className="project-card" data-reveal><div className="project-visual cloud-visual"><span className="small-label">ACADEMIC DEPLOYMENT</span><div className="cloud-flow"><span>AWS</span><i>→</i><span>Docker</span><i>→</i><span>Kubernetes</span></div><div className="deployment-line"><i className="live-dot"/> Container deployment · configuration checks</div></div><span className="category">CLOUD COMPUTING · COLLEGE PROJECT</span><h3>Cloud Application Deployment</h3><p>Deployed and validated a containerized web application using AWS, Docker and Kubernetes; investigated configuration issues and documented setup and troubleshooting steps.</p><Tags items={["AWS", "Docker", "Kubernetes", "Linux"]}/></article>
            <article className="project-card" data-reveal><div className="project-visual guard-visual"><span className="small-label">LOG MONITORING · DRY-RUN MODE</span><div className="guard-row"><span>01</span> Nginx access log</div><div className="guard-row"><span>02</span> Rule and AI classification</div><div className="guard-row"><span>03</span> Inspect detection</div></div><span className="category">SECURITY MONITORING · PROTOTYPE</span><h3>Nginx AI Guard</h3><p>A Python prototype for monitoring Nginx access logs and identifying suspicious requests. Dry-run mode enables inspection of detections without blocking traffic.</p><Tags items={["Python", "Nginx", "Log monitoring"]}/><External href={github+"/nginx-ai-guard"}>View source</External></article>
          </div>
          <div className="more-projects"><External href={github}>Explore all GitHub repositories</External></div>
        </section>

        <section id="experience" className="section" aria-labelledby="experience-title"><div className="section-head" data-reveal><div><p className="eyebrow">02 / EXPERIENCE</p><h2 id="experience-title">How I support people and systems.</h2></div><p>Enterprise operations experience, hands-on technical learning and a commitment to customer service.</p></div>
          <div className="timeline">{roles.map(role=><article className="role-card" key={role.title} data-reveal><div className="role-meta"><span className="timeline-dot"/><span className="category">{role.category}</span><span className="role-date">{role.date}</span></div><div><h3>{role.title}</h3><p className="organization">{role.organization}</p><ul className="role-bullets">{role.bullets.map(bullet=><li key={bullet}>{bullet}</li>)}</ul><Tags items={role.tools}/></div></article>)}</div>
        </section>
        <section id="skills" className="section" aria-labelledby="skills-title"><div className="section-head" data-reveal><div><p className="eyebrow">03 / TECHNICAL TOOLKIT</p><h2 id="skills-title">Skills with context.</h2></div><p>Enterprise tools I have worked with professionally, alongside cloud and software skills developed in education and personal projects.</p></div><div className="skill-grid">{skills.map(skill=><article className="skill-card" data-reveal key={skill.code}><span className="skill-number">{skill.code}</span><h3>{skill.title}</h3><p>{skill.description}</p><Tags items={skill.items}/></article>)}</div></section>
        <section id="education" className="section" aria-labelledby="education-title"><div className="section-head" data-reveal><div><p className="eyebrow">04 / EDUCATION & CERTIFICATION</p><h2 id="education-title">A foundation for what&apos;s next.</h2></div></div><div className="education-grid">{education.map(([year,title,issuer,desc])=><article className="education-card" data-reveal key={title}><span className="education-year">{year}</span><div><h3>{title}</h3><p className="organization">{issuer}</p><p>{desc}</p></div></article>)}</div></section>
        <section id="contact" className="contact-card" data-reveal><div><p className="eyebrow">05 / CONTACT</p><h2>Let&apos;s connect.</h2><p>Interested in IT operations, technical support, service reliability and cloud infrastructure roles in Toronto or remote across Canada.</p></div><div className="contact-actions"><a className="button primary" href="mailto:pai24rohit@gmail.com"><MdEmail aria-hidden="true"/> Email me</a><a className="button secondary" href={linkedIn} target="_blank" rel="noreferrer"><FaLinkedin aria-hidden="true"/> LinkedIn</a><a className="button secondary" href={github} target="_blank" rel="noreferrer"><FaGithub aria-hidden="true"/> GitHub</a></div></section>
      </main>
      <footer className="site-footer shell"><span>© Dinkar Pai · Toronto, Canada</span><a href="#main">Back to top ↑</a></footer>
    </div>
  );
}
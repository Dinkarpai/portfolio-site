"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { FaArrowRight, FaGithub, FaLinkedin, FaFilePdf } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const resume = "/Dinkar_Pai_Portfolio_Resume.pdf";
const github = "https://github.com/Dinkarpai";
const linkedIn = "https://www.linkedin.com/in/dinkarnpai/";
type Evidence = { label: string; src: string; width: number; height: number; alt: string; caption: string };
const featuredProjects = [
  {
    id: "ai-incident-analyzer",
    category: "IT OPERATIONS · APPLIED AI",
    title: "AI Incident Log Analyzer",
    description: "Built and tested a machine learning prototype for incident triage. It classifies technical incident descriptions, estimates impact and severity, assigns a suggested priority, and retrieves relevant resolution suggestions. The application supports individual incidents, CSV batches and visual reporting.",
    highlights: ["FastAPI and Streamlit communicate over a Docker Compose network.", "Model training runs during the container build; the backend health check gates startup.", "Single and batch incident analysis tested with sample data."],
    tags: ["Python", "FastAPI", "Streamlit", "Scikit-learn", "Docker Compose"],
    repo: github + "/AI-incident-analyser",
    note: "Locally tested prototype · predictions require human review.",
    evidence: [
      { label: "Single incident", src: "/projects/incident-analyzer-single.png", width: 1440, height: 1000, alt: "Actual Streamlit incident analysis with severity, priority, impact estimates and model confidence.", caption: "Actual application screenshot · sample incident classification and resolution." },
      { label: "Batch analysis", src: "/projects/incident-analyzer-batch.png", width: 1440, height: 1000, alt: "Actual Streamlit CSV incident batch analysis and prediction results.", caption: "CSV batch processing with sample incidents." },
      { label: "Charts", src: "/projects/incident-analyzer-charts.png", width: 1440, height: 1000, alt: "Actual charts displaying incident categories, severity and priorities.", caption: "Incident patterns visualized using sample data." }
    ]
  },
  {
    id: "cloud-application-deployment",
    category: "CLOUD COMPUTING · HANDS-ON DEPLOYMENT",
    title: "Cloud Application Deployment",
    description: "Recreated my postgraduate cloud deployment project by building two versioned Docker images and running a containerized HTTP status application on an AWS EC2-hosted K3s Kubernetes cluster. Configured network access, readiness and liveness probes, and a NodePort Service for two application replicas.",
    highlights: ["Successfully rolled out release 2.0 on EC2 after diagnosing memory pressure and resizing the instance.", "Verified pod-level recovery by deleting one replica and observing automatic replacement.", "Documented repeatable deployment, testing and resource cleanup."],
    tags: ["AWS EC2", "Docker", "Kubernetes / K3s", "Linux", "kubectl"],
    repo: github + "/aws-docker-kubernetes-lab",
    note: "Verified personal lab inspired by college coursework · single node, not EKS or production HA.",
    evidence: [
      { label: "Live release 2.0", src: "/projects/cloud-release.png", width: 2048, height: 1023, alt: "Deployed Cloud Service Status webpage on EC2 showing release 2.0, live pod name and uptime.", caption: "Actual EC2-hosted application, after successful rollout." },
      { label: "Pod recovery", src: "/projects/cloud-pod-recovery.png", width: 1312, height: 406, alt: "kubectl terminal output showing a deleted application pod and its healthy replacement.", caption: "Controlled pod replacement; two replicas returned to Running." },
      { label: "Service", src: "/projects/cloud-service.png", width: 1378, height: 192, alt: "Kubernetes Service output showing NodePort mapping 80 to 30080.", caption: "Actual Kubernetes Service configuration." }
    ]
  },
  {
    id: "financial-news-sentiment",
    category: "APPLIED AI · NATURAL LANGUAGE PROCESSING",
    title: "Financial News Sentiment Analysis",
    description: "Trained a logistic regression model to classify financial news headlines as positive, neutral or negative. Used TF-IDF text features and class weighting, then evaluated classification results with a validation confusion matrix and class distribution plots.",
    highlights: ["Prepared text features from a public financial news sentiment dataset.", "Compared predicted labels with validation labels to identify classification errors.", "Visualized class imbalance and model performance as part of the evaluation."],
    tags: ["Python", "NLP", "TF-IDF", "Logistic Regression", "Matplotlib"],
    repo: github + "/news-sentiment-analysis-logictic-regmodel",
    note: "Machine learning experiment · evaluation plots from the repository.",
    evidence: [
      { label: "Confusion matrix", src: "/projects/sentiment-confusion-matrix.png", width: 800, height: 600, alt: "Actual validation confusion matrix heatmap with three numerical sentiment labels.", caption: "Original validation confusion matrix from the project repository." },
      { label: "Class distribution", src: "/projects/sentiment-class-distribution.png", width: 800, height: 600, alt: "Original financial news sentiment class distribution chart.", caption: "Original class distribution plot used to examine data balance." }
    ]
  }
] satisfies Array<{ id: string; category: string; title: string; description: string; highlights: string[]; tags: string[]; repo: string; note: string; evidence: Evidence[] }>;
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
function ProjectEvidence({ evidence, projectTitle }: { evidence: Evidence[]; projectTitle: string }) {
  const [active, setActive] = useState(0);
  const item = evidence[active];
  return (
    <div className="evidence-panel" aria-label={projectTitle + " project evidence"}>
      <div className="evidence-header"><span><i className="live-dot"/> Project evidence</span><span className="small-label">REAL OUTPUT</span></div>
      <div className="evidence-tabs" aria-label="Select screenshot">
        {evidence.map((entry, index) => <button type="button" key={entry.label} aria-pressed={index === active} onClick={() => setActive(index)}>{entry.label}</button>)}
      </div>
      <a className="evidence-image" href={item.src} target="_blank" rel="noreferrer" aria-label={"Open full-size " + item.label}>
        <Image key={item.src} src={item.src} width={item.width} height={item.height} alt={item.alt} unoptimized />
      </a>
      <div className="evidence-caption" aria-live="polite"><span>{item.caption}</span><a href={item.src} target="_blank" rel="noreferrer">Full size ↗</a></div>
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
          <div className="section-head" data-reveal><div><p className="eyebrow">01 / PROJECTS</p><h2 id="projects-title">Three projects. Three disciplines.</h2></div><p>A focused selection of projects connecting enterprise support, cloud infrastructure and applied machine learning. Explore actual application screenshots and evaluation results.</p></div>
          {featuredProjects.map((project, index) => (
            <article className="feature-card featured-project" key={project.id} id={project.id} data-reveal>
              <div className="feature-copy">
                <span className="category">{String(index + 1).padStart(2, "0")} / {project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className="project-highlights">{project.highlights.map(item => <li key={item}>{item}</li>)}</ul>
                <Tags items={project.tags}/>
                <div className="project-links"><a className="button secondary project-source" href={project.repo} target="_blank" rel="noreferrer"><FaGithub aria-hidden="true"/> GitHub repository <FaArrowRight aria-hidden="true"/></a></div>
                <p className="project-note project-disclaimer">{project.note}</p>
              </div>
              <ProjectEvidence evidence={project.evidence} projectTitle={project.title}/>
            </article>
          ))}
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
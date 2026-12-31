"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { FaArrowRight, FaGithub, FaLinkedin, FaFilePdf } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { translate, type Language } from "./translations";

type Translator = (text: string) => string;
const languageEvent = "portfolio-language";
function currentLanguage(): Language {
  return new URLSearchParams(window.location.search).get("lang") === "fr" ? "fr" : "en";
}
function subscribeLanguage(onChange: () => void) {
  window.addEventListener(languageEvent, onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    window.removeEventListener(languageEvent, onChange);
    window.removeEventListener("popstate", onChange);
  };
}
function changeLanguage(language: Language) {
  const url = new URL(window.location.href);
  if (language === "fr") url.searchParams.set("lang", "fr");
  else url.searchParams.delete("lang");
  if (url.href !== window.location.href) {
    window.history.pushState(null, "", url);
    window.dispatchEvent(new Event(languageEvent));
  }
}
function LanguageSwitch({ language }: { language: Language }) {
  return <div className="language-switch" role="group" aria-label={language === "fr" ? "Langue du site" : "Site language"}>
    <button type="button" lang="en" aria-label="English" aria-pressed={language === "en"} onClick={() => changeLanguage("en")}>EN</button>
    <button type="button" lang="fr-CA" aria-label="Français" aria-pressed={language === "fr"} onClick={() => changeLanguage("fr")}>FR</button>
  </div>;
}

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
    "id": "financial-news-sentiment",
    "category": "APPLIED AI · NATURAL LANGUAGE PROCESSING",
    "title": "Financial News Sentiment Analysis",
    "description": "Built and tested a financial-news sentiment classifier with an interactive FastAPI dashboard, single-headline predictions, batch CSV analysis and downloadable reports.",
    "highlights": [
      "Trained on 9,543 texts using TF-IDF and class-weighted logistic regression.",
      "Achieved 79.31% accuracy and 0.733 macro F1 on 2,388 held-out validation texts.",
      "Validated single predictions and batch reports with eight automated tests."
    ],
    "tags": [
      "Python",
      "NLP",
      "TF-IDF",
      "Logistic Regression",
      "FastAPI",
      "Matplotlib",
      "CSV reporting"
    ],
    "repo": "https://github.com/Dinkarpai/news-sentiment-analysis-logictic-regmodel",
    "note": "Locally tested NLP prototype · evaluated December 31, 2026 · not investment advice.",
    "evidence": [
      {
        "label": "Dashboard",
        "src": "/projects/sentiment-dashboard.png",
        "width": 2364,
        "height": 1370,
        "alt": "Live local dashboard showing model metrics and a headline prediction.",
        "caption": "Actual local application with 79.31% validation accuracy."
      },
      {
        "label": "Batch analysis",
        "src": "/projects/sentiment-batch.png",
        "width": 2364,
        "height": 1484,
        "alt": "Batch CSV report showing predicted sentiment for 12 synthetic headlines.",
        "caption": "Actual batch demo · 12 synthetic headlines and downloadable results."
      },
      {
        "label": "Confusion matrix",
        "src": "/projects/sentiment-confusion-matrix.png",
        "width": 1088,
        "height": 1047,
        "alt": "Validation confusion matrix with bearish, bullish and neutral labels.",
        "caption": "Held-out validation confusion matrix · 2,388 texts."
      },
      {
        "label": "Model evaluation",
        "src": "/projects/sentiment-evaluation.png",
        "width": 2128,
        "height": 944,
        "alt": "Validation class distribution and precision, recall and F1 by sentiment.",
        "caption": "Per-class performance and comparison with the majority-class baseline."
      }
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

function Tags({ items, t }: { items: string[]; t: Translator }) {
  return <ul className="tags" aria-label={t("Technologies")}>{items.map(item => <li key={item}>{t(item)}</li>)}</ul>;
}
function External({ href, children }: { href: string; children: React.ReactNode }) {
  return <a className="text-link" href={href} target="_blank" rel="noreferrer">{children}<FaArrowRight aria-hidden="true" /></a>;
}
function ProjectEvidence({ evidence, projectTitle, t }: { evidence: Evidence[]; projectTitle: string; t: Translator }) {
  const [active, setActive] = useState(0);
  const item = evidence[active];
  return (
    <div className="evidence-panel" aria-label={t("Project evidence") + " : " + t(projectTitle)}>
      <div className="evidence-header"><span><i className="live-dot"/> {t("Project evidence")}</span><span className="small-label">{t("REAL OUTPUT")}</span></div>
      <div className="evidence-tabs" aria-label={t("Select screenshot")}>
        {evidence.map((entry, index) => <button type="button" key={entry.label} aria-pressed={index === active} onClick={() => setActive(index)}>{t(entry.label)}</button>)}
      </div>
      <a className="evidence-image" href={item.src} target="_blank" rel="noreferrer" aria-label={t("Open full-size") + " : " + t(item.label)}>
        <Image key={item.src} src={item.src} width={item.width} height={item.height} alt={t(item.alt)} unoptimized />
      </a>
      <div className="evidence-caption" aria-live="polite"><span>{t(item.caption)}</span><a href={item.src} target="_blank" rel="noreferrer">{t("Full size ↗")}</a></div>
    </div>
  );
}
function MonitoringGraphic({ t }: { t: Translator }) {
  return (
    <div className="monitor-card hero-enter" aria-label={t("Illustrative incident triage workflow")}>
      <div className="monitor-top"><div className="window-dots"><i/><i/><i/></div><span>{t("OPERATIONS WORKSPACE")}</span><span className="mini-pill">{t("Illustration")}</span></div>
      <div className="monitor-body">
        <div className="monitor-heading"><div><p className="small-label">{t("SERVICE OPERATIONS")}</p><h2>{t("From signal to resolution.")}</h2></div><span className="pulse-icon" aria-hidden="true">↗</span></div>
        <div className="signal-chart" aria-hidden="true">
          <svg viewBox="0 0 450 100" preserveAspectRatio="none">
            <defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#4f72f5" stopOpacity=".25"/><stop offset="1" stopColor="#4f72f5" stopOpacity="0"/></linearGradient></defs>
            <path d="M0 77 L35 70 L55 76 L90 52 L120 62 L145 25 L175 49 L205 46 L225 70 L260 32 L290 45 L325 15 L350 38 L385 26 L415 41 L450 15 L450 100 L0 100 Z" fill="url(#area)"/>
            <path className="signal-path" d="M0 77 L35 70 L55 76 L90 52 L120 62 L145 25 L175 49 L205 46 L225 70 L260 32 L290 45 L325 15 L350 38 L385 26 L415 41 L450 15" fill="none" stroke="#355ce5" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" pathLength="1"/>
          </svg>
        </div>
        <div className="workflow">
          {["Detect", "Triage", "Escalate", "Restore"].map((step, i) => <div className="workflow-step" key={step} style={{"--step":i} as React.CSSProperties}><span>{String(i+1).padStart(2,"0")}</span><b>{t(step)}</b></div>)}
        </div>
        <div className="monitor-footer"><span><i className="live-dot" /> {t("Monitoring")}</span><span>{t("Ticket ownership · SLA tracking")}</span></div>
      </div>
    </div>
  );
}

export default function Home() {
  const language = useSyncExternalStore(subscribeLanguage, currentLanguage, () => "en" as Language);
  const t: Translator = text => translate(language, text);
  useEffect(() => {
    document.documentElement.lang = language === "fr" ? "fr-CA" : "en";
    document.title = translate(language, "Dinkar Pai | Level 2 IT Support & Operations");
    document.querySelector('meta[name="description"]')?.setAttribute("content", translate(language, "Toronto-based IT operations professional with nearly four years of enterprise support experience, Microsoft Azure Fundamentals certification and postgraduate studies in Cloud Computing and Applied Artificial Intelligence."));
  }, [language]);
  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const element = entry.target as HTMLElement;
        if (entry.isIntersecting) {
          element.classList.add("revealed");
        } else if (entry.intersectionRatio === 0) {
          // Reset once a card has fully left the viewport; replay on return.
          element.classList.remove("revealed");
        }
      });
    }, { threshold: [0, 0.12] });
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  return (
    <div className="portfolio" lang={language === "fr" ? "fr-CA" : "en"}>
      <a className="skip" href="#main">{t("Skip to content")}</a>
      <header className="site-header">
        <div className="nav-shell"><a className="brand" href="#main"><span className="brand-mark">DP<span>.</span></span><span>Dinkar Pai<small>{t("IT OPERATIONS")}</small></span></a>
          <nav aria-label={t("Main navigation")}><a href="#projects">{t("Projects")}</a><a href="#experience">{t("Experience")}</a><a href="#skills">{t("Skills")}</a><a href="#education">{t("Education")}</a></nav>
          <div className="nav-actions"><LanguageSwitch language={language}/><a className="nav-cta" href={resume} target="_blank" rel="noreferrer"><FaFilePdf aria-hidden="true"/> {t("Résumé")}</a></div>
        </div>
      </header>
      <main id="main" className="shell">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow hero-enter"><span className="live-dot"/> {t("TORONTO, ON · IT SUPPORT & OPERATIONS")}</p>
            <h1 id="hero-title" className="hero-enter">Dinkar Pai<span>.</span></h1>
            <p className="hero-role hero-enter">{t("Keeping technology")}<br className="desktop-break"/> <em>{t("reliable.")}</em></p>
            <p className="hero-desc hero-enter">{t("Level 2 enterprise support professional with nearly four years supporting Orange Business Services customers. I combine incident management, infrastructure monitoring and customer-focused troubleshooting with postgraduate cloud and applied AI education.")}</p>
            <div className="hero-actions hero-enter"><a className="button primary" href={resume} target="_blank" rel="noreferrer"><FaFilePdf aria-hidden="true"/> {t("View résumé")}</a><a className="button secondary" href="#projects">{t("Explore projects")} <FaArrowRight aria-hidden="true"/></a></div>
            <div className="hero-links hero-enter"><a href={linkedIn} target="_blank" rel="noreferrer"><FaLinkedin aria-hidden="true"/> LinkedIn</a><a href={github} target="_blank" rel="noreferrer"><FaGithub aria-hidden="true"/> GitHub</a><a href="mailto:pai24rohit@gmail.com"><MdEmail aria-hidden="true"/> {t("Email")}</a></div>
          </div>
          <MonitoringGraphic t={t}/>
        </section>
        <section className="proof-strip" aria-label={t("Key qualifications")} data-reveal>
          <div><b>{t("Nearly 4 years")}</b><span>{t("Enterprise technical support")}</span></div>
          <div><b>AZ-900</b><span>{t("Azure Fundamentals certified")}</span></div>
          <div><b>{t("2 postgrad diplomas")}</b><span>{t("Cloud Computing & Applied AI")}</span></div>
        </section>

        <section id="projects" className="section" aria-labelledby="projects-title">
          <div className="section-head" data-reveal><div><p className="eyebrow">{t("01 / PROJECTS")}</p><h2 id="projects-title">{t("Three projects. Three disciplines.")}</h2></div><p>{t("A focused selection of projects connecting enterprise support, cloud infrastructure and applied machine learning. Explore actual application screenshots and evaluation results.")}</p></div>
          {featuredProjects.map((project, index) => (
            <article className="feature-card featured-project" key={project.id} id={project.id} data-reveal>
              <div className="feature-copy">
                <span className="category">{String(index + 1).padStart(2, "0")} / {t(project.category)}</span>
                <h3>{t(project.title)}</h3>
                <p>{t(project.description)}</p>
                <ul className="project-highlights">{project.highlights.map(item => <li key={item}>{t(item)}</li>)}</ul>
                <Tags items={project.tags} t={t}/>
                <div className="project-links"><a className="button secondary project-source" href={project.repo} target="_blank" rel="noreferrer"><FaGithub aria-hidden="true"/> {t("GitHub repository")} <FaArrowRight aria-hidden="true"/></a></div>
                <p className="project-note project-disclaimer">{t(project.note)}</p>
              </div>
              <ProjectEvidence evidence={project.evidence} projectTitle={project.title} t={t}/>
            </article>
          ))}
          <div className="more-projects"><External href={github}>{t("Explore all GitHub repositories")}</External></div>
        </section>

        <section id="experience" className="section" aria-labelledby="experience-title"><div className="section-head" data-reveal><div><p className="eyebrow">{t("02 / EXPERIENCE")}</p><h2 id="experience-title">{t("How I support people and systems.")}</h2></div><p>{t("Enterprise operations experience, hands-on technical learning and a commitment to customer service.")}</p></div>
          <div className="timeline">{roles.map(role=><article className="role-card" key={role.title} data-reveal><div className="role-meta"><span className="timeline-dot"/><span className="category">{t(role.category)}</span><span className="role-date">{t(role.date)}</span></div><div><h3>{t(role.title)}</h3><p className="organization">{t(role.organization)}</p><ul className="role-bullets">{role.bullets.map(bullet=><li key={bullet}>{t(bullet)}</li>)}</ul><Tags items={role.tools} t={t}/></div></article>)}</div>
        </section>
        <section id="skills" className="section" aria-labelledby="skills-title"><div className="section-head" data-reveal><div><p className="eyebrow">{t("03 / TECHNICAL TOOLKIT")}</p><h2 id="skills-title">{t("Skills with context.")}</h2></div><p>{t("Enterprise tools I have worked with professionally, alongside cloud and software skills developed in education and personal projects.")}</p></div><div className="skill-grid">{skills.map(skill=><article className="skill-card" data-reveal key={skill.code}><span className="skill-number">{skill.code}</span><h3>{t(skill.title)}</h3><p>{t(skill.description)}</p><Tags items={skill.items} t={t}/></article>)}</div></section>
        <section id="education" className="section" aria-labelledby="education-title"><div className="section-head" data-reveal><div><p className="eyebrow">{t("04 / EDUCATION & CERTIFICATION")}</p><h2 id="education-title">{t("A foundation for what's next.")}</h2></div></div><div className="education-grid">{education.map(([year,title,issuer,desc])=><article className="education-card" data-reveal key={title}><span className="education-year">{year}</span><div><h3>{t(title)}</h3><p className="organization">{t(issuer)}</p><p>{t(desc)}</p></div></article>)}</div></section>
        <section id="contact" className="contact-card" data-reveal><div><p className="eyebrow">{t("05 / CONTACT")}</p><h2>{t("Let's connect.")}</h2><p>{t("Interested in IT operations, technical support, service reliability and cloud infrastructure roles in Toronto or remote across Canada.")}</p></div><div className="contact-actions"><a className="button primary" href="mailto:pai24rohit@gmail.com"><MdEmail aria-hidden="true"/> {t("Email me")}</a><a className="button secondary" href={linkedIn} target="_blank" rel="noreferrer"><FaLinkedin aria-hidden="true"/> LinkedIn</a><a className="button secondary" href={github} target="_blank" rel="noreferrer"><FaGithub aria-hidden="true"/> GitHub</a></div></section>
      </main>
      <footer className="site-footer shell"><span>© Dinkar Pai · Toronto, Canada</span><a href="#main">{t("Back to top ↑")}</a></footer>
    </div>
  );
}
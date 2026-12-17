"use client";

import { useEffect, useRef } from "react";
import { FaArrowRight, FaFilePdf, FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const resume = "/Dinkar_Pai_Portfolio_Resume.pdf";
const links = [
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const work = [
  {
    label: "Enterprise IT support",
    date: "Jan 2019 – Nov 2022",
    title: "Level 2 Enterprise Support",
    company: "Supporting Orange Business Services customers",
    description:
      "Provided Level 2 support for enterprise voice and collaboration services, including Microsoft Teams Phone and Cisco CUCM. When a customer reported a calling or connectivity issue, I checked the affected users or sites, reviewed voice gateway alerts in SolarWinds, and recorded the findings in ServiceNow. I tracked incidents and change records against service-level targets, passed complex cases to Level 3 engineers or vendors with clear troubleshooting notes, and kept customers informed through service restoration.",
  },
  {
    label: "AI co-op",
    date: "Sep – Dec 2024",
    title: "AI Analysis Intern",
    company: "Semper8 International",
    description:
      "Used Python and SQL to prepare data for a sentiment analysis proof of concept. I reviewed how the model classified text, documented what I found during testing, and summarized the results in visuals so the team could see where the approach worked and where it needed more testing.",
  },
  {
    label: "Customer-facing experience",
    date: "Oct 2023 – Present",
    title: "Concessions Attendant",
    company: "Maple Leaf Sports & Entertainment",
    description:
      "Serve guests during busy games and events, process transactions, and resolve routine order or service concerns. During rushes, I coordinate with teammates on orders and restocking to keep lines moving while maintaining order accuracy and an organized stand.",
  },
];

const projects = [
  {
    number: "01",
    type: "IT operations reporting",
    title: "Power BI Incident Dashboard",
    description:
      "Built a dashboard with Power BI measures and visuals to summarize incident data and make recurring ticket patterns easier to spot.",
    stack: "Power BI / Incident reporting / Data visualization",
  },
  {
    number: "02",
    type: "Personal prototype",
    title: "Nginx AI Guard",
    description:
      "A Python prototype that watches Nginx access logs and flags suspicious traffic using rules and AI-assisted scoring. A dry-run mode lets me inspect detections without blocking traffic.",
    stack: "Python / Nginx / Log monitoring",
    href: "https://github.com/Dinkarpai/nginx-ai-guard",
  },
];

const contact = [
  { label: "Email", href: "mailto:pai24rohit@gmail.com", Icon: MdEmail },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/dinkarnpai/", Icon: FaLinkedin },
  { label: "GitHub", href: "https://github.com/Dinkarpai", Icon: FaGithub },
];

const motionCss = `/* Page-specific motion: works without CSS scroll timelines. */
#main.product-motion > section[aria-labelledby="hero-title"] > div,
#main.product-motion > section[aria-labelledby="hero-title"] > div > *,
#main.product-motion > section[aria-labelledby="hero-title"] > aside,
#main.product-motion :is(#experience article, #projects article, #contact > div),
#main.product-motion #experience article > span {
  animation: none;
}

#main.product-motion #experience > .motion-track::before {
  content: none;
}

.motion-track .motion-track-fill {
  position: absolute;
  inset: 0 auto 0 -2px;
  width: 2px;
  background: var(--blue, #2547d9);
  pointer-events: none;
  transform-origin: top;
  transform: scaleY(var(--track-progress, 0));
}

@keyframes product-headline-in {
  from { opacity: 0; transform: translateY(24px) scale(.98); filter: blur(5px); }
  to { opacity: 1; transform: none; filter: none; }
}

@keyframes product-card-in {
  from { opacity: .15; translate: 0 34px; }
  to { opacity: 1; translate: 0 0; }
}

@keyframes product-marker-in {
  0% { transform: scale(.75); box-shadow: 0 0 0 0 #354ddb55; }
  45% { transform: scale(1.35); box-shadow: 0 0 0 8px #354ddb28; }
  100% { transform: scale(1); box-shadow: 0 0 0 4px #354ddb18; }
}

@media (prefers-reduced-motion: no-preference) {
  #main.product-motion > section[aria-labelledby="hero-title"] > div > *,
  #main.product-motion > section[aria-labelledby="hero-title"] > aside {
    animation: product-headline-in 800ms cubic-bezier(.16,1,.3,1) var(--intro-delay, 0ms) both;
  }

  #main.product-motion #hero-title { --intro-delay: 100ms; }
  #main.product-motion #hero-title + p { --intro-delay: 210ms; }
  #main.product-motion #hero-title + p + div { --intro-delay: 320ms; }
  #main.product-motion > section[aria-labelledby="hero-title"] > aside { --intro-delay: 360ms; }

  .motion-track .motion-track-fill {
    transition: transform 850ms cubic-bezier(.22,.8,.3,1);
  }

  #main.product-motion :is(#experience, #education, #projects) [data-motion-item][data-seen="true"] {
    animation: product-card-in 750ms cubic-bezier(.16,1,.3,1) var(--motion-delay, 0ms) both;
  }

  #main.product-motion #experience article[data-seen="true"] > span {
    background: var(--blue, #2547d9);
    animation: product-marker-in 680ms 160ms cubic-bezier(.16,1,.3,1) both;
  }
}`;

function usePortfolioMotion() {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const main = mainRef.current;
    if (!main || !("IntersectionObserver" in window)) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches) return;

    const track = main.querySelector<HTMLElement>(".motion-track");
    const roles = Array.from(main.querySelectorAll<HTMLElement>("#experience article"));
    const items = main.querySelectorAll<HTMLElement>("[data-motion-item]");
    let activeRole = -1;

    function updateTrack() {
      if (!track || activeRole < 0 || !track.clientHeight) return;
      const marker = roles[activeRole]?.querySelector("span[aria-hidden]");
      if (!marker) return;
      const bounds = marker.getBoundingClientRect();
      const distance = bounds.top + bounds.height / 2 - track.getBoundingClientRect().top;
      const progress = activeRole === roles.length - 1 ? 1 : Math.max(0, Math.min(1, distance / track.clientHeight));
      track.style.setProperty("--track-progress", String(progress));
    }

    const observer = new IntersectionObserver((entries) => {
      if (preference.matches) return;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const item = entry.target as HTMLElement;
        item.dataset.seen = "true";
        activeRole = Math.max(activeRole, roles.indexOf(item));
        observer.unobserve(item);
      }
      updateTrack();
    }, { threshold: 0.2, rootMargin: "0px 0px -5% 0px" });

    items.forEach((item) => observer.observe(item));
    window.addEventListener("resize", updateTrack);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateTrack);
    };
  }, []);

  return mainRef;
}

export default function Home() {
  const mainRef = usePortfolioMotion();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:p-3">
        Skip to content
      </a>

      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-4 sm:px-8">
          <a href="#main" className="inline-flex items-center gap-3 font-bold tracking-tight">
            <span aria-hidden="true" className="grid size-9 place-items-center rounded-lg bg-teal-100 text-xs font-bold text-teal-900">
              DP
            </span>
            Dinkar Pai
          </a>
          <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-slate-700 sm:gap-x-8">
            {links.map(({ label, href }) => (
              <a key={href} href={href} className="py-2 hover:text-teal-800 hover:underline">
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="main" ref={mainRef} className="product-motion mx-auto max-w-6xl px-5 sm:px-8">
        <style>{motionCss}</style>
        <section aria-labelledby="hero-title" className="grid gap-4 py-8 sm:py-12 lg:grid-cols-[1.55fr_1fr]">
          <div className="flex min-w-0 flex-col justify-center rounded-[1.75rem] bg-teal-50 p-6 ring-1 ring-inset ring-teal-100 sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-800">
              Toronto, Ontario
            </p>
            <h1 id="hero-title" className="mt-5 text-4xl leading-[1.02] font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Level 2 IT Support <span className="text-teal-800">&amp; Operations</span>
            </h1>
            <p className="mt-5 max-w-[48ch] leading-7 text-slate-700">
              I spent nearly four years supporting Orange Business Services customers, troubleshooting enterprise voice and connectivity issues and working with engineers to restore service.
              <span className="mt-4 block text-sm leading-6 font-medium text-slate-700">
                Postgraduate studies in Cloud Computing and Applied Artificial Intelligence at George Brown College.
              </span>
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a href={resume} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-teal-800 px-4 py-3 text-sm font-semibold text-white hover:bg-teal-900">
                <FaFilePdf aria-hidden="true" /> View Résumé
              </a>
              <a href="#experience" className="inline-flex items-center gap-2 py-2 text-sm font-semibold text-teal-900 hover:underline">
                See my experience <FaArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>

          <aside aria-labelledby="support-title" className="min-w-0 rounded-[1.75rem] border border-slate-200 bg-white p-6 sm:p-8">
            <h2 id="support-title" className="text-xl font-bold tracking-tight">
              What I supported
            </h2>
            <dl className="mt-3 divide-y divide-slate-200">
              <div className="py-4">
                <dt className="font-semibold">ServiceNow</dt>
                <dd className="mt-1 text-sm leading-6 text-slate-700">Incident triage, change records, and SLA tracking</dd>
              </div>
              <div className="py-4">
                <dt className="font-semibold">SolarWinds</dt>
                <dd className="mt-1 text-sm leading-6 text-slate-700">Alert review and voice gateway monitoring</dd>
              </div>
              <div className="pt-4">
                <dt className="font-semibold">Teams Phone and Cisco CUCM</dt>
                <dd className="mt-1 text-sm leading-6 text-slate-700">Voice troubleshooting and engineering escalations</dd>
              </div>
            </dl>
          </aside>
        </section>

        <section id="experience" aria-labelledby="experience-title" className="border-t border-slate-200 py-10 sm:py-12 lg:grid lg:grid-cols-[1fr_2fr] lg:gap-10">
          <div className="mb-6">
            <h2 id="experience-title" className="text-3xl font-bold tracking-tight sm:text-4xl">Experience</h2>
          </div>
          <div className="motion-track relative border-l-2 border-teal-200 pl-5 sm:pl-7">
            <span aria-hidden="true" className="motion-track-fill" />
            {work.map((job, index) => (
              <article key={job.title} data-motion-item className={index === 0 ? "relative pb-7" : "relative border-t border-slate-200 py-7 last:pb-0"}>
                <span aria-hidden="true" className={index === 0 ? "absolute top-1.5 -left-[1.66rem] size-3 rounded-full bg-teal-700 sm:-left-[2.16rem]" : "absolute top-8.5 -left-[1.66rem] size-3 rounded-full border-2 border-teal-700 bg-slate-50 sm:-left-[2.16rem]"} />
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <p className="text-xs font-bold uppercase tracking-[0.13em] text-teal-800">{job.label}</p>
                  <p className="text-sm text-slate-600">{job.date}</p>
                </div>
                <h3 className="mt-2 text-2xl font-bold tracking-tight">{job.title}</h3>
                <p className="mt-1 font-medium text-slate-700">{job.company}</p>
                <p className="mt-3 leading-7 text-slate-700">{job.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="education" aria-labelledby="education-title" className="border-t border-slate-200 py-10 sm:py-12">
          <h2 id="education-title" className="text-3xl font-bold tracking-tight sm:text-4xl">Education &amp; Certification</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <article data-motion-item className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="text-xs font-bold uppercase tracking-[0.13em] text-blue-800">Postgraduate Diploma</p>
              <h3 className="mt-3 text-xl font-bold tracking-tight">Cloud Computing</h3>
              <p className="mt-2 text-sm text-slate-700">George Brown College · 2023</p>
            </article>
            <article data-motion-item className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="text-xs font-bold uppercase tracking-[0.13em] text-blue-800">Postgraduate Diploma</p>
              <h3 className="mt-3 text-xl font-bold tracking-tight">Applied Artificial Intelligence</h3>
              <p className="mt-2 text-sm text-slate-700">George Brown College · 2025</p>
            </article>
            <article data-motion-item className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="text-xs font-bold uppercase tracking-[0.13em] text-blue-800">Bachelor of Engineering</p>
              <h3 className="mt-3 text-xl font-bold tracking-tight">Electronics &amp; Telecommunications</h3>
              <p className="mt-2 text-sm text-slate-700">University of Mumbai · 2018</p>
            </article>
            <article data-motion-item className="rounded-2xl border border-slate-200 bg-blue-50 p-6">
              <p className="text-xs font-bold uppercase tracking-[0.13em] text-blue-800">Microsoft Certification</p>
              <h3 className="mt-3 text-xl font-bold tracking-tight">Azure Fundamentals</h3>
              <p className="mt-2 text-sm text-slate-700">AZ-900</p>
            </article>
          </div>
        </section>

        <section id="projects" aria-labelledby="projects-title" className="border-t border-slate-200 py-10 sm:py-12">
          <h2 id="projects-title" className="text-3xl font-bold tracking-tight sm:text-4xl">Projects</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {projects.map((project, index) => (
              <article key={project.title} data-motion-item style={{ "--motion-delay": index ? "110ms" : "0ms" } as React.CSSProperties} className={index === 0 ? "flex flex-col rounded-3xl border border-teal-200 bg-teal-50 p-6 sm:p-8" : "flex flex-col rounded-3xl border border-slate-200 bg-white p-6 sm:p-8"}>
                <div className="flex items-center justify-between gap-3 border-b border-teal-900/15 pb-4">
                  <p className="text-xs font-bold uppercase tracking-[0.13em] text-teal-800">{project.type}</p>
                  <span aria-hidden="true" className="text-3xl font-bold tracking-tight text-teal-800">{project.number}</span>
                </div>
                <h3 className="mt-5 text-2xl font-bold tracking-tight">{project.title}</h3>
                <p className="mt-3 mb-5 leading-7 text-slate-700">{project.description}</p>
                <p className="mt-auto text-xs font-semibold text-slate-600">{project.stack}</p>
                {project.href && (
                  <a href={project.href} target="_blank" rel="noreferrer" aria-label={project.title + " source on GitHub"} className="mt-4 inline-flex w-fit items-center gap-2 text-sm font-bold text-teal-900 hover:underline">
                    View on GitHub <FaArrowRight aria-hidden="true" />
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-title" className="grid gap-8 rounded-[1.75rem] border border-slate-200 bg-white p-6 sm:p-8 md:grid-cols-2">
          <div>
            <h2 id="contact-title" className="text-xl font-bold tracking-tight">Contact</h2>
            <p className="mt-2 text-sm text-slate-700">Toronto, Ontario</p>
          </div>
          <div>
            <div className="flex flex-wrap gap-x-5 gap-y-1 md:justify-end">
              {contact.map(({ label, href, Icon }) => (
                <a key={label} href={href} className="inline-flex items-center gap-2 py-2 text-sm font-semibold text-teal-900 hover:underline">
                  <Icon aria-hidden="true" /> {label}
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-5 py-8 text-sm text-slate-600 sm:px-8">
        <p>© 2026 Dinkar Pai</p>
        <a href={resume} download className="font-semibold text-teal-900 hover:underline">
          Download Résumé
        </a>
      </footer>
    </div>
  );
}
"use client";

import { FaLinkedin, FaGithub, FaFilePdf } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const projects = [
  {
    title: "Nginx AI Guard",
    subtitle: "Personal prototype for Nginx log monitoring",
    description:
      "A Python-based security tool that monitors Nginx access logs in real time, identifies suspicious traffic patterns, and supports automated response using rule-based and AI-assisted threat scoring.",
    highlights: [
      "Real-time log monitoring",
      "AI-assisted threat scoring",
      "Automated IP blocking",
      "Whitelist and dry-run safeguards",
    ],
    tech: ["Python", "Nginx", "AI", "Security", "Automation"],
    github: "https://github.com/Dinkarpai/nginx-ai-guard",
  },
  {
    title: "News Sentiment Analysis",
    subtitle: "Machine Learning Sentiment Classification",
    description:
      "A machine learning project using NLP and logistic regression to classify sentiment from news content and support decision-making workflows through structured text analysis.",
    highlights: [
      "Text preprocessing",
      "Logistic regression model",
      "Sentiment classification",
      "Data analysis workflow",
    ],
    tech: ["Python", "NLP", "Logistic Regression", "Data Analysis"],
    github:
      "https://github.com/Dinkarpai/news-sentiment-analysis-logictic-regmodel",
  },
];

const experience = [
  {
    company: "Orange Business Services",
    role: "Level 2 Enterprise Support",
    period: "January 2019 – November 2022",
    points: [
      "Troubleshot enterprise calling and connectivity issues, including Microsoft Teams Phone, Cisco Unified Communications Manager (CUCM), and voice gateways.",
      "Triaged incidents and service requests in ServiceNow, documented troubleshooting and change activity, and tracked open tickets against service-level targets.",
      "Investigated recurring voice and collaboration issues, documented findings, and escalated complex cases to Level 3 engineers and vendors.",
      "Reviewed SolarWinds alerts for voice gateways and kept customers informed about impact, next steps, and progress toward restoring service.",
    ],
  },
  {
    company: "Semper8 International",
    role: "AI Analysis Intern",
    period: "September 2024 – December 2024",
    points: [
      "Conducted sentiment analysis and data analytics to support business intelligence initiatives.",
      "Used Python and SQL to clean, transform, and analyze structured and unstructured datasets.",
      "Created dashboards, visualizations, and reports for technical and business stakeholders.",
    ],
  },
];

const skills = [
  {
    category: "Cloud & Infrastructure",
    items: ["Azure", "AWS", "Docker", "Kubernetes", "VMware", "Linux"],
  },
  {
    category: "Enterprise IT Operations",
    items: ["ServiceNow", "ITIL", "Jira", "Incident Management", "RCA"],
  },
  {
    category: "Microsoft Technologies",
    items: ["Microsoft 365", "Entra ID", "Teams", "Exchange"],
  },
  {
    category: "Monitoring & Observability",
    items: ["SolarWinds", "Kibana", "New Relic"],
  },
  {
    category: "Programming",
    items: ["Python", "SQL"],
  },
];

const supportAreas = [
  "Incident triage and SLA tracking",
  "Teams Phone and Cisco VoIP",
  "Voice gateway monitoring",
  "Engineering and vendor escalations",
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#" className="group">
            <p className="text-lg font-bold tracking-tight text-slate-900">
              Dinkar Pai
            </p>
            <p className="text-xs uppercase tracking-[0.25em] text-teal-800">
              IT Support & Operations
            </p>
          </a>

          <nav className="hidden items-center gap-7 text-sm text-slate-700 md:flex">
            {[
              "About",
              "Experience",
              "Projects",
              "Resume",
              "Skills",
              "Contact",
            ].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="transition hover:text-teal-900"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-12 pt-12 md:grid-cols-[1.15fr_0.85fr] md:pb-16 md:pt-20">
        <div>
          <div className="mb-6 flex flex-wrap gap-3">
            {[
              "Nearly 4 Years of Enterprise Support",
              "Azure Certified",
              "Toronto, Canada",
            ].map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-teal-200 bg-teal-50 px-4 py-2 text-sm text-teal-800"
              >
                {badge}
              </span>
            ))}
          </div>

          <h1 className="max-w-5xl text-4xl font-extrabold leading-none tracking-tight text-slate-900 sm:text-5xl lg:text-7xl">
            Level 2 IT Support
            <br />
            <span className="text-teal-800">
              & Operations
            </span>
          </h1>

          <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-700 md:text-xl md:leading-9">
            I spent nearly four years supporting Orange Business Services customers,
            troubleshooting voice and connectivity issues, tracking incidents in
            ServiceNow, and coordinating with engineers through resolution.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="/Dinkar_Pai_Portfolio_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 rounded-2xl bg-teal-700 px-6 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-teal-800"
            >
              <FaFilePdf size={18} />
              View Résumé
            </a>

            <a
              href="#projects"
              className="rounded-2xl border border-teal-200 bg-teal-50 px-6 py-3 font-semibold text-teal-800 transition hover:-translate-y-0.5 hover:bg-teal-100"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="rounded-2xl border border-slate-200 px-6 py-3 font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-teal-400 hover:bg-teal-50"
            >
              Contact Me
            </a>
          </div>
        </div>

        <div className="relative">

          <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-6 py-4">
              <p className="text-xs uppercase tracking-[0.25em] text-slate-600">
                Support Experience
              </p>
            </div>

            <div className="space-y-5 p-6">
              <div className="rounded-2xl border border-teal-200 bg-teal-50 p-5">
                <p className="text-sm uppercase tracking-[0.22em] text-teal-800">
                  Profile
                </p>
                <p className="mt-3 text-2xl font-bold text-slate-900">
                  Enterprise Voice & Collaboration
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-700">
                  ServiceNow ticket triage, SolarWinds monitoring, and customer
                  updates throughout troubleshooting and escalation.
                </p>
              </div>

              <div className="grid gap-3">
                {supportAreas.map((item) => (
                  <div
                    key={item}
                    className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"
                  >
                    <span className="text-sm text-slate-700">{item}</span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  ["L2", "Enterprise Support"],
                  ["AZ-900", "Azure Certified"],
                  ["2", "Featured Projects"],
                  ["GBC", "Cloud + AI"],
                ].map(([value, label]) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <p className="text-2xl font-bold text-slate-900">{value}</p>
                    <p className="mt-1 text-xs text-slate-600">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-8 rounded-[2rem] border border-slate-200 bg-white p-8 backdrop-blur-xl md:grid-cols-[0.4fr_1fr] md:p-10">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-teal-800">
              About
            </p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              Enterprise IT support
            </h2>
          </div>

          <p className="text-lg leading-8 text-slate-700 md:text-justify">
            My background is in enterprise IT support: assessing incident impact,
            documenting what I find, and keeping customers informed while technical
            teams work toward a fix. My postgraduate studies in Cloud Computing and
            Artificial Intelligence gave me a chance to apply that same approach
            to projects in deployment, reporting, and automation.
          </p>
        </div>
      </section>

      <section id="experience" className="mx-auto max-w-7xl px-6 py-14">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.25em] text-teal-800">
            Experience
          </p>
          <h2 className="mt-3 text-4xl font-bold text-slate-900">
            Professional Experience
          </h2>
        </div>

        <div className="relative grid gap-6">
          <div className="absolute left-5 top-6 hidden h-[calc(100%-3rem)] w-px bg-gradient-to-b from-teal-400 via-teal-200 to-slate-200 md:block" />

          {experience.map((job) => (
            <article
              key={job.company}
              className="relative rounded-[2rem] border border-slate-200 bg-white p-8 backdrop-blur-xl transition hover:-translate-y-1 hover:border-teal-400 md:ml-12"
            >
              <div className="absolute -left-[3.25rem] top-8 hidden h-4 w-4 rounded-full border border-teal-200 bg-teal-700 shadow-sm md:block" />

              <div className="grid gap-6 md:grid-cols-[0.35fr_1fr]">
                <div>
                  <p className="text-sm text-slate-600">{job.period}</p>
                  <h3 className="mt-3 text-2xl font-bold text-slate-900">
                    {job.company}
                  </h3>
                  <p className="mt-2 text-teal-800">{job.role}</p>
                </div>

                <ul className="space-y-3 text-slate-700">
                  {job.points.map((point) => (
                    <li key={point} className="leading-7">
                      <span className="mr-2 text-teal-800">✓</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-7xl px-6 py-14">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.25em] text-teal-800">
            Projects
          </p>
          <h2 className="mt-3 text-4xl font-bold text-slate-900">
            Reporting, automation, and data analysis
          </h2>
        </div>

        <div className="grid gap-6">
          <article className="relative overflow-hidden rounded-[2rem] border border-teal-200 bg-gradient-to-br from-teal-50 via-white to-white p-8 shadow-sm backdrop-blur-xl md:p-10">

            <div className="relative grid gap-8 md:grid-cols-[1fr_0.45fr]">
              <div className="flex h-full flex-col justify-between gap-8">
                <div>
                  <span className="w-fit rounded-full border border-teal-200 bg-teal-50 px-4 py-2 text-sm font-semibold text-teal-800">
                    Featured Project
                  </span>

                  <h3 className="mt-6 text-3xl font-bold text-slate-900 md:text-5xl">
                    {projects[0].title}
                  </h3>

                  <p className="mt-3 text-lg text-teal-800">
                    {projects[0].subtitle}
                  </p>

                  <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-700 md:text-justify">
                    {projects[0].description}
                  </p>

                  <div className="mt-7 flex flex-wrap gap-3">
                    {projects[0].tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-sm text-slate-700"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href={projects[0].github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-fit items-center gap-3 rounded-2xl bg-teal-700 px-5 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-teal-800"
                >
                  <FaGithub size={18} />
                  View GitHub Project
                </a>
              </div>

              <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5">
                <p className="mb-4 text-sm uppercase tracking-[0.22em] text-teal-800">
                  Capabilities
                </p>

                <div className="space-y-3">
                  {projects[0].highlights.map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700"
                    >
                      ✓ {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>

          <article className="rounded-[2rem] border border-slate-200 bg-white p-8 backdrop-blur-xl transition hover:-translate-y-1 hover:border-teal-400 md:p-10">
            <div className="grid gap-8 md:grid-cols-[1fr_0.45fr]">
              <div className="flex h-full min-h-[420px] flex-col justify-between">
                <div>
                  <span className="w-fit rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">
                    Machine Learning Project
                  </span>

                  <h3 className="mt-6 text-3xl font-bold text-slate-900">
                    {projects[1].title}
                  </h3>

                  <p className="mt-3 text-teal-800">{projects[1].subtitle}</p>

                  <p className="mt-5 max-w-3xl leading-7 text-slate-700 md:text-justify">
                    {projects[1].description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    {projects[1].tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-sm text-slate-700"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href={projects[1].github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-fit items-center gap-3 rounded-2xl border border-teal-200 bg-teal-50 px-5 py-3 font-semibold text-teal-800 transition hover:-translate-y-0.5 hover:bg-teal-100"
                >
                  <FaGithub size={18} />
                  View Project
                </a>
              </div>

              <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5">
                <p className="mb-4 text-sm uppercase tracking-[0.22em] text-teal-800">
                  Workflow
                </p>

                <div className="space-y-3">
                  {projects[1].highlights.map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700"
                    >
                      ✓ {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section id="resume" className="mx-auto max-w-7xl px-6 py-14">
        <div className="rounded-[2rem] border border-slate-200 bg-gradient-to-r from-white via-teal-50 to-white p-8 backdrop-blur-xl md:p-10">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-teal-800">
                Resume
              </p>
              <h2 className="mt-3 text-4xl font-bold text-slate-900">
                Experience, projects, and technical background.
              </h2>
              <p className="mt-4 max-w-2xl leading-7 text-slate-700 md:text-justify">
                View or download my résumé for more on Level 2 enterprise
                support, incident management, voice troubleshooting, and
                technical projects.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="/Dinkar_Pai_Portfolio_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-6 py-3 font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:bg-slate-50"
              >
                <FaFilePdf size={18} />
                View Résumé
              </a>

              <a
                href="/Dinkar_Pai_Portfolio_Resume.pdf"
                download
                className="inline-flex items-center gap-3 rounded-2xl bg-teal-700 px-6 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-teal-800"
              >
                <FaFilePdf size={18} />
                Download
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="mx-auto max-w-7xl px-6 py-14">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.25em] text-teal-800">
            Skills
          </p>
          <h2 className="mt-3 text-4xl font-bold text-slate-900">
            Technical toolkit
          </h2>
        </div>

        <div className="space-y-4">
          {skills.map((group) => (
            <div
              key={group.category}
              className="grid gap-4 rounded-[1.5rem] border border-slate-200 bg-white p-5 backdrop-blur-xl transition hover:border-teal-400 md:grid-cols-[0.32fr_1fr] md:items-center"
            >
              <h3 className="font-semibold text-slate-900">{group.category}</h3>

              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-700"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-14">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 backdrop-blur-xl md:p-10">
          <div className="mb-8">
            <p className="text-sm uppercase tracking-[0.25em] text-teal-800">
              Contact
            </p>
            <h2 className="mt-3 text-4xl font-bold text-slate-900">
              Let’s connect.
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <a
              href="mailto:pai24rohit@gmail.com"
              className="group rounded-[1.5rem] border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:border-teal-400 hover:bg-teal-50"
            >
              <MdEmail size={30} className="text-teal-800" />
              <p className="mt-4 text-lg font-semibold text-slate-900">Email</p>
              <p className="mt-1 text-sm text-slate-600">Send me a message</p>
            </a>

            <a
              href="https://www.linkedin.com/in/dinkarnpai/"
              target="_blank"
              rel="noreferrer"
              className="group rounded-[1.5rem] border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:border-teal-400 hover:bg-teal-50"
            >
              <FaLinkedin size={30} className="text-teal-800" />
              <p className="mt-4 text-lg font-semibold text-slate-900">LinkedIn</p>
              <p className="mt-1 text-sm text-slate-600">View my profile</p>
            </a>

            <a
              href="https://github.com/Dinkarpai"
              target="_blank"
              rel="noreferrer"
              className="group rounded-[1.5rem] border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:border-teal-400 hover:bg-teal-50"
            >
              <FaGithub size={30} className="text-teal-800" />
              <p className="mt-4 text-lg font-semibold text-slate-900">GitHub</p>
              <p className="mt-1 text-sm text-slate-600">
                View my repositories
              </p>
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-7 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Dinkar Pai</p>
          <p>Designed & built by Dinkar Pai.</p>
        </div>
      </footer>
    </main>
  );
}
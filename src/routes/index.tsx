import { createFileRoute } from "@tanstack/react-router";

/*
 * SETUP NOTES (not visible on the site)
 * - Résumé: place your PDF at public/resume.pdf — the "Download Resume" link points to /resume.pdf.
 * - Social links: replace the "#" values in SOCIALS below with your real URLs.
 * - Project links: set `code` / `demo` in PROJECTS below; empty strings show "Link coming soon".
 * - Contact form: visual template only. Connect a form service or backend before it can send.
 * This page is static markup + CSS only: no client-side scripts, state or handlers.
 */

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/Affan676767" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mohammed-affan-a092b3411" },
];

const PROJECTS = [
  {
    title: "Student Marks Analysis System",
    desc: "Analyses student performance data, including averages, topper identification, and subject-wise insights.",
    note: "Reported accuracy: 95%",
    tags: ["Python", "Pandas", "NumPy"],
    code: "https://github.com/Affan676767/student-marks-analyzer",
    demo: "https://affan676767.github.io/student-marks-analyzer/",
  },
  {
    title: "Personal Portfolio Website",
    desc: "Designed and built a four-page portfolio website using semantic HTML and CSS to present my profile, skills, and projects.",
    note: "",
    tags: ["HTML", "CSS"],
    code: "", // TODO: add GitHub URL
    demo: "https://affan676767.lovable.app",
  },
];

const SKILLS = [
  { group: "Programming & Data", items: ["Python", "SQL (MySQL)", "NumPy", "Pandas"] },
  { group: "Data Structures & Algorithms", items: ["Linear search", "Binary search", "Sorting (basic)"] },
  { group: "Web", items: ["HTML (basic)", "CSS (basic)"] },
  { group: "Tools", items: ["GitHub", "VS Code", "MySQL Workbench", "MS Office (basic)"] },
  { group: "Software Testing", items: ["STLC", "Manual testing", "Automation testing concepts"] },
];

const NAV = ["Home", "About", "Skills", "Experience", "Projects", "Education", "Achievements", "Contact"];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shaik Mohammed Affan — BCA Student | Python, Data Analysis, AI/ML" },
      { name: "description", content: "Portfolio of Shaik Mohammed Affan, final-year BCA Computer Science student in Tirupati focused on Python, data analysis and AI/ML." },
      { property: "og:title", content: "Shaik Mohammed Affan — BCA Student | Python, Data Analysis, AI/ML" },
      { property: "og:description", content: "Final-year BCA Computer Science student in Tirupati. Python, data analysis and AI/ML projects, internships and achievements." },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function SectionHead({ num, title }: { num: string; title: string }) {
  return (
    <div className="sec-head reveal">
      <span className="mono text-accent-cyan">{num}</span>
      <h2>{title}</h2>
      <span className="sec-line" aria-hidden="true" />
    </div>
  );
}

function Index() {
  return (
    <div className="site">
      <div className="bg-grid" aria-hidden="true" />
      <div className="orb orb-a" aria-hidden="true" />
      <div className="orb orb-b" aria-hidden="true" />

      <header className="topbar">
        <nav className="nav glass" aria-label="Main">
          <a href="#home" className="brand mono">SMA<span className="text-accent-cyan">_</span></a>
          <ul>
            {NAV.map((n) => (
              <li key={n}><a href={`#${n.toLowerCase()}`}>{n}</a></li>
            ))}
          </ul>
        </nav>
      </header>

      <main>
        <section id="home" className="hero wrap">
          <p className="mono eyebrow reveal"><span className="dot" /> Open to software, data &amp; AI/ML roles</p>
          <h1 className="reveal d1">Shaik Mohammed <span className="grad">Affan</span></h1>
          <p className="hero-role reveal d2">BCA Computer Science Student</p>
          <p className="mono hero-tags reveal d2">Python • Data Analysis • AI/ML</p>
          <p className="hero-intro reveal d3">
            Final-year BCA student with hands-on experience in Python, Pandas, SQL, data analysis, and AI/ML
            internships. I enjoy building practical solutions and turning data into clear insights.
          </p>
          <div className="cta reveal d4">
            <a href="#projects" className="btn btn-primary">Explore My Work</a>
            <a href="#contact" className="btn btn-ghost">Contact Me</a>
            <a href="/resume.pdf" download="Shaik_Mohammed_Affan_Resume.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-link">Download Resume ↓</a>
            <a href="https://affan676767.lovable.app/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-link">Open Resume ↗</a>
          </div>
          <p className="mono loc reveal d4">◉ Tirupati, Andhra Pradesh, India</p>
          <div className="term glass reveal d3" aria-hidden="true">
            <div className="term-bar"><i /><i /><i /></div>
            <pre className="mono">{`>>> import pandas as pd
>>> affan = {
...   "focus": ["data", "AI/ML"],
...   "stack": ["Python", "SQL"],
...   "status": "final-year BCA"
... }
>>> print("ready to contribute")`}</pre>
          </div>
        </section>

        <section id="about" className="wrap sec">
          <SectionHead num="01" title="About" />
          <div className="about-grid">
            <p className="lead reveal">
              I'm a final-year BCA Computer Science student with hands-on experience in Python, Pandas, SQL,
              data analysis, and AI/ML internships. I'm looking for software, data, and AI/ML opportunities where I
              can learn and contribute.
            </p>
            <div className="card glass reveal d1">
              <p className="mono label">Languages I speak</p>
              <ul className="chips">
                {["Urdu", "English", "Telugu", "Hindi"].map((l) => <li key={l}>{l}</li>)}
              </ul>
            </div>
          </div>
        </section>

        <section id="skills" className="wrap sec">
          <SectionHead num="02" title="Skills" />
          <div className="skills-grid">
            {SKILLS.map((s) => (
              <article key={s.group} className="card glass hover-lift reveal">
                <h3>{s.group}</h3>
                <ul className="chips">{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="wrap sec">
          <SectionHead num="03" title="Experience" />
          <ol className="timeline">
            <li className="card glass hover-lift reveal">
              <p className="mono date">24 Jul 2026 – 07 Sep 2026</p>
              <h3>AI &amp; Machine Learning Intern</h3>
              <p className="org">Doneswari Technologies LLP (DTech)</p>
              <p>Completed an internship on “Advanced AI &amp; Machine Learning: Intelligent Chat With Your PDF Using RAG” in a hybrid online and offline format. Learned how Retrieval-Augmented Generation lets users ask questions about their own documents.</p>
            </li>
            <li className="card glass hover-lift reveal">
              <p className="mono date">29 May 2026 – 15 Jul 2026</p>
              <h3>Machine Learning Intern</h3>
              <p className="org">Innodatatics (USA)</p>
              <p>Completed an internship on “Machine Learning: Pharma Retail Analysis,” analysing retail data to find patterns and insights. Practised turning findings into clear information for non-technical audiences.</p>
            </li>
          </ol>
        </section>

        <section id="projects" className="wrap sec">
          <SectionHead num="04" title="Projects" />
          <div className="proj-grid">
            {PROJECTS.map((p, i) => (
              <article key={p.title} className="card glass proj hover-lift reveal">
                <p className="mono text-accent-violet">project_0{i + 1}</p>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                {p.note && <p className="mono note">{p.note}</p>}
                <ul className="chips">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                <div className="proj-links">
                  {p.code ? <a href={p.code}>View code →</a> : null}
                  {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer">{p.demo}</a>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="education" className="wrap sec">
          <SectionHead num="05" title="Education" />
          <article className="card glass edu reveal">
            <div>
              <h3>Bachelor of Computer Applications (BCA), Computer Science</h3>
              <p className="org">Sri Vidhyanikethan Degree College, Tirupati | Mohan Babu University</p>
              <p>Relevant coursework: Software Testing &amp; Automation (STA)</p>
            </div>
            <dl className="stats">
              <div><dt className="mono">Expected</dt><dd>2027</dd></div>
              <div><dt className="mono">Score</dt><dd>80%</dd></div>
            </dl>
          </article>
        </section>

        <section id="achievements" className="wrap sec">
          <SectionHead num="06" title="Certifications & Achievement" />
          <div className="ach-grid">
            <article className="card glass hover-lift reveal">
              <p className="mono label">Certification</p>
              <h3>Claude Code in Action</h3>
              <p className="org">Claude Academy</p>
            </article>
            <article className="card glass hover-lift reveal d1">
              <p className="mono label">Certification</p>
              <h3>Data Analytics</h3>
              <p className="org">Deloitte</p>
            </article>
            <article className="card glass hover-lift reveal d2">
              <p className="mono label">Certification</p>
              <h3>GenAI Powered Data Analytics</h3>
              <p className="org">Tata</p>
            </article>
            <article className="card glass hover-lift reveal">
              <p className="mono label">Certification</p>
              <h3>Advanced Software Engineering</h3>
              <p className="org">Walmart Global Tech</p>
            </article>
            <article className="card glass hover-lift reveal d1">
              <p className="mono label">Certification</p>
              <h3>Introduction to Cybersecurity</h3>
              <p className="org">Commonwealth Bank</p>
            </article>
            <article className="card glass hover-lift reveal d2 ach-hl">
              <p className="mono label">Achievement</p>
              <h3>Appreciated by the District Collector of Tirupati</h3>
              <p>For outstanding deployment of a science project at the District-Level Science Fair Exhibition.</p>
            </article>
          </div>
        </section>

        <section id="contact" className="wrap sec">
          <SectionHead num="07" title="Contact" />
          <div className="contact-grid">
            <div className="reveal">
              <p className="lead">Have an opportunity in software, data or AI/ML? I'd love to hear from you.</p>
              <a className="email grad" href="mailto:affanmohammad7744@gmail.com">affanmohammad7744@gmail.com</a>
              <p className="mono loc">◉ Tirupati, Andhra Pradesh, India</p>
              <div className="cta">
                <a href="mailto:affanmohammad7744@gmail.com" className="btn btn-primary">Email me</a>
              </div>
              <ul className="socials">
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    {s.href === "#" ? <span className="pending">{s.label} — link coming soon</span> : <a href={s.href} target="_blank" rel="noopener noreferrer">{s.label} —{"\u00a0"}{s.href}</a>}
                  </li>
                ))}
              </ul>
            </div>
            <form className="card glass form reveal d1" aria-describedby="form-note" action="mailto:affanmohammad7744@gmail.com" method="post" encType="text/plain">
              <p id="form-note" className="mono form-note">Send opens your email app with the message filled in.</p>
              <label>Name<input name="name" type="text" autoComplete="name" required /></label>
              <label>Email<input name="email" type="email" autoComplete="email" required /></label>
              <label>Message<textarea name="message" rows={4} required /></label>
              <button type="submit" className="btn btn-primary">Send message</button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer wrap">
        <div>
          <p className="brand-name">Shaik Mohammed Affan</p>
          <p className="muted">Turning data into clear insights.</p>
        </div>
        <ul>{NAV.map((n) => <li key={n}><a href={`#${n.toLowerCase()}`}>{n}</a></li>)}</ul>
      </footer>
    </div>
  );
}

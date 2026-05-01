import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  BrainCircuit,
  CirclePlay,
  Code2,
  Database,
  ExternalLink,
  GitFork,
  Link2,
  Mail,
  MapPin,
  Mouse,
  Phone,
  Sparkles,
} from "lucide-react";
import "./styles.css";

const intro =
  "Pre-final year B.Tech student at Graphic Era Hill University, Dehradun, specializing in AI & Data Science with strong foundations in Data Structures, Algorithms, OOP, DBMS, and Computer Networks. Proficient in C++, Java, and Python with experience building full-stack applications, REST APIs, and ML systems. Passionate about designing efficient, scalable software solutions and solving complex engineering problems.";

const skillGroups = [
  {
    title: "Languages",
    icon: Code2,
    items: ["C++", "Java", "Python", "JavaScript"],
  },
  {
    title: "Frameworks",
    icon: BrainCircuit,
    items: ["HTML", "CSS", "React.js", "Tailwind CSS", "Node.js", "Streamlit", "FastAPI"],
  },
  {
    title: "Data & Tools",
    icon: Database,
    items: ["NumPy", "Pandas", "Scikit-learn", "Matplotlib", "MySQL", "Git", "GitHub", "REST APIs"],
  },
  {
    title: "Coursework",
    icon: Link2,
    items: [
      "Data Structures and Algorithms",
      "Object Oriented Programming",
      "Database Management System",
      "Operating System",
      "Computer Networks",
    ],
  },
];

const projects = [
  {
    name: "Second-brain",
    stack: "Next.js / React / Tailwind CSS / Three.js",
    github: "https://github.com/anshulrawat2507/second-brain",
    live: "https://second-brain-psi-ashy.vercel.app/",
    summary:
      "A full-stack personal knowledge management platform with authentication, protected routes, notes, folders, tags, Markdown live preview, autosave, and rich bookmark previews.",
    metrics: ["Secure Auth", "CRUD Notes", "Bookmark System"],
  },
  {
    name: "Mental-Health-Classifier",
    stack: "Scikit-learn / Pandas / NLP / FastAPI",
    github: "https://github.com/anshulrawat2507/mental-health-classifier",
    live: "https://mental-health-classifier-84vtafmggw42uxyj4gnkks.streamlit.app/",
    summary:
      "An NLP mental-health text classifier trained on 6,000 samples with TF-IDF and SVM, reaching 81% accuracy and exposed through FastAPI and Streamlit for real-time inference.",
    metrics: ["81% Accuracy", "7 Endpoints", "Sub-second Inference"],
  },
  {
    name: "Crossword Crafter",
    stack: "React.js / Spring Boot / REST API / Tailwind CSS",
    github: "https://github.com/anshulrawat2507/CrosswordSpring",
    live: "https://crossword-spring.vercel.app/",
    summary:
      "A responsive crossword puzzle interface connected to a Spring Boot backend through REST APIs, with dynamic clue validation and optimized word placement logic.",
    metrics: ["REST Backend", "25% Fill Boost", "Puzzle UI"],
  },
  {
    name: "Healthify",
    stack: "Python / PySpark / Streamlit / MLlib",
    github: "https://github.com/anshulrawat2507/Healthify",
    live: "",
    summary:
      "A Streamlit disease prediction interface for diabetes and heart disease risk using structured clinical inputs, visualizations, and PySpark MLlib Logistic Regression models.",
    metrics: ["10K+ Records", "AUC-ROC", "Clinical Inputs"],
  },
];

const contacts = [
  {
    label: "Email",
    value: "anshulrawat519@gmail.com / anshulrawat2507.work@gmail.com",
    href: "mailto:anshulrawat519@gmail.com,anshulrawat2507.work@gmail.com",
    icon: Mail,
  },
  {
    label: "Phone",
    value: "+91-9368926483",
    href: "tel:+919368926483",
    icon: Phone,
  },
  {
    label: "LinkedIn",
    value: "anshulrawat2507",
    href: "https://www.linkedin.com/in/anshulrawat2507",
    icon: ExternalLink,
    brandIcon: "linkedin",
  },
  {
    label: "GitHub",
    value: "github.com/anshulrawat2507",
    href: "https://github.com/anshulrawat2507",
    icon: GitFork,
    brandIcon: "github",
  },
  {
    label: "Location",
    value: "Dehradun, Uttarakhand",
    href: "",
    icon: MapPin,
  },
];

const sectionLinks = [
  { id: "top", label: "Intro" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "01" },
  { id: "project-2-panel", label: "02" },
  { id: "project-3-panel", label: "03" },
  { id: "project-4-panel", label: "04" },
  { id: "contact", label: "Contact" },
];

const easeInOutCubic = (value) =>
  value < 0.5 ? 4 * value * value * value : 1 - Math.pow(-2 * value + 2, 3) / 2;

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

function usePortalProgress() {
  const [progress, setProgress] = useState(0);
  const progressRef = useRef(0);
  const autoAdvanceRef = useRef(false);
  const autoFrameRef = useRef(null);
  const touchStartYRef = useRef(null);
  const openPortalRef = useRef(null);

  useEffect(() => {
    progressRef.current = progress;
    document.body.classList.toggle("portal-open", progress >= 0.995);
    document.body.classList.toggle("portal-locked", progress < 0.995);
  }, [progress]);

  useEffect(() => {
    document.body.classList.add("portal-locked");

    const animateToOpen = () => {
      if (autoAdvanceRef.current) return;
      autoAdvanceRef.current = true;

      const startProgress = progressRef.current;
      const duration = 3300;
      const startTime = performance.now();

      const tick = (now) => {
        const elapsed = clamp((now - startTime) / duration);
        const next = startProgress + (1 - startProgress) * easeInOutCubic(elapsed);
        setProgress(next);

        if (elapsed < 1) {
          autoFrameRef.current = requestAnimationFrame(tick);
        }
      };

      autoFrameRef.current = requestAnimationFrame(tick);
    };

    openPortalRef.current = animateToOpen;

    const handleWheel = (event) => {
      if (progressRef.current >= 0.995) return;
      event.preventDefault();

      const direction = Math.sign(event.deltaY || 1);
      const strength = Math.min(Math.abs(event.deltaY), 140) / 140;

      setProgress((current) => {
        const next = clamp(current + direction * (0.055 + strength * 0.045));
        if (next > 0.3) requestAnimationFrame(animateToOpen);
        return next;
      });
    };

    const handleTouchStart = (event) => {
      if (progressRef.current >= 0.995) return;
      touchStartYRef.current = event.touches[0]?.clientY ?? null;
    };

    const handleTouchMove = (event) => {
      if (progressRef.current >= 0.995) return;
      const startY = touchStartYRef.current;
      const currentY = event.touches[0]?.clientY;
      if (startY === null || currentY === undefined) return;

      event.preventDefault();
      const delta = startY - currentY;
      touchStartYRef.current = currentY;

      setProgress((current) => {
        const next = clamp(current + delta / 620);
        if (next > 0.3) requestAnimationFrame(animateToOpen);
        return next;
      });
    };

    const handleKey = (event) => {
      if (progressRef.current >= 0.995) return;
      if (["ArrowDown", "PageDown", " "].includes(event.key)) {
        event.preventDefault();
        setProgress((current) => {
          const next = clamp(current + 0.12);
          if (next > 0.3) requestAnimationFrame(animateToOpen);
          return next;
        });
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: false });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });
    window.addEventListener("keydown", handleKey);

    return () => {
      openPortalRef.current = null;
      document.body.classList.remove("portal-open", "portal-locked");
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("keydown", handleKey);
      if (autoFrameRef.current) cancelAnimationFrame(autoFrameRef.current);
    };
  }, []);

  return [progress, () => openPortalRef.current?.()];
}

function BrandIcon({ type }) {
  if (type === "linkedin") {
    return (
      <svg className="brand-mark" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M5.3 8.9H1.8V22h3.5V8.9ZM3.6 2.6a2 2 0 1 0 0 4.1 2 2 0 0 0 0-4.1ZM22 14.5c0-3.9-2.1-5.8-4.9-5.8-2.2 0-3.2 1.2-3.8 2.1V8.9H9.9V22h3.5v-6.5c0-1.7.3-3.4 2.5-3.4 2.1 0 2.1 2 2.1 3.5V22h3.5v-7.5H22Z"
        />
      </svg>
    );
  }

  if (type === "github") {
    return (
      <svg className="brand-mark" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.6.1.8-.3.8-.6v-2.1c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 .1.7 2.8 3.2 2 .1-.8.4-1.4.8-1.7-2.6-.3-5.3-1.3-5.3-5.6 0-1.2.4-2.2 1.2-3-.1-.3-.5-1.5.1-3 0 0 1-.3 3.2 1.1a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.1 3.2-1.1.6 1.5.2 2.7.1 3 .8.8 1.2 1.8 1.2 3 0 4.3-2.7 5.3-5.3 5.6.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.1 11.1 0 0 0 12 .9Z"
        />
      </svg>
    );
  }

  return null;
}

function useActiveSection(enabled) {
  const [activeId, setActiveId] = useState("top");

  useEffect(() => {
    if (!enabled) return undefined;

    const panels = Array.from(document.querySelectorAll(".panel"));
    panels.forEach((panel) => {
      const rect = panel.getBoundingClientRect();
      const isInitiallyVisible = rect.top < window.innerHeight * 0.72 && rect.bottom > window.innerHeight * 0.28;
      panel.classList.toggle("is-visible", isInitiallyVisible);
      if (isInitiallyVisible) setActiveId(panel.id || "top");
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-visible", entry.isIntersecting);
          if (entry.isIntersecting) setActiveId(entry.target.id || "top");
        });
      },
      { rootMargin: "-24% 0px -24% 0px", threshold: 0.08 }
    );

    panels.forEach((panel) => observer.observe(panel));

    return () => observer.disconnect();
  }, [enabled]);

  return activeId;
}

function Header({ activeId }) {
  return (
    <header className="topbar">
      <a className="brand" href="#top" aria-label="Anshul Rawat home">
        <span>AR</span>
      </a>
      <nav aria-label="Primary navigation">
        <a className={activeId?.startsWith("project") || activeId === "projects" ? "is-active" : ""} href="#projects">
          Projects
        </a>
        <a className={activeId === "skills" ? "is-active" : ""} href="#skills">
          Skills
        </a>
        <a className={activeId === "contact" ? "is-active" : ""} href="#contact">
          Contact
        </a>
      </nav>
    </header>
  );
}

function SectionRail({ activeId }) {
  return (
    <aside className="section-rail" aria-label="Section progress">
      {sectionLinks.map((section) => (
        <a
          className={activeId === section.id ? "is-active" : ""}
          href={`#${section.id}`}
          key={section.id}
          aria-label={`Go to ${section.label}`}
        >
          <span>{section.label}</span>
        </a>
      ))}
    </aside>
  );
}

function HeroSection() {
  return (
    <section id="top" className="panel hero-panel is-visible" aria-label="Portfolio introduction">
      <div className="hero-copy misty-reveal">
        <p className="kicker">Pre-final Year B.Tech / AI & Data Science</p>
        <h1>
          Anshul
          <br />
          Rawat
        </h1>
        <p className="hero-description">{intro}</p>
        <div className="hero-actions">
          <a className="btn btn-solid" href="#projects">
            View Projects
            <ArrowUpRight size={17} strokeWidth={2.5} />
          </a>
          <a className="btn btn-outline" href="#skills">
            Explore Skills
          </a>
          <a
            className="btn btn-video"
            href="https://drive.google.com/file/d/1aFBiX3kfsKgKcP3EoJFWcvySHbqYrAW3/view?usp=sharing"
            target="_blank"
            rel="noreferrer"
          >
            <CirclePlay size={18} strokeWidth={2.4} />
            Watch Intro
          </a>
        </div>
      </div>

      <div className="portrait-stage misty-reveal">
        <div className="ambient ambient-one" aria-hidden="true" />
        <div className="ambient ambient-two" aria-hidden="true" />
        <figure className="portrait-card">
          <img src="/intro-portrait.jpeg" alt="Anshul Rawat working on a laptop" />
        </figure>
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section id="skills" className="panel skills-panel reveal-panel" aria-labelledby="skills-title">
      <div className="panel-glow skill-glow" aria-hidden="true" />
      <div className="section-heading">
        <h2 id="skills-title">Skills built for engineering useful systems.</h2>
      </div>
      <div className="skill-grid">
        {skillGroups.map(({ title, icon: Icon, items }, index) => (
          <article className="glass-card skill-card" style={{ "--delay": `${index * 95}ms` }} key={title}>
            <div className="skill-icon" aria-hidden="true">
              <Icon size={22} />
            </div>
            <h3>{title}</h3>
            <div className="chip-list">
              {items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
      <div className="skill-marquee" aria-hidden="true">
        <div>
          <span>DSA</span>
          <span>React</span>
          <span>FastAPI</span>
          <span>Scikit-learn</span>
          <span>PySpark</span>
          <span>REST APIs</span>
          <span>System Design</span>
          <span>Machine Learning</span>
          <span>DSA</span>
          <span>React</span>
          <span>FastAPI</span>
          <span>Scikit-learn</span>
          <span>PySpark</span>
          <span>REST APIs</span>
          <span>System Design</span>
          <span>Machine Learning</span>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index, featured = false }) {
  return (
    <article className={`project-card ${featured ? "is-featured" : ""}`}>
      <div className="project-card-top">
        <span className="project-label">{project.stack}</span>
        <a className="icon-link" href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.name} GitHub repository`}>
          <GitFork size={20} />
        </a>
      </div>
      <div>
        <p className="project-index">Featured Build {String(index).padStart(2, "0")}</p>
        <h2>{project.name}</h2>
      </div>
      <div className="project-footer">
        <div className="project-metrics" aria-label={`${project.name} highlights`}>
          {project.metrics.map((metric) => (
            <span key={metric}>{metric}</span>
          ))}
        </div>
        <div className="project-links">
          <a className="btn btn-outline compact" href={project.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          {project.live ? (
            <a className="btn btn-solid compact" href={project.live} target="_blank" rel="noreferrer">
              Live
              <ArrowUpRight size={15} />
            </a>
          ) : (
            <span className="btn btn-muted compact">No Deploy</span>
          )}
        </div>
      </div>
    </article>
  );
}

function ProjectSection({ project, index }) {
  const panelId = index === 1 ? "projects" : `project-${index}-panel`;

  return (
    <section
      id={panelId}
      className="panel project-panel reveal-panel"
      aria-labelledby={`project-${index}`}
    >
      <span className="project-ghost" aria-hidden="true">
        {String(index).padStart(2, "0")}
      </span>
      <div className="project-beam" aria-hidden="true" />
      <div className="project-copy">
        <p className="kicker">Project / {String(index).padStart(2, "0")}</p>
        <h2 id={`project-${index}`}>{project.name}</h2>
        <p>{project.summary}</p>
        <div className="project-timeline" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>
      <div className="project-stage">
        <div className="ambient ambient-one" aria-hidden="true" />
        <div className="ambient ambient-two" aria-hidden="true" />
        <ProjectCard project={project} index={index} />
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="panel contact-panel reveal-panel" aria-labelledby="contact-title">
      <div className="panel-glow contact-glow" aria-hidden="true" />
      <div className="section-heading">
        <p className="kicker">Contact</p>
        <h2 id="contact-title">Let's build the next sharp thing.</h2>
      </div>
      <div className="contact-grid">
        {contacts.map(({ label, value, href, icon: Icon, brandIcon }) => {
          const content = (
            <>
              <span className="contact-icon">
                <Icon size={20} />
              </span>
              <span>
                <strong>{label}</strong>
                <span className="contact-value">
                  {brandIcon ? <BrandIcon type={brandIcon} /> : null}
                  {value}
                </span>
              </span>
            </>
          );

          return href ? (
            <a className="glass-card contact-card" href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined} key={label}>
              {content}
            </a>
          ) : (
            <div className="glass-card contact-card" key={label}>
              {content}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Portfolio({ progress }) {
  const revealProgress = clamp((progress - 0.44) / 0.44);
  const softened = easeInOutCubic(revealProgress);
  const open = progress > 0.9;
  const activeId = useActiveSection(open);

  return (
    <main className={`internal-page ${open ? "can-click" : ""}`} style={{ "--reveal": softened }}>
      <div className="vibrant-bg" aria-hidden="true" />
      <div className="noise" aria-hidden="true" />
      <Header activeId={activeId} />
      {open ? <SectionRail activeId={activeId} /> : null}
      <HeroSection />
      <SkillsSection />
      {projects.map((project, index) => (
        <ProjectSection project={project} index={index + 1} key={project.name} />
      ))}
      <ContactSection />
    </main>
  );
}

function PortalCurtain({ progress }) {
  const eased = useMemo(() => easeInOutCubic(progress), [progress]);
  const scale = 1 + eased * 219;
  const opacity = clamp(1 - (progress - 0.85) / 0.15);

  return (
    <svg
      className="portal-curtain"
      style={{ opacity }}
      viewBox="0 0 1000 1000"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <mask id="portal-mask">
          <rect width="100%" height="100%" fill="white" />
          <g id="mask-group" style={{ transform: `translate(500px, 500px) scale(${scale})` }}>
            <text className="mask-name mask-first" x="0" y="-80" textAnchor="middle" dominantBaseline="middle" fill="black">
              ANSHUL
            </text>
            <text className="mask-name mask-last" x="0" y="88" textAnchor="middle" dominantBaseline="middle" fill="black">
              RAWAT
            </text>
          </g>
        </mask>
      </defs>
      <rect width="100%" height="100%" fill="#050505" mask="url(#portal-mask)" />
    </svg>
  );
}

function IntroOverlay({ progress, onActivate }) {
  const opacity = clamp(1 - progress / 0.2);
  const translateY = -60 * clamp(progress / 0.2);

  return (
    <div
      className="intro-overlay"
      style={{
        opacity,
        pointerEvents: progress < 0.2 ? "auto" : "none",
        transform: `translate3d(-50%, ${translateY}px, 0)`,
      }}
      aria-hidden={progress >= 0.2}
      onClick={onActivate}
      onTouchEnd={onActivate}
    >
      <Mouse className="mouse-icon" size={26} strokeWidth={1.7} />
      <span>Scroll to execute</span>
    </div>
  );
}

function ProgressIndicator({ progress }) {
  return (
    <div className="progress-shell" aria-hidden="true">
      <div className="progress-fill" style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}

function App() {
  const [progress, openPortal] = usePortalProgress();

  return (
    <>
      <Portfolio progress={progress} />
      <PortalCurtain progress={progress} />
      <IntroOverlay progress={progress} onActivate={openPortal} />
      <ProgressIndicator progress={progress} />
      <div className="corner-signal" aria-hidden="true">
        <Sparkles size={14} />
        <span>{Math.round(progress * 100).toString().padStart(3, "0")}%</span>
      </div>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);

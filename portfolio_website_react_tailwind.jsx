import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Moon,
  Sun,
} from "lucide-react";

/**
 * Single-file Portfolio Website
 * - React + Tailwind
 * - Framer Motion animations
 * - Accessible, responsive, clean layout
 *
 * Customize:
 * 1) Update `PROFILE` and `PROJECTS`
 * 2) Replace links (GitHub/LinkedIn/Resume)
 * 3) Add/remove sections as you like
 */

const PROFILE = {
  name: "Anush",
  title: "Software Engineer · Full‑Stack",
  location: "India",
  tagline:
    "I build fast, friendly web apps—clean UX, solid engineering, and a sprinkle of delight.",
  email: "you@example.com",
  github: "https://github.com/your-handle",
  linkedin: "https://www.linkedin.com/in/your-handle",
  resumeUrl: "#", // put a PDF link here
  availability: "Open to freelance & full‑time roles",
};

const SKILLS = [
  "JavaScript/TypeScript",
  "React / Next.js",
  "Node.js",
  "REST APIs",
  "PostgreSQL",
  "Tailwind",
  "Testing",
  "Performance",
];

const PROJECTS = [
  {
    name: "Project Atlas",
    description:
      "A dashboard for tracking KPIs with role-based access, real-time updates, and exportable reports.",
    highlights: [
      "Built reusable component system",
      "Optimized queries and reduced load time",
      "Implemented auth + permissions",
    ],
    stack: ["React", "Node", "Postgres"],
    links: {
      live: "#",
      repo: "#",
    },
  },
  {
    name: "QuickCart",
    description:
      "E‑commerce storefront with search, filters, carts, and payments—mobile-first UX.",
    highlights: ["Pixel-tight UI", "Stripe integration", "SEO-friendly pages"],
    stack: ["Next.js", "Stripe", "Tailwind"],
    links: {
      live: "#",
      repo: "#",
    },
  },
  {
    name: "NoteSprint",
    description:
      "A lightweight notes app with markdown, tags, and offline-first syncing.",
    highlights: ["Offline cache", "Keyboard shortcuts", "Fast search"],
    stack: ["React", "IndexedDB", "Vite"],
    links: {
      live: "#",
      repo: "#",
    },
  },
];

const EXPERIENCE = [
  {
    role: "Software Engineer",
    company: "Your Company",
    period: "2024 — Present",
    points: [
      "Shipped features end-to-end across frontend and backend.",
      "Improved Lighthouse performance scores through code-splitting and caching.",
      "Collaborated with product/design to refine UX and reduce friction.",
    ],
  },
  {
    role: "Intern",
    company: "Another Company",
    period: "2023 — 2024",
    points: [
      "Built internal tools to automate reporting and reduce manual work.",
      "Wrote tests and improved reliability of key workflows.",
    ],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}

function useLocalStorageState(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore
    }
  }, [key, value]);

  return [value, setValue];
}

function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="scroll-mt-24">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="mb-6"
      >
        <p className="text-xs font-semibold tracking-widest text-neutral-500 dark:text-neutral-400">
          {eyebrow}
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50">
          {title}
        </h2>
      </motion.div>
      {children}
    </section>
  );
}

function Pill({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-neutral-200 bg-white/70 px-3 py-1 text-xs font-medium text-neutral-700 shadow-sm backdrop-blur dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-200">
      {children}
    </span>
  );
}

function NavLink({ href, children }) {
  return (
    <a
      href={href}
      className="rounded-full px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-400/60 dark:text-neutral-200 dark:hover:bg-neutral-800 dark:hover:text-white"
    >
      {children}
    </a>
  );
}

function IconButton({ label, href, onClick, children }) {
  const common =
    "inline-flex items-center justify-center rounded-xl border border-neutral-200 bg-white/70 p-2.5 text-neutral-700 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-400/60 dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-200 dark:hover:bg-neutral-900";

  if (href) {
    return (
      <a className={common} href={href} target="_blank" rel="noreferrer" aria-label={label}>
        {children}
      </a>
    );
  }

  return (
    <button className={common} onClick={onClick} aria-label={label} type="button">
      {children}
    </button>
  );
}

function GradientBG() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-neutral-200/60 blur-3xl dark:bg-neutral-800/50" />
      <div className="absolute -right-40 top-24 h-[28rem] w-[28rem] rounded-full bg-neutral-200/60 blur-3xl dark:bg-neutral-800/50" />
      <div className="absolute left-1/3 top-[38rem] h-[26rem] w-[26rem] rounded-full bg-neutral-200/60 blur-3xl dark:bg-neutral-800/50" />
    </div>
  );
}

function Toast({ show, message }) {
  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.98 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-2xl border border-neutral-200 bg-white/80 px-4 py-2 text-sm font-medium text-neutral-800 shadow-lg backdrop-blur dark:border-neutral-800 dark:bg-neutral-950/70 dark:text-neutral-100"
          role="status"
          aria-live="polite"
        >
          {message}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default function PortfolioSite() {
  const [dark, setDark] = useLocalStorageState("portfolio_dark", true);
  const [toast, setToast] = useState({ show: false, message: "" });

  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [dark]);

  const year = useMemo(() => new Date().getFullYear(), []);

  const showToast = (message) => {
    setToast({ show: true, message });
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => setToast({ show: false, message: "" }), 2200);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast("Email copied!");
    } catch {
      showToast("Couldn’t copy. You can manually copy it.");
    }
  };

  return (
    <div className={cx("min-h-screen bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-50")}> 
      <div className="relative">
        <GradientBG />

        {/* Top Nav */}
        <header className="sticky top-0 z-40 border-b border-neutral-200/70 bg-neutral-50/70 backdrop-blur dark:border-neutral-900/80 dark:bg-neutral-950/60">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
            <a href="#top" className="group inline-flex items-center gap-2">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl border border-neutral-200 bg-white/80 text-sm font-semibold shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                {PROFILE.name.slice(0, 1).toUpperCase()}
              </span>
              <div className="leading-tight">
                <div className="text-sm font-semibold tracking-tight">
                  {PROFILE.name}
                </div>
                <div className="text-xs text-neutral-500 dark:text-neutral-400">
                  {PROFILE.title}
                </div>
              </div>
            </a>

            <nav className="hidden items-center gap-1 md:flex">
              <NavLink href="#projects">Projects</NavLink>
              <NavLink href="#skills">Skills</NavLink>
              <NavLink href="#experience">Experience</NavLink>
              <NavLink href="#contact">Contact</NavLink>
            </nav>

            <div className="flex items-center gap-2">
              <IconButton
                label={dark ? "Switch to light mode" : "Switch to dark mode"}
                onClick={() => setDark((v) => !v)}
              >
                {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </IconButton>
              <IconButton label="GitHub" href={PROFILE.github}>
                <Github className="h-5 w-5" />
              </IconButton>
              <IconButton label="LinkedIn" href={PROFILE.linkedin}>
                <Linkedin className="h-5 w-5" />
              </IconButton>
            </div>
          </div>
        </header>

        {/* Page */}
        <main id="top" className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 sm:pt-14">
          {/* Hero */}
          <div className="grid items-start gap-10 md:grid-cols-[1.2fr_0.8fr]">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
              <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white/70 px-3 py-1 text-xs font-semibold text-neutral-700 shadow-sm backdrop-blur dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-200">
                <span className="inline-block h-2 w-2 rounded-full bg-neutral-700 dark:bg-neutral-300" />
                {PROFILE.availability}
              </div>

              <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
                Hi, I’m <span className="underline decoration-neutral-300 underline-offset-8 dark:decoration-neutral-700">{PROFILE.name}</span>.
                <br />
                {" "}
                <span className="text-neutral-700 dark:text-neutral-300">{PROFILE.title}</span>
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
                {PROFILE.tagline}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-2xl bg-neutral-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-neutral-400/60 dark:bg-white dark:text-neutral-900"
                >
                  View projects <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href={PROFILE.resumeUrl}
                  className="inline-flex items-center gap-2 rounded-2xl border border-neutral-200 bg-white/70 px-4 py-2.5 text-sm font-semibold text-neutral-900 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-400/60 dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-50 dark:hover:bg-neutral-900"
                >
                  Download resume <Download className="h-4 w-4" />
                </a>

                <button
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 rounded-2xl border border-neutral-200 bg-white/70 px-4 py-2.5 text-sm font-semibold text-neutral-900 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-400/60 dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-50 dark:hover:bg-neutral-900"
                  type="button"
                >
                  Email me <Mail className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4" /> {PROFILE.location}
                </span>
                <span className="text-neutral-300 dark:text-neutral-700">•</span>
                <span className="inline-flex items-center gap-2">
                  <Briefcase className="h-4 w-4" /> Building web products
                </span>
                <span className="text-neutral-300 dark:text-neutral-700">•</span>
                <span className="inline-flex items-center gap-2">
                  <Code2 className="h-4 w-4" /> TypeScript-first
                </span>
              </div>
            </motion.div>

            {/* Summary Card */}
            <motion.aside
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="rounded-3xl border border-neutral-200 bg-white/70 p-6 shadow-sm backdrop-blur dark:border-neutral-800 dark:bg-neutral-900/60"
            >
              <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-50">Snapshot</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                I like building products that feel snappy and simple. I care about accessibility, performance,
                and developer experience.
              </p>

              <div className="mt-5">
                <p className="text-xs font-semibold tracking-widest text-neutral-500 dark:text-neutral-400">
                  Top skills
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SKILLS.slice(0, 6).map((s) => (
                    <Pill key={s}>{s}</Pill>
                  ))}
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-neutral-200 bg-white/60 p-4 dark:border-neutral-800 dark:bg-neutral-950/30">
                <p className="text-xs font-semibold tracking-widest text-neutral-500 dark:text-neutral-400">
                  Contact
                </p>
                <a
                  className="mt-2 block text-sm font-semibold text-neutral-900 underline decoration-neutral-300 underline-offset-4 hover:decoration-neutral-500 dark:text-neutral-50 dark:decoration-neutral-700"
                  href={`mailto:${PROFILE.email}`}
                >
                  {PROFILE.email}
                </a>
                <div className="mt-3 flex gap-2">
                  <IconButton label="Email" href={`mailto:${PROFILE.email}`}>
                    <Mail className="h-5 w-5" />
                  </IconButton>
                  <IconButton label="GitHub" href={PROFILE.github}>
                    <Github className="h-5 w-5" />
                  </IconButton>
                  <IconButton label="LinkedIn" href={PROFILE.linkedin}>
                    <Linkedin className="h-5 w-5" />
                  </IconButton>
                </div>
              </div>
            </motion.aside>
          </div>

          <div className="mt-14 grid gap-12">
            {/* Projects */}
            <Section id="projects" eyebrow="WORK" title="Selected projects">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {PROJECTS.map((p) => (
                  <motion.article
                    key={p.name}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-80px" }}
                    className="group rounded-3xl border border-neutral-200 bg-white/70 p-5 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:bg-white dark:border-neutral-800 dark:bg-neutral-900/60 dark:hover:bg-neutral-900"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-base font-semibold tracking-tight text-neutral-900 dark:text-neutral-50">
                        {p.name}
                      </h3>
                      <span className="rounded-full border border-neutral-200 bg-white px-2 py-1 text-[11px] font-semibold text-neutral-700 dark:border-neutral-800 dark:bg-neutral-950/40 dark:text-neutral-200">
                        {p.stack[0]}
                      </span>
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                      {p.description}
                    </p>

                    <ul className="mt-3 space-y-1 text-sm text-neutral-700 dark:text-neutral-300">
                      {p.highlights.slice(0, 3).map((h) => (
                        <li key={h} className="flex gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-400 dark:bg-neutral-600" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {p.stack.map((s) => (
                        <Pill key={s}>{s}</Pill>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center gap-2">
                      <a
                        href={p.links.live}
                        className="inline-flex items-center gap-2 rounded-2xl bg-neutral-900 px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-neutral-400/60 dark:bg-white dark:text-neutral-900"
                        target="_blank"
                        rel="noreferrer"
                      >
                        Live <ArrowRight className="h-4 w-4" />
                      </a>
                      <a
                        href={p.links.repo}
                        className="inline-flex items-center gap-2 rounded-2xl border border-neutral-200 bg-white/70 px-3 py-2 text-xs font-semibold text-neutral-900 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-400/60 dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-50 dark:hover:bg-neutral-900"
                        target="_blank"
                        rel="noreferrer"
                      >
                        Code <Github className="h-4 w-4" />
                      </a>
                    </div>
                  </motion.article>
                ))}
              </div>
            </Section>

            {/* Skills */}
            <Section id="skills" eyebrow="TOOLBOX" title="Skills & strengths">
              <div className="grid gap-4 md:grid-cols-2">
                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: "-80px" }}
                  className="rounded-3xl border border-neutral-200 bg-white/70 p-6 shadow-sm backdrop-blur dark:border-neutral-800 dark:bg-neutral-900/60"
                >
                  <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-50">
                    What I’m good at
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                    Turning messy requirements into clean UI and dependable systems. I’m happiest when I can
                    ship, measure, and iterate.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {SKILLS.map((s) => (
                      <Pill key={s}>{s}</Pill>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: "-80px" }}
                  className="rounded-3xl border border-neutral-200 bg-white/70 p-6 shadow-sm backdrop-blur dark:border-neutral-800 dark:bg-neutral-900/60"
                >
                  <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-50">
                    What you can expect
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-neutral-700 dark:text-neutral-300">
                    {["Product-minded engineering", "Fast feedback loops", "Readable code", "Accessible UI", "Performance focus"].map(
                      (x) => (
                        <li key={x} className="flex gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-400 dark:bg-neutral-600" />
                          <span>{x}</span>
                        </li>
                      )
                    )}
                  </ul>
                  <div className="mt-5 rounded-2xl border border-neutral-200 bg-white/60 p-4 text-sm text-neutral-700 dark:border-neutral-800 dark:bg-neutral-950/30 dark:text-neutral-300">
                    <span className="font-semibold text-neutral-900 dark:text-neutral-50">Tip:</span> Swap in a
                    real headshot and screenshots for a big credibility boost.
                  </div>
                </motion.div>
              </div>
            </Section>

            {/* Experience */}
            <Section id="experience" eyebrow="TIMELINE" title="Experience">
              <div className="grid gap-4">
                {EXPERIENCE.map((e) => (
                  <motion.div
                    key={e.role + e.company}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-80px" }}
                    className="rounded-3xl border border-neutral-200 bg-white/70 p-6 shadow-sm backdrop-blur dark:border-neutral-800 dark:bg-neutral-900/60"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-base font-semibold tracking-tight text-neutral-900 dark:text-neutral-50">
                          {e.role} · {e.company}
                        </h3>
                        <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">{e.period}</p>
                      </div>
                      <span className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white/70 px-3 py-1 text-xs font-semibold text-neutral-700 shadow-sm backdrop-blur dark:border-neutral-800 dark:bg-neutral-950/40 dark:text-neutral-200">
                        <Briefcase className="h-4 w-4" />
                        {e.company}
                      </span>
                    </div>
                    <ul className="mt-4 space-y-2 text-sm text-neutral-700 dark:text-neutral-300">
                      {e.points.map((p) => (
                        <li key={p} className="flex gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-400 dark:bg-neutral-600" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </Section>

            {/* Contact */}
            <Section id="contact" eyebrow="SAY HI" title="Contact">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-80px" }}
                className="rounded-3xl border border-neutral-200 bg-white/70 p-6 shadow-sm backdrop-blur dark:border-neutral-800 dark:bg-neutral-900/60"
              >
                <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
                  <div>
                    <h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-50">
                      Let’s build something
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                      Want to collaborate or hire me? Email me and I’ll reply ASAP.
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="inline-flex items-center gap-2 rounded-2xl bg-neutral-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-neutral-400/60 dark:bg-white dark:text-neutral-900"
                      >
                        Email <Mail className="h-4 w-4" />
                      </a>
                      <button
                        onClick={copyEmail}
                        className="inline-flex items-center gap-2 rounded-2xl border border-neutral-200 bg-white/70 px-4 py-2.5 text-sm font-semibold text-neutral-900 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-400/60 dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-50 dark:hover:bg-neutral-900"
                        type="button"
                      >
                        Copy email
                      </button>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-neutral-200 bg-white/60 p-4 dark:border-neutral-800 dark:bg-neutral-950/30">
                    <p className="text-xs font-semibold tracking-widest text-neutral-500 dark:text-neutral-400">
                      Social
                    </p>
                    <div className="mt-3 grid gap-2">
                      <a
                        className="group flex items-center justify-between rounded-xl border border-neutral-200 bg-white/70 px-3 py-2 text-sm font-semibold text-neutral-900 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:bg-white dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-50 dark:hover:bg-neutral-900"
                        href={PROFILE.github}
                        target="_blank"
                        rel="noreferrer"
                      >
                        GitHub
                        <ArrowRight className="h-4 w-4" />
                      </a>
                      <a
                        className="group flex items-center justify-between rounded-xl border border-neutral-200 bg-white/70 px-3 py-2 text-sm font-semibold text-neutral-900 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:bg-white dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-50 dark:hover:bg-neutral-900"
                        href={PROFILE.linkedin}
                        target="_blank"
                        rel="noreferrer"
                      >
                        LinkedIn
                        <ArrowRight className="h-4 w-4" />
                      </a>
                      <a
                        className="group flex items-center justify-between rounded-xl border border-neutral-200 bg-white/70 px-3 py-2 text-sm font-semibold text-neutral-900 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:bg-white dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-50 dark:hover:bg-neutral-900"
                        href={`mailto:${PROFILE.email}`}
                      >
                        {PROFILE.email}
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </Section>
          </div>

          <footer className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-neutral-200/70 pt-8 text-sm text-neutral-600 dark:border-neutral-900/80 dark:text-neutral-400 sm:flex-row">
            <div>© {year} {PROFILE.name}. All rights reserved.</div>
            <div className="flex items-center gap-2">
              <a
                className="rounded-full px-3 py-2 font-semibold hover:bg-neutral-100 hover:text-neutral-900 dark:hover:bg-neutral-900 dark:hover:text-neutral-50"
                href="#top"
              >
                Back to top
              </a>
            </div>
          </footer>
        </main>

        <Toast show={toast.show} message={toast.message} />
      </div>
    </div>
  );
}

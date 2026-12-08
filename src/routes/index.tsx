import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import cutout from "@/assets/priyanthy-cutout.png";
import solaxHome from "@/assets/projects/solax-home.png";
import insafeHome from "@/assets/projects/insafe-home.svg";
import garageflowHome from "@/assets/projects/garageflow-home.png";
import stayzoHome from "@/assets/projects/stayzo-home.png";
import campusassistHome from "@/assets/projects/campusassist-home.svg";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  ArrowUpRight,
  ArrowDown,
  Send,
  CheckCircle2,
  AlertCircle,
  Menu,
  X,
} from "lucide-react";
import { contactSchema, sendContactEmail } from "@/lib/contact";
import { ProjectGrid, type ProjectItem } from "@/components/ProjectGrid";
import { TechLogo } from "@/components/TechLogo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Priyanthy Sithamparanathan — Full-Stack Developer Portfolio" },
      {
        name: "description",
        content:
          "Portfolio of Priyanthy Sithamparanathan, Computer Science & Technology undergraduate building full-stack web and mobile apps.",
      },
      { property: "og:title", content: "Priyanthy Sithamparanathan — Portfolio" },
      {
        property: "og:description",
        content: "Full-stack web & mobile projects, skills and contact.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location?: string;
  points: string[];
}

// Add future roles here:
// {
//   period: "Jan 2027 — Present",
//   role: "Software Engineering Intern",
//   company: "Company Name",
//   location: "Colombo, Sri Lanka",
//   points: ["Built and shipped full-stack features..."],
// }
const experiences: ExperienceItem[] = [];

// Replace each coverImage with your uploaded project homepage screenshot and update repoUrl with the exact repository link.
const projects: ProjectItem[] = [
  {
    n: "01",
    name: "SolaX",
    sub: "Solar Energy Web Platform",
    date: "Aug — Nov 2025",
    coverImage: solaxHome,
    repoUrl: "https://github.com/Priyanthy10?tab=repositories",
    tech: ["React.js", "TypeScript", "PHP", "MySQL", "JavaScript"],
    points: [
      "Full-stack solar platform with role-based dashboards, product & service management and order processing.",
      "PHP + MySQL backend with REST APIs and AJAX for payments, chat and notifications.",
    ],
  },
  {
    n: "02",
    name: "InSafe",
    sub: "Crime Alert Mobile App",
    date: "Jan 2026",
    coverImage: insafeHome,
    repoUrl: "https://github.com/Priyanthy10?tab=repositories",
    tech: ["React Native", "TypeScript", "OpenStreetMap", "REST API"],
    points: [
      "Mobile app with authentication, crime reporting, location tracking and alerts.",
      "Interactive maps visualising crime-prone areas with polygon zones.",
    ],
  },
  {
    n: "03",
    name: "GarageFlow",
    sub: "Garage Management System",
    date: "Feb 2026",
    coverImage: garageflowHome,
    repoUrl: "https://github.com/Priyanthy10?tab=repositories",
    tech: ["React.js", "Tailwind", "Python", "Django REST", "MySQL"],
    points: [
      "Role-based dashboards, job cards and vehicle service tracking.",
      "Inventory, spare-parts monitoring and invoicing.",
    ],
  },
  {
    n: "04",
    name: "Stayzo",
    sub: "Tenant & Property Intelligence",
    date: "Apr — Aug 2026",
    coverImage: stayzoHome,
    repoUrl: "https://github.com/Priyanthy10?tab=repositories",
    tech: ["Next.js", "Node.js", "PostgreSQL", "Prisma", "Socket.IO", "Google Maps"],
    points: [
      "Rental platform with listings, advanced search, booking and document verification.",
      "Email OTP auth, real-time chat with Socket.IO and Google Maps.",
    ],
  },
  {
    n: "05",
    name: "CampusAssist",
    sub: "Multilingual University Assistant",
    date: "Oct 2026",
    coverImage: campusassistHome,
    repoUrl: "https://github.com/Priyanthy10?tab=repositories",
    tech: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "JWT"],
    points: [
      "AI-powered multilingual platform for academic programmes and campus services.",
      "REST APIs with JWT authentication and role-based access.",
    ],
  },
];

const skills: Record<string, string[]> = {
  Languages: ["JavaScript", "TypeScript", "C", "Java", "Python", "PHP", "SQL"],
  Frontend: ["React.js", "Next.js", "React Native", "HTML5", "CSS3", "Tailwind CSS"],
  Backend: ["Node.js", "Express.js", "Django REST", "NestJS", "REST APIs"],
  Databases: ["MySQL", "PostgreSQL", "Prisma ORM"],
  Tools: ["Git", "GitHub", "VS Code", "Postman", "CI/CD", "Docker", "Vercel", "Figma", "XAMPP"],
};

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.15 },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const m = (e: MouseEvent) => {
      if (dot.current)
        dot.current.style.transform = `translate(${e.clientX - 10}px, ${e.clientY - 10}px)`;
    };
    window.addEventListener("mousemove", m);
    return () => window.removeEventListener("mousemove", m);
  }, []);
  return (
    <div
      ref={dot}
      className="pointer-events-none fixed left-0 top-0 z-[70] hidden h-5 w-5 rounded-full border-2 border-foreground bg-card/75 transition-transform duration-75 md:block"
    />
  );
}

function Cover() {
  const [o, setO] = useState({ x: 0, y: 0 });
  return (
    <section
      id="home"
      onMouseMove={(e) =>
        setO({
          x: (e.clientX / window.innerWidth - 0.5) * 20,
          y: (e.clientY / window.innerHeight - 0.5) * 20,
        })
      }
      className="relative h-[100svh] min-h-[580px] overflow-hidden bg-background text-foreground"
    >
      {/* Big background word */}
      <h1
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[14%] select-none text-center font-display text-[clamp(3.2rem,14.5vw,13rem)] uppercase leading-[0.82] tracking-tight text-foreground transition-transform duration-300 sm:top-[12%]"
        style={{ transform: `translate(${-o.x}px, ${-o.y}px)` }}
      >
        PORTFOLIO
      </h1>

      {/* Cut-out photo centered at bottom */}
      <img
        src={cutout}
        alt="Priyanthy Sithamparanathan"
        className="rise pointer-events-none absolute bottom-0 left-1/2 z-10 h-[50vh] max-w-[95vw] -translate-x-1/2 object-contain object-bottom contrast-[1.03] drop-shadow-[0_14px_28px_rgba(116,87,81,0.18)] sm:h-[64vh] sm:max-w-none md:h-[76vh]"
        style={{ marginLeft: o.x * 0.5 }}
      />

      {/* Side vertical texts */}
      <p className="absolute left-2.5 top-20 z-20 font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-foreground [writing-mode:vertical-rl] sm:left-8 sm:top-24 sm:text-[11px] sm:tracking-[0.35em]">
        Sri Lanka
      </p>
      <p className="absolute bottom-5 left-2.5 z-20 rotate-180 font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-foreground [writing-mode:vertical-rl] sm:bottom-10 sm:left-8 sm:text-[11px] sm:tracking-[0.35em]">
        2026
      </p>
      <div className="absolute right-3 top-20 z-20 h-4 w-4 bg-foreground sm:right-10 sm:top-24 sm:h-6 sm:w-6" />

      {/* Name — placed beside photo cleanly below PORTFOLIO on both mobile and desktop */}
      <div className="absolute right-3 top-[34%] z-20 rounded-sm bg-background/85 px-2 py-1 text-right backdrop-blur-[2px] sm:right-10 sm:top-[58%] sm:bg-transparent sm:p-0 sm:backdrop-blur-none">
        <p className="font-display italic text-3xl leading-none text-foreground sm:text-5xl md:text-6xl">
          Priyanthy
        </p>
        <p className="mt-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-foreground/85 sm:mt-1 sm:text-xs sm:tracking-[0.26em]">
          Sithamparanathan
        </p>
      </div>

      {/* Role */}
      <div className="absolute bottom-5 left-8 z-20 rounded-sm bg-background/85 px-1.5 py-0.5 backdrop-blur-[2px] sm:bottom-10 sm:left-20 sm:bg-transparent sm:p-0 sm:backdrop-blur-none">
        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-foreground/80 sm:text-xs sm:tracking-[0.3em]">
          Creative
        </p>
        <p className="font-display text-2xl leading-[0.95] text-foreground sm:text-4xl md:text-5xl">
          Full-Stack
          <br />
          <span className="italic">Developer</span>
        </p>
      </div>

      <a
        href="#about"
        className="absolute bottom-5 right-3 z-20 flex items-center gap-1.5 rounded-sm bg-background/85 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-foreground backdrop-blur-[2px] transition-colors hover:text-primary sm:bottom-10 sm:right-10 sm:gap-2 sm:bg-transparent sm:p-0 sm:text-xs sm:tracking-[0.3em] sm:backdrop-blur-none"
      >
        Scroll <ArrowDown className="h-3.5 w-3.5 animate-bounce sm:h-4 sm:w-4" />
      </a>
    </section>
  );
}

function Marquee() {
  const words = [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Django",
    "PostgreSQL",
    "React Native",
    "NestJS",
  ];
  return (
    <div className="overflow-hidden border-y border-foreground/25 bg-muted py-4 text-foreground sm:py-5">
      <div className="marquee flex w-max gap-8 font-display italic text-2xl sm:gap-12 sm:text-4xl">
        {[...words, ...words].map((w, i) => (
          <span key={i} className="flex items-center gap-8 sm:gap-12">
            {w}
            <span className="text-sm not-italic opacity-60">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Label({ n, t }: { n: string; t: string }) {
  return (
    <p className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.26em] text-foreground/80 sm:mb-6 sm:gap-4 sm:text-xs sm:tracking-[0.3em]">
      <span className="font-bold text-foreground">{n}</span>
      <span className="h-px w-10 bg-foreground/30 sm:w-12" />
      {t}
    </p>
  );
}

function About() {
  return (
    <section id="about" className="bg-background px-4 py-20 text-foreground sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Label n="(01)" t="About" />
        <h2 className="reveal font-display text-5xl leading-[0.95] text-foreground sm:text-6xl md:text-8xl">
          I build things
          <br />
          <span className="italic opacity-80">for the web</span> &amp; pocket.
        </h2>
        <div className="mt-10 grid gap-8 sm:mt-14 md:grid-cols-2 md:gap-12">
          <p className="reveal text-base leading-relaxed text-foreground/90 sm:text-lg">
            Final-year Computer Science and Technology undergraduate with hands-on experience in
            full-stack web and mobile development. Skilled in RESTful APIs, database management,
            version control and problem-solving with modern technologies. Seeking a Software
            Engineering internship to contribute to real-world projects.
          </p>
          <div className="reveal grid gap-px overflow-hidden rounded-sm border border-foreground/25 bg-foreground/20">
            {[
              ["Focus", "Full-Stack Web & Mobile", "React, Next.js, Node.js, Django REST, NestJS"],
              [
                "Availability",
                "Open to Opportunities",
                "Software Engineering Internships & Projects",
              ],
            ].map(([k, v, sub]) => (
              <div
                key={k}
                className="group bg-card p-5 text-foreground transition-colors hover:bg-muted sm:p-6"
              >
                <p className="font-mono text-xs font-bold uppercase tracking-widest opacity-75">
                  {k}
                </p>
                <p className="mt-2 font-display text-2xl text-primary sm:text-3xl">{v}</p>
                <p className="mt-1 text-sm opacity-85">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section
      id="experience"
      className="border-y border-foreground/20 bg-muted px-4 py-20 text-foreground sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <Label n="(02)" t="Experience" />
        <h2 className="reveal mb-10 font-display text-5xl text-foreground sm:mb-14 sm:text-6xl md:text-8xl">
          Experience<span className="italic opacity-70">.</span>
        </h2>
        {experiences.length === 0 ? (
          <div className="reveal grid gap-6 rounded-sm border border-foreground/25 bg-card p-6 text-foreground sm:gap-8 sm:p-8 md:grid-cols-[1fr_1.4fr] md:p-12">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.26em] opacity-75">
                00 · Upcoming
              </p>
              <p className="mt-3 font-display text-3xl leading-tight md:text-4xl">
                Space reserved
                <br />
                <span className="italic opacity-80">for next chapter</span>
              </p>
            </div>
            <div className="flex flex-col justify-between gap-6">
              <p className="text-sm leading-relaxed opacity-85 sm:text-base">
                Currently focused on building full-stack projects and preparing for a Software
                Engineering internship. Professional roles and industry experience will be updated
                here soon.
              </p>
              <div>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-sm bg-foreground px-5 py-3 font-mono text-xs font-bold uppercase tracking-widest text-background transition-colors hover:bg-primary"
                >
                  Hire or collaborate <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid gap-px overflow-hidden rounded-sm border border-foreground/25 bg-foreground/20">
            {experiences.map((exp) => (
              <div
                key={`${exp.company}-${exp.period}`}
                className="reveal grid gap-6 bg-card p-6 text-foreground sm:p-8 md:grid-cols-[1fr_1.6fr]"
              >
                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-widest opacity-75">
                    {exp.period}
                  </p>
                  <h3 className="mt-2 font-display text-3xl">{exp.role}</h3>
                  <p className="mt-1 text-sm opacity-80">
                    {exp.company}
                    {exp.location ? ` · ${exp.location}` : ""}
                  </p>
                </div>
                <ul className="space-y-3 opacity-85">
                  {exp.points.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <span className="font-bold">→</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="work" className="bg-background px-4 py-20 text-foreground sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Label n="(03)" t="Selected Work" />
        <div className="mb-10 flex flex-col justify-between gap-4 sm:mb-12 md:flex-row md:items-end">
          <h2 className="reveal font-display text-5xl text-foreground sm:text-6xl md:text-8xl">
            Projects<span className="italic opacity-70">.</span>
          </h2>
          <p className="max-w-sm font-mono text-xs uppercase tracking-widest text-foreground/80">
            Click any project card to open its GitHub repository.
          </p>
        </div>
        <ProjectGrid projects={projects} />
      </div>
    </section>
  );
}

function Skills() {
  const cats = ["All", ...Object.keys(skills)];
  const [cat, setCat] = useState("All");
  const list = cat === "All" ? Object.values(skills).flat() : (skills[cat] ?? []);
  return (
    <section
      id="skills"
      className="border-y border-foreground/20 bg-muted px-4 py-20 text-foreground sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <Label n="(04)" t="Stack" />
        <h2 className="reveal mb-6 font-display text-5xl text-foreground sm:mb-8 sm:text-6xl">
          Toolbox<span className="italic opacity-70">.</span>
        </h2>
        <div className="mb-6 flex flex-wrap gap-1.5">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-sm border px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-widest transition-colors sm:px-3.5 ${cat === c ? "border-foreground bg-foreground text-background" : "border-foreground/25 bg-card text-foreground hover:border-foreground"}`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {list.map((s, i) => (
            <span
              key={cat + s}
              className="rise inline-flex cursor-default items-center gap-2 rounded-sm border border-foreground/25 bg-card px-3 py-1.5 text-xs font-semibold text-foreground transition-all hover:-translate-y-0.5 hover:border-foreground hover:bg-foreground hover:text-background sm:px-3.5 sm:py-2 md:text-sm"
              style={{ animationDelay: `${i * 0.02}s` }}
            >
              <TechLogo name={s} />
              <span>{s}</span>
            </span>
          ))}
        </div>
        <p className="mt-8 font-mono text-[11px] font-medium uppercase tracking-widest text-foreground/80">
          Core: OOP · Database Management · API Integration · Responsive Design · Role-Based Access
        </p>
      </div>
    </section>
  );
}

function Contact() {
  const links = [
    { i: Mail, l: "Email", v: "pirijanthyp@gmail.com", h: "mailto:pirijanthyp@gmail.com" },
    { i: Phone, l: "Phone", v: "070 189 5492", h: "tel:+94701895492" },
    { i: Github, l: "GitHub", v: "@Priyanthy10", h: "https://github.com/Priyanthy10" },
    {
      i: Linkedin,
      l: "LinkedIn",
      v: "priyanthy-sithamparanathan",
      h: "https://linkedin.com/in/priyanthy-sithamparanathan-828816340",
    },
  ];

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFeedback("");

    const parsed = contactSchema.safeParse({ name, email, subject, message });
    if (!parsed.success) {
      setStatus("error");
      setFeedback(parsed.error.issues[0]?.message ?? "Please check your inputs and try again.");
      return;
    }

    setStatus("sending");
    try {
      const result = await sendContactEmail({ data: parsed.data });
      if (result.ok) {
        setStatus("sent");
        setFeedback("Message sent! Thank you for reaching out — I'll reply to your email soon.");
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      } else {
        setStatus("error");
        setFeedback(result.error);
      }
    } catch (err) {
      setStatus("error");
      setFeedback(
        err instanceof Error
          ? err.message
          : "Something went wrong sending your message. Please email pirijanthyp@gmail.com directly.",
      );
    }
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-background px-4 py-20 text-foreground sm:px-6 sm:py-28"
    >
      <p
        aria-hidden
        className="pointer-events-none absolute -bottom-8 left-0 select-none font-display italic text-[20vw] leading-none text-foreground/10"
      >
        Hello
      </p>
      <div className="relative mx-auto max-w-6xl">
        <Label n="(05)" t="Contact" />
        <h2 className="font-display text-5xl leading-[0.95] text-foreground sm:text-6xl md:text-8xl">
          Let's build
          <br />
          <span className="italic opacity-80">something.</span>
        </h2>

        <div className="mt-10 grid gap-8 sm:mt-14 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-sm border border-foreground/25 bg-card p-5 text-foreground sm:p-8"
            noValidate
          >
            <p className="font-mono text-xs font-bold uppercase tracking-[0.26em] opacity-75">
              Send a direct message
            </p>

            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block font-mono text-xs font-bold uppercase tracking-widest opacity-80"
                >
                  Name *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full border border-foreground/25 bg-background px-4 py-3 text-sm text-foreground placeholder:text-foreground/45 focus:border-foreground focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block font-mono text-xs font-bold uppercase tracking-widest opacity-80"
                >
                  Email *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full border border-foreground/25 bg-background px-4 py-3 text-sm text-foreground placeholder:text-foreground/45 focus:border-foreground focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-2 block font-mono text-xs font-bold uppercase tracking-widest opacity-80"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Project inquiry / Internship / Hello"
                className="w-full border border-foreground/25 bg-background px-4 py-3 text-sm text-foreground placeholder:text-foreground/45 focus:border-foreground focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block font-mono text-xs font-bold uppercase tracking-widest opacity-80"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your project or opportunity..."
                className="w-full resize-y border border-foreground/25 bg-background px-4 py-3 text-sm text-foreground placeholder:text-foreground/45 focus:border-foreground focus:outline-none"
              />
            </div>

            {feedback && (
              <div
                role="status"
                className={`flex items-start gap-3 border px-4 py-3 text-sm ${
                  status === "sent"
                    ? "border-foreground bg-background text-foreground"
                    : "border-destructive bg-destructive/10 text-destructive"
                }`}
              >
                {status === "sent" ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                )}
                <span>{feedback}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-foreground px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-widest text-background transition-colors hover:bg-primary disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {status === "sending" ? "Sending..." : "Send Message"}
              <Send className="h-4 w-4" />
            </button>
          </form>

          <div className="grid gap-px self-start overflow-hidden rounded-sm border border-foreground/25 bg-foreground/20">
            {links.map(({ i: I, l, v, h }) => (
              <a
                key={l}
                href={h}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 bg-card p-5 text-foreground transition-colors hover:bg-muted sm:gap-5 sm:p-7"
              >
                <I className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" />
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-xs font-bold uppercase tracking-widest opacity-75">
                    {l}
                  </p>
                  <p className="break-all text-base font-semibold text-primary sm:text-lg">{v}</p>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform group-hover:rotate-45 sm:h-6 sm:w-6" />
              </a>
            ))}
          </div>
        </div>

        <p className="mt-14 font-mono text-xs uppercase tracking-widest text-foreground/75">
          © 2026 Priyanthy Sithamparanathan
        </p>
      </div>
    </section>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const items = ["about", "experience", "work", "skills", "contact"];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-foreground/20 bg-background/90 text-foreground backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-end px-4 py-3.5 sm:px-6 sm:py-4">
        <div className="hidden gap-6 font-mono text-xs font-bold uppercase tracking-widest sm:flex">
          {items.map((s) => (
            <a key={s} href={`#${s}`} className="transition-colors hover:text-primary">
              {s}
            </a>
          ))}
        </div>

        <button
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-sm border border-foreground/25 bg-card px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-foreground sm:hidden"
        >
          {open ? (
            <>
              Close <X className="h-3.5 w-3.5" />
            </>
          ) : (
            <>
              Menu <Menu className="h-3.5 w-3.5" />
            </>
          )}
        </button>
      </nav>

      {open && (
        <div className="border-t border-foreground/20 bg-background px-4 py-4 sm:hidden">
          <div className="flex flex-col gap-2 font-mono text-xs font-bold uppercase tracking-widest">
            {items.map((s) => (
              <a
                key={s}
                href={`#${s}`}
                onClick={() => setOpen(false)}
                className="rounded-sm border border-foreground/25 bg-card px-4 py-3 text-foreground"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

function Index() {
  useReveal();
  return (
    <main className="grain overflow-x-hidden">
      <Cursor />
      <Nav />
      <Cover />
      <Marquee />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Contact />
    </main>
  );
}

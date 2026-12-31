"use client";

import { motion, type Variants } from "framer-motion";
import {
  ArrowUpRight,
  BrainCircuit,
  Briefcase,
  Code,
  Download,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Sparkles,
  Users,
} from "lucide-react";
import { projects } from "@/data/projects";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const card =
  "group relative overflow-hidden rounded-3xl border border-border/60 bg-background/70 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5";

const SOFTWARE_SKILLS = ["Next.js", "React", "Flutter", "Node.js", "TypeScript"];
const AIML_SKILLS = ["Python", "TensorFlow", "Scikit-learn", "NLP", "Flask / FastAPI"];

const LINKS = [
  { label: "GitHub", href: "https://github.com/naufalbaihaqiz", icon: Code, external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/naufalbaihaqiz", icon: Briefcase, external: true },
  { label: "Email", href: "mailto:noufalbaihaqi.2005@gmail.com?subject=Halo Naufal, Mari Berkolaborasi!", icon: Mail, external: false },
  { label: "CV", href: "/CV 2025.pdf", icon: Download, external: false, download: true },
];

export default function AboutBento() {
  const stats = [
    { value: projects.length, label: "Projects" },
    { value: 3, label: "Organizations" },
  ];

  return (
    <section id="about" className="relative z-20 scroll-mt-20 bg-accent/5 py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight">About Me</h2>
          <p className="mt-4 text-foreground/70">Sedikit tentang siapa saya dan apa yang saya kerjakan.</p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mx-auto grid max-w-6xl auto-rows-[minmax(150px,auto)] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {/* Bio — large tile */}
          <motion.div variants={item} className={`${card} sm:col-span-2 lg:row-span-2 flex flex-col justify-between`}>
            <div aria-hidden className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br from-primary/25 to-secondary/25 blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-60" />
            <div className="relative">
              <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                <Sparkles className="h-3.5 w-3.5" /> Hello there
              </span>
              <h3 className="mb-4 text-2xl font-bold leading-snug sm:text-3xl">
                Building at the intersection of{" "}
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">software &amp; AI</span>.
              </h3>
              <p className="leading-relaxed text-foreground/75">
                I&apos;m an Information Systems student at Andalas University focused on software
                development and AI/ML engineering. I enjoy turning complex problems into scalable web
                &amp; mobile applications and intelligent machine learning models. Beyond code,
                I&apos;m active in organizations and committees, which sharpened my communication and
                teamwork. I&apos;m looking for a meaningful role to start my career and make a
                positive impact.
              </p>
            </div>
          </motion.div>

          {/* Education */}
          <motion.div variants={item} className={`${card} sm:col-span-2 flex items-center gap-5`}>
            <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
              <GraduationCap className="h-7 w-7" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-foreground/50">Education</p>
              <h3 className="mt-1 text-lg font-bold">Universitas Andalas</h3>
              <p className="text-sm text-foreground/70">S1 Sistem Informasi</p>
            </div>
          </motion.div>

          {/* Focus: Software */}
          <motion.div variants={item} className={card}>
            <Layers className="mb-3 h-6 w-6 text-primary" />
            <h3 className="mb-3 font-bold">Software Development</h3>
            <div className="flex flex-wrap gap-1.5">
              {SOFTWARE_SKILLS.map((s) => (
                <span key={s} className="rounded-md border border-border/60 bg-background px-2 py-0.5 text-xs text-foreground/75">
                  {s}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Focus: AI & ML */}
          <motion.div variants={item} className={card}>
            <BrainCircuit className="mb-3 h-6 w-6 text-secondary" />
            <h3 className="mb-3 font-bold">AI &amp; ML Engineering</h3>
            <div className="flex flex-wrap gap-1.5">
              {AIML_SKILLS.map((s) => (
                <span key={s} className="rounded-md border border-border/60 bg-background px-2 py-0.5 text-xs text-foreground/75">
                  {s}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div variants={item} className={`${card} flex items-center justify-around gap-4`}>
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="bg-gradient-to-b from-foreground to-foreground/60 bg-clip-text text-4xl font-black text-transparent">
                  {s.value}
                </p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-foreground/55">{s.label}</p>
              </div>
            ))}
          </motion.div>

          {/* Current role */}
          <motion.div variants={item} className={`${card} flex flex-col justify-between`}>
            <div className="flex items-center justify-between">
              <Users className="h-6 w-6 text-primary" />
              <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                <MapPin className="h-3.5 w-3.5" /> Padang, ID
              </span>
            </div>
            <div className="mt-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-foreground/50">Currently</p>
              <h3 className="mt-1 font-bold leading-snug">Staff R&amp;D</h3>
              <p className="text-sm text-foreground/70">Lab RDBI, Universitas Andalas</p>
            </div>
          </motion.div>

          {/* Connect */}
          <motion.div variants={item} className={`${card} sm:col-span-2 flex flex-col justify-between gap-4`}>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-foreground/50">Let&apos;s connect</p>
              <h3 className="mt-1 text-lg font-bold">Find me around the web</h3>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {LINKS.map(({ label, href, icon: Icon, external, download }) => (
                <a
                  key={label}
                  href={href}
                  {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                  {...(download ? { download: true } : {})}
                  className="group/link flex items-center justify-between gap-2 rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm font-medium transition-colors hover:border-primary/50 hover:bg-primary/5 hover:text-primary"
                >
                  <span className="flex items-center gap-2">
                    <Icon className="h-4 w-4" /> {label}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-50 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:opacity-100" />
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

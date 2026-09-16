"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import { useEffect, useState } from "react";

const TITLES = ["Web Developer", "Data Engineer", "Information System Student"];

export default function Home() {
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % TITLES.length);
    }, 3000);
    return () => clearInterval(intervalId);
  }, []);

  const featuredProjects = projects.slice(0, 4); 
  
  // Mengubah techStack menjadi array of objects berisi nama dan link logo (SVG)
  const techStack = [
    { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" },
    { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
    { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
    { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
    { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
    { name: "SQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
    { name: "Pandas", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg" },
    { name: "Javascript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
    { name: "Tensorflow", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg" },
    { name: "Scikit-learn", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/scikitlearn/scikitlearn-original.svg" },
    { name: "FastApi", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg" },
    { name: "Google Colab", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/googlecolab/googlecolab-original.svg" },
  ];

  return (
    <>
      <Navbar />
      <main className="flex-1">
        
        {/* HERO SECTION - MARQUEE BACKGROUND & SIDE-BY-SIDE LAYOUT */}
        <section className="relative w-full min-h-[100svh] flex items-center overflow-hidden bg-background pt-20 lg:pt-0">
          
          {/* 1. Animated Marquee Background Text (Z-index 0) */}
          <div className="absolute inset-0 flex items-center pointer-events-none select-none z-0 overflow-hidden">
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{ 
                repeat: Infinity, 
                ease: "linear", 
                duration: 33
              }}
              className="flex whitespace-nowrap"
            >
              <h1 
                className="text-[28vw] sm:text-[18vw] lg:text-[20vw] font-black leading-none tracking-tighter text-transparent px-4"
                style={{ WebkitTextStroke: "2px var(--foreground)", opacity: 0.55 }}
              >
                NAUFAL  NAUFAL  NAUFAL  NAUFAL 
              </h1>
            </motion.div>
          </div>

          {/* 2. Main Content Container (Z-index 10) */}
          <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 h-full">
            <div className="grid h-full items-center gap-8 lg:grid-cols-2">
              
              {/* Left Column: Text Content */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="flex flex-col justify-center space-y-6 pt-10 pb-4 lg:py-0 z-20"
              >
                <div className="space-y-4">
                  <h2 className="text-5xl font-extrabold tracking-tight sm:text-6xl md:text-6xl xl:text-7xl text-foreground drop-shadow-sm">
                    Hi, I'm <br className="hidden lg:block"/>
                    <span className="text-primary">Naufal Baihaqi</span>
                  </h2>
                  
                  <div className="h-10 sm:h-12 xl:h-14">
                    <AnimatePresence mode="wait">
                      <motion.h3
                        key={titleIndex}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.4 }}
                        className="text-2xl sm:text-3xl xl:text-4xl font-bold text-secondary"
                      >
                        {TITLES[titleIndex]}
                      </motion.h3>
                    </AnimatePresence>
                  </div>

                  <p className="max-w-lg text-lg text-foreground/80 leading-relaxed">
                    A passionate tech enthusiast bridging the gap between elegant web interfaces and powerful data pipelines.
                  </p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Link
                    href="/projects"
                    className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-primary px-8 font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:scale-105 hover:-translate-y-1"
                  >
                    View Projects <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href="/CV 2025.pdf"
                    download
                    className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full border-2 border-border bg-background/50 backdrop-blur-sm px-8 font-semibold text-foreground transition-all hover:bg-accent hover:text-accent-foreground hover:scale-105 hover:-translate-y-1"
                  >
                    Download CV <Download className="h-4 w-4" />
                  </a>
                </div>
              </motion.div>

              {/* Right Column: Transparent Person Image */}
              <motion.div
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
                className="relative w-full flex justify-center lg:justify-end items-end pointer-events-none z-10
                           h-[55vh] min-h-[320px] max-h-[520px]
                           sm:h-[65vh] sm:max-h-[640px]
                           lg:h-[80vh] lg:max-h-[820px]
                           -translate-y-4 lg:-translate-y-10"
              >
                <div className="relative h-full aspect-[3/4] max-w-full">
                  <Image
                    src="/images/profil/fotoku-transparan.webp"
                    alt="Noufal, Web Developer dan Data Engineer"
                    fill
                    sizes="(max-width: 1024px) 70vw, 40vw"
                    className="object-contain object-bottom"
                    priority
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ABOUT ME SECTION */}
        <section className="py-20 bg-accent/5 relative z-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true, margin: "-100px" }}
              className="mx-auto max-w-3xl text-center space-y-6"
            >
              <h2 className="text-3xl font-bold tracking-tight">About Me</h2>
              <p className="text-lg text-foreground/70 leading-relaxed text-left sm:text-justify">
                I am a student from Andalas University, majoring Infomation System. I am a person who is very interested in Technology and information especially about App Devoloper and Data. I have good communication skills. always want to expand experiences and knowledge. I was also active in organizations and various committee activities during college. I am looking for a meaningful role to begin career and to make a positive impact on the company.
              </p>
            </motion.div>
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section className="py-20 bg-background relative z-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="mb-16 text-center"
            >
              <h2 className="text-3xl font-bold tracking-tight">Experience</h2>
              <p className="mt-4 text-foreground/70">
                Perjalanan dan pengalaman saya di bidang teknologi dan organisasi.
              </p>
            </motion.div>

            <div className="relative mx-auto max-w-4xl">
              <div className="absolute left-[15px] top-0 h-full w-px bg-border md:left-1/2 md:-ml-px"></div>

              <div className="space-y-12">
                {[
                  {
                    title: "Staff Research and Development",
                    organization: "Laboratorium Rekayasa Data & Business Intelligence (RDBI)",
                    period: "2024 - Sekarang",
                    desc: "Designed and guided lab practice sessions for students, spearheaded applied project initiatives, and developed comprehensive capability-building programs for laboratory members.",
                    icon: "💻"
                  },
                  {
                    title: "Staff Business Development",
                    organization: "HIPMI PT Unand",
                    period: "2025 - 2026",
                    desc: "Creative and people-oriented PR staff skilled in crafting compelling narratives and building strong media relations.",
                    icon: "🤝"
                  },
                  {
                    title: "Awardee Bright Scholarship",
                    organization: "YBM BRILiaN",
                    period: "2024 - 2025",
                    desc: "Actively engaged in community service and social initiatives. Committed to empowering communities through communication, collaboration, and sustainable impact",
                    icon: "🎓"
                  }
                ].map((exp, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50, y: 20 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 * idx }}
                    viewport={{ once: true, margin: "-100px" }}
                    className={`relative flex items-center ${
                      idx % 2 === 0 ? "md:flex-row-reverse" : ""
                    }`}
                  >
                    <div className="absolute left-0 flex h-8 w-8 items-center justify-center rounded-full border-4 border-background bg-primary text-xs shadow-md md:left-1/2 md:-ml-4">
                      <span className="text-[12px]">{exp.icon}</span>
                    </div>

                    <div className="ml-12 md:ml-0 md:w-1/2 md:px-8">
                      <div
                        className={`rounded-xl border border-border/50 bg-background/50 p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md hover:border-primary/30 ${
                          idx % 2 === 0 ? "md:text-right" : "md:text-left"
                        }`}
                      >
                        <span className="mb-2 block text-xs font-semibold text-primary">
                          {exp.period}
                        </span>
                        <h3 className="mb-1 text-xl font-bold">{exp.title}</h3>
                        <h4 className="mb-4 text-sm font-medium text-foreground/70">
                          {exp.organization}
                        </h4>
                        <p className="text-sm text-foreground/80 leading-relaxed">
                          {exp.desc}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* TECH STACK MARQUEE */}
        <section className="py-12 overflow-hidden border-y border-border/40 bg-background relative z-20">
          <div className="relative flex w-full flex-col items-center justify-center gap-4 overflow-hidden">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-foreground/50 mb-4">Tech Stack</h3>
            <div className="flex w-full overflow-hidden mask-image-linear">
              <motion.div
                className="flex whitespace-nowrap"
                animate={{ x: ["0%", "-50%"] }}
                transition={{
                  repeat: Infinity,
                  ease: "linear",
                  duration: 20,
                }}
              >
                {/* Looping array techStack */}
                {[...techStack, ...techStack].map((tech, i) => (
                  <div
                    key={i}
                    className="mx-3 flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full border border-border/50 bg-background shadow-sm hover:scale-105 transition-transform"
                    title={tech.name}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={tech.icon}
                      alt={tech.name}
                      className="h-8 w-8 flex-shrink-0 object-contain"
                    />
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* FEATURED PROJECTS */}
        <section className="py-20 relative overflow-hidden bg-background/50 z-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12 flex flex-col items-center justify-between gap-4 sm:flex-row">
              <div className="space-y-2 text-center sm:text-left">
                <h2 className="text-3xl font-bold tracking-tight">Featured Projects</h2>
                <p className="text-foreground/70">Beberapa karya terbaik yang pernah saya buat.</p>
              </div>
              <Link
                href="/projects"
                className="group flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80"
              >
                See all projects <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 items-start">
              {featuredProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="py-20 bg-primary text-primary-foreground relative z-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="mx-auto max-w-2xl rounded-3xl bg-background/5 p-8 text-center backdrop-blur sm:p-12"
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-white">Mari Berkolaborasi!</h2>
              <p className="mb-8 text-white/80">
                Apakah Anda memiliki proyek menarik atau peluang kerja sama? Jangan ragu untuk menghubungi saya.
              </p>
              <a
                href="mailto:noufalbaihaqi.2005@gmail.com?subject=Halo Naufal, Mari Berkolaborasi!"
                className="inline-flex h-12 items-center justify-center rounded-md bg-white px-8 font-medium text-primary transition-colors hover:bg-white/90"
              >
                Kirim Pesan
              </a>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
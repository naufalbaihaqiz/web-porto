"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, Download } from "lucide-react";

const TITLES = ["Software Developer", "AI/ML Engineer", "Information Systems Student"];
const MARQUEE_TEXT = "NAUFAL • NAUFAL • NAUFAL • ";

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % TITLES.length);
    }, 3000);
    return () => clearInterval(intervalId);
  }, []);

  // Parallax: progress goes 0 -> 1 while the hero scrolls out of view
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const parallax = prefersReducedMotion ? 0 : 1;
  const marqueeY = useTransform(scrollYProgress, [0, 1], ["0%", `${-40 * parallax}%`]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", `${18 * parallax}%`]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", `${30 * parallax}%`]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, prefersReducedMotion ? 1 : 0]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[100svh] flex items-center overflow-hidden bg-background pt-20 lg:pt-0"
    >
      {/* Subtle dotted grid backdrop */}
      <div
        aria-hidden
        className="hero-grid absolute inset-0 z-0 pointer-events-none"
      />

      {/* 1. Animated Marquee Background Text (parallax wrapper + seamless loop) */}
      <motion.div
        aria-hidden
        style={{ y: marqueeY }}
        className="absolute inset-0 flex items-center pointer-events-none select-none z-0 overflow-hidden"
      >
        <motion.div
          animate={prefersReducedMotion ? undefined : { x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 40 }}
          className="flex whitespace-nowrap"
        >
          {[0, 1].map((i) => (
            <span
              key={i}
              className="text-[28vw] sm:text-[18vw] lg:text-[20vw] font-black leading-none tracking-tighter text-transparent pr-[0.25em]"
              style={{ WebkitTextStroke: "2px var(--foreground)", opacity: 0.3 }}
            >
              {MARQUEE_TEXT}
            </span>
          ))}
        </motion.div>
      </motion.div>

      {/* 2. Main Content Container */}
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="grid h-full items-center gap-8 lg:grid-cols-2">
          {/* Left Column: Text Content */}
          <motion.div
            style={{ y: textY, opacity: contentOpacity }}
            className="z-20"
          >
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col justify-center space-y-6 pt-10 pb-4 lg:py-0"
            >
              {/* Availability badge */}
              <motion.a
                href="mailto:noufalbaihaqi.2005@gmail.com?subject=Halo Naufal, Mari Berkolaborasi!"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="group inline-flex w-fit items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-sm font-medium text-emerald-700 dark:text-emerald-300 backdrop-blur-sm transition-colors hover:bg-emerald-500/20"
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </span>
                Open to Internship &amp; Collaboration
              </motion.a>

              <div className="space-y-4">
                <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl md:text-6xl xl:text-7xl text-foreground drop-shadow-sm">
                  Hi, I&apos;m <br className="hidden lg:block" />
                  <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                    Naufal Baihaqi
                  </span>
                </h1>

                <div className="h-10 sm:h-12 xl:h-14">
                  <AnimatePresence mode="wait">
                    <motion.h2
                      key={titleIndex}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.4 }}
                      className="text-2xl sm:text-3xl xl:text-4xl font-bold text-secondary"
                    >
                      {TITLES[titleIndex]}
                    </motion.h2>
                  </AnimatePresence>
                </div>

                <p className="max-w-lg text-lg text-foreground/80 leading-relaxed">
                  Building end-to-end web &amp; mobile applications powered by intelligent AI and machine learning systems.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  href="/projects"
                  className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-primary px-8 font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:scale-105 hover:-translate-y-1"
                >
                  View Projects <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="/CV 2025.pdf"
                  download
                  className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full border-2 border-border bg-background/50 backdrop-blur-sm px-8 font-semibold text-foreground transition-all hover:border-primary/40 hover:bg-primary/10 hover:scale-105 hover:-translate-y-1"
                >
                  Download CV <Download className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Transparent Person Image with ambient glow */}
          <motion.div
            style={{ y: imageY }}
            className="relative w-full flex justify-center lg:justify-end items-end pointer-events-none z-10
                       h-[55vh] min-h-[320px] max-h-[520px]
                       sm:h-[65vh] sm:max-h-[640px]
                       lg:h-[80vh] lg:max-h-[820px]
                       -translate-y-4 lg:-translate-y-10"
          >
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
              className="relative h-full aspect-[3/4] max-w-full"
            >
              {/* Ambient radial glow behind the photo */}
              <div aria-hidden className="absolute inset-0 -z-10 flex items-center justify-center">
                <motion.div
                  animate={prefersReducedMotion ? undefined : { scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-[18%] h-[70%] w-[90%] rounded-full bg-gradient-to-tr from-primary/40 via-secondary/30 to-accent/40 blur-3xl"
                />
                <div className="absolute bottom-0 h-[45%] w-[75%] rounded-t-full bg-gradient-to-t from-primary/25 to-transparent blur-2xl" />
              </div>

              <Image
                src="/images/profil/fotoku-transparan.webp"
                alt="Naufal Baihaqi, Software Developer dan AI/ML Engineer"
                fill
                sizes="(max-width: 1024px) 70vw, 40vw"
                className="object-contain object-bottom drop-shadow-[0_20px_40px_rgba(37,99,235,0.25)]"
                preload
              />

              {/* Fade the photo base into the page background */}
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-background to-transparent" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

"use client"; // Tambahkan ini karena kita akan menggunakan framer-motion di halaman ini

import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { use } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Code } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { projects } from "@/data/projects";

// In App Router, params is a Promise in page components starting Next.js 15
interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export default function ProjectDetailPage({ params }: ProjectPageProps) {
  // Menggunakan React.use() untuk melakukan unwrap pada params promise (standar Next.js terbaru)
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  // Jika gallery kosong, gunakan thumbnail sebagai default array
  const imagesToDisplay = project.gallery && project.gallery.length > 0 
    ? project.gallery 
    : [project.thumbnail];

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-background">
        <article className="container mx-auto px-4 py-20 sm:px-6 lg:px-8 max-w-5xl">
          
          <Link
            href="/projects"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-foreground/70 hover:text-primary transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Projects
          </Link>

          <header className="mb-12">
            <div className="mb-4 flex flex-wrap items-center gap-4">
              <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                {project.category}
              </span>
              <span className="text-sm text-foreground/50">{project.date}</span>
            </div>
            <h1 className="mb-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-foreground">
              {project.title}
            </h1>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-secondary/10 px-3 py-1.5 text-sm font-medium text-secondary-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </header>

          {/* PROJECT GALLERY SECTION */}
          <div className="mb-16">
            {/* Tampilkan gambar pertama sebagai Hero/Gambar Utama (Lebar penuh) */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6 aspect-video w-full overflow-hidden rounded-2xl bg-muted border border-border/50 relative group"
            >
              <Image
                src={imagesToDisplay[0]}
                alt={`${project.title} - Main Image`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1200px"
                className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                priority // Agar gambar pertama dimuat duluan
              />
            </motion.div>

            {/* Tampilkan sisa gambar (jika ada) dalam bentuk Grid Gallery */}
            {imagesToDisplay.length > 1 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                {imagesToDisplay.slice(1).map((imgSrc, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="relative aspect-video w-full overflow-hidden rounded-xl bg-muted border border-border/40 group cursor-pointer"
                  >
                    <Image
                      src={imgSrc}
                      alt={`${project.title} - Screenshot ${idx + 2}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            
            {/* Kiri: Deskripsi Utama (2 Kolom di Desktop) */}
            <div className="md:col-span-2 prose prose-lg dark:prose-invert max-w-none space-y-10">
              <div>
                <h2 className="text-2xl font-bold mb-4 text-foreground border-b border-border/50 pb-2 inline-block">Latar Belakang</h2>
                <p className="text-foreground/80 leading-relaxed text-justify">
                  {project.background}
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4 text-foreground border-b border-border/50 pb-2 inline-block">Tantangan</h2>
                <p className="text-foreground/80 leading-relaxed text-justify">
                  {project.challenges}
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4 text-foreground border-b border-border/50 pb-2 inline-block">Solusi & Arsitektur</h2>
                <p className="text-foreground/80 leading-relaxed text-justify">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Kanan: Sidebar & Links (1 Kolom di Desktop) */}
            <div className="space-y-6">
              <div className="rounded-2xl border border-border/50 bg-accent/5 p-6 shadow-sm">
                <h3 className="font-semibold text-lg mb-4">Project Links</h3>
                <div className="flex flex-col gap-3">
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-foreground px-4 py-3 font-medium text-background transition-transform hover:scale-[1.02]"
                    >
                      <Code className="h-5 w-5" /> View Source Code
                    </a>
                  )}
                  {project.links.demo && (
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-border bg-background px-4 py-3 font-medium text-foreground transition-all hover:bg-accent hover:border-accent-foreground/20 hover:scale-[1.02]"
                    >
                      <ExternalLink className="h-5 w-5" /> Visit Live Demo
                    </a>
                  )}
                  {!project.links.github && !project.links.demo && (
                    <p className="text-sm text-foreground/50 italic">Tautan proyek tidak tersedia untuk publik.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
          
        </article>
      </main>
      <Footer />
    </>
  );
}
"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, Code } from "lucide-react";
import { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  // Cek apakah gambar berasal dari API placeholder atau file lokal
  const isPlaceholder = project.thumbnail.startsWith('/api/placeholder');

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      viewport={{ once: true, margin: "-50px" }}
      // Perubahan Utama: Hapus 'justify-between', gunakan flex-col murni, set height 100% (h-full)
      className="group relative flex flex-col h-full overflow-hidden rounded-2xl border border-border/40 bg-background/60 backdrop-blur-sm shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:border-primary/50"
    >
      {/* Image Container with Zoom & Overlay Effect */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-muted flex-shrink-0">
        {/* Overlay gradient yang muncul saat di-hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 z-10 pointer-events-none" />
        
        {isPlaceholder ? (
           // eslint-disable-next-line @next/next/no-img-element
           <img
             src={project.thumbnail}
             alt={project.title}
             className="h-full w-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
           />
        ) : (
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
          />
        )}
        
        {/* Badge Kategori dipindah ke dalam gambar agar lebih hemat tempat */}
        <div className="absolute top-3 left-3 z-20">
          <span className="rounded-full bg-background/90 px-3 py-1.5 text-xs font-semibold text-primary backdrop-blur-md shadow-sm border border-primary/20">
            {project.category}
          </span>
        </div>
      </div>

      {/* Content Container - Flex grow agar mengisi ruang kosong ke bawah */}
      <div className="flex flex-col flex-grow p-5 sm:p-6 z-20">
        
        {/* Section Atas (Tanggal & Judul) */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">{project.date}</span>
          </div>

          <Link href={`/projects/${project.slug}`} className="group/title focus:outline-none">
            {/* Paksa tinggi judul agar selalu sama (kira-kira 2 baris) */}
            <h3 className="mb-3 text-lg sm:text-xl font-bold tracking-tight transition-colors group-hover/title:text-primary line-clamp-2 h-14">
              {project.title}
            </h3>
          </Link>
        </div>
        
        {/* Deskripsi - Flex-grow memastikan ia mendorong elemen bawah */}
        <p className="mb-5 text-sm text-muted-foreground line-clamp-2 leading-relaxed flex-grow">
          {project.description}
        </p>

        {/* Tags - Dibatasi tinggi minimalnya agar baris tag seragam */}
        <div className="mb-6 flex flex-wrap gap-2 min-h-[32px]">
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-secondary/30 border border-secondary/20 px-2.5 py-1 text-[10px] sm:text-xs font-medium text-secondary-foreground"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 4 && (
            <span className="rounded-md bg-secondary/10 px-2.5 py-1 text-[10px] sm:text-xs font-medium text-muted-foreground">
              +{project.tags.length - 4}
            </span>
          )}
        </div>

        {/* Footer Card - mt-auto akan memaksanya selalu berada di paling bawah */}
        <div className="flex items-center justify-between border-t border-border/50 pt-4 mt-auto">
          <div className="flex gap-4">
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground hover:text-primary hover:scale-110 transition-all duration-300"
                title="View Source Code"
              >
                <Code className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>
            )}
            {project.links.demo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground hover:text-primary hover:scale-110 transition-all duration-300"
                title="View Live Demo"
              >
                <ExternalLink className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>
            )}
          </div>
          
          <Link
            href={`/projects/${project.slug}`}
            className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary transition-colors hover:text-primary/80 group/link"
          >
            Detail <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4 transition-transform duration-300 group-hover/link:translate-x-1.5" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
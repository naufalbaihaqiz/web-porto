import Link from "next/link";
import { Code, Briefcase, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/40 bg-background py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex flex-col items-center sm:items-start">
            <span className="text-xl font-bold text-primary">
              Naufal<span className="text-secondary">.</span>
            </span>
            <p className="mt-2 text-sm text-foreground/70 text-center sm:text-left">
              Software Developer &amp; AI/ML Engineer
            </p>
          </div>

          <div className="flex gap-4">
            <a
              href="https://github.com/naufalbaihaqiz"
              target="_blank"
              rel="noreferrer"
              className="text-foreground/70 transition hover:text-primary"
            >
              <span className="sr-only">GitHub</span>
              <Code className="h-5 w-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/naufalbaihaqiz"
              target="_blank"
              rel="noreferrer"
              className="text-foreground/70 transition hover:text-primary"
            >
              <span className="sr-only">LinkedIn</span>
              <Briefcase className="h-5 w-5" />
            </a>
            <a
              href="mailto:noufalbaihaqi.2005@gmail.com?subject=Halo Naufal, Mari Berkolaborasi!"
              className="text-foreground/70 transition hover:text-primary"
            >
              <span className="sr-only">Email</span>
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-border/40 pt-6 text-center">
          <p className="text-xs text-foreground/50">
            &copy; {currentYear} Naufal. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

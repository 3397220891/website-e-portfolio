"use client"

import Link from "next/link"
import { Github, Linkedin, Mail, ArrowDown } from "lucide-react"

export function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-16 py-20">
      <div className="max-w-5xl">
        <p className="text-primary font-mono text-sm mb-4 tracking-wide">
          Hello, I&apos;m
        </p>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 tracking-tight text-balance">
          Zuomeng Zhang
        </h1>
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-medium text-muted-foreground mb-6">
          Software Developer
        </h2>
        <p className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-2xl mb-8">
          Third-year Honours Computer Science Co-op student at{" "}
          <span className="text-foreground font-medium">McMaster University</span>{" "}
          building backend-driven full-stack applications. Seeking 4–16 month software 
          or data-focused work terms starting May/September 2026.
        </p>
        
        <div className="flex items-center gap-6 mb-12">
          <Link
            href="https://github.com/3397220891"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="GitHub Profile"
          >
            <Github className="w-6 h-6" />
          </Link>
          <Link
            href="https://linkedin.com/in/zhanz583"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-6 h-6" />
          </Link>
          <Link
            href="mailto:zhanz583@mcmaster.ca"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="Email"
          >
            <Mail className="w-6 h-6" />
          </Link>
        </div>

        <Link
          href="#about"
          className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
        >
          <span>Learn more about me</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </Link>
      </div>
    </section>
  )
}

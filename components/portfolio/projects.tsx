"use client"

import Image from "next/image"
import { Folder, ChevronLeft, ChevronRight } from "lucide-react"
import { useState } from "react"

const featuredProjects = [
  {
    title: "Knortex - Intelligent Knowledge Graph Platform",
    description:
      "A full-stack platform that processes unstructured documents into interactive knowledge graphs. Features modular data ingestion, entity extraction pipelines with 90%+ accuracy using regex-based parsing and confidence scoring, and Neo4j-powered graph visualization.",
    images: [
      "/images/project-knortex.jpg",
      "/images/project-knortex-2.jpg",
      "/images/project-knortex-3.jpg",
    ],
    tech: ["FastAPI", "React", "TypeScript", "Neo4j", "ECharts"],
    period: "Dec 2024 – Present",
  },
  {
    title: "EasyScribe - Real-time Transcription System",
    description:
      "Backend-supported real-time transcription workflows using Flask APIs, handling file upload, processing orchestration, and response streaming with under 2-second latency. Integrated frontend and backend across 4 modules, reducing transcription-related errors by 12%.",
    images: [
      "/images/project-easyscribe.jpg",
      "/images/project-easyscribe-2.jpg",
      "/images/project-easyscribe-3.jpg",
    ],
    tech: ["Flask", "React", "Python", "WebSockets", "REST API"],
    period: "Jun 2025 – Present",
  },
  {
    title: "Fraction for Kids - Educational App",
    description:
      "A React Native app for fraction learning, featuring a Canvas API drawing interface. Collaborating with faculty to align technical implementation with educational goals, making math learning engaging and interactive for children.",
    images: [
      "/images/project-fraction.jpg",
      "/images/project-fraction-2.jpg",
    ],
    tech: ["React Native", "Canvas API", "TypeScript", "Expo"],
    period: "Jun 2025 – Present",
  },
]

function ImageCarousel({ images, title }: { images: string[]; title: string }) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
  }

  return (
    <div className="relative aspect-video md:aspect-auto md:h-full overflow-hidden bg-secondary group/carousel">
      <Image
        src={images[currentIndex] || "/placeholder.svg"}
        alt={`${title} - Image ${currentIndex + 1}`}
        fill
        className="object-cover transition-opacity duration-300"
      />
      
      {/* Navigation Arrows */}
      <button
        onClick={goToPrevious}
        className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-background/80 rounded-full flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 transition-opacity hover:bg-background"
        aria-label="Previous image"
      >
        <ChevronLeft className="w-5 h-5 text-foreground" />
      </button>
      <button
        onClick={goToNext}
        className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-background/80 rounded-full flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 transition-opacity hover:bg-background"
        aria-label="Next image"
      >
        <ChevronRight className="w-5 h-5 text-foreground" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-colors ${
              index === currentIndex ? "bg-primary" : "bg-foreground/40"
            }`}
            aria-label={`Go to image ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

const otherProjects = [
  {
    title: "Internal Registration System",
    description:
      "Python/Flask backend system for event registration and attendee management with request validation, data persistence, and admin workflows.",
    tech: ["Python", "Flask", "PostgreSQL"],
    github: "#",
  },
  {
    title: "API Documentation & Testing Suite",
    description:
      "Comprehensive RESTful API documentation and testing infrastructure supporting React frontends across 5+ modules.",
    tech: ["Node.js", "Postman", "OpenAPI"],
    github: "#",
  },
  {
    title: "Workshop Management Platform",
    description:
      "Technical workshop planning and execution system with backend automation, scaling participation by 32%.",
    tech: ["Python", "React", "Docker"],
    github: "#",
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-24 px-6 md:px-12 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            <span className="text-primary font-mono mr-2">03.</span>
            Things I&apos;ve Built
          </h2>
          <div className="flex-1 h-px bg-border max-w-xs" />
        </div>

        {/* Featured Projects - Image left, content right, stacked vertically */}
        <div className="space-y-16 mb-24">
          {featuredProjects.map((project) => (
            <div
              key={project.title}
              className="flex flex-col md:flex-row gap-8 items-stretch bg-card rounded-lg overflow-hidden"
            >
              {/* Project Image Carousel - Left Side */}
              <div className="md:w-1/2 relative">
                <ImageCarousel images={project.images} title={project.title} />
              </div>

              {/* Project Content - Right Side */}
              <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-center">
                <p className="text-primary font-mono text-sm mb-2">
                  Featured Project
                </p>
                <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-xs font-mono mb-4">
                  {project.period}
                </p>
                <p className="text-muted-foreground leading-relaxed text-base mb-6">
                  {project.description}
                </p>
                <ul className="flex flex-wrap gap-2 text-xs font-mono text-muted-foreground">
                  {project.tech.map((tech) => (
                    <li key={tech} className="px-2 py-1 bg-secondary rounded">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Other Projects */}
        <div>
          <h3 className="text-xl font-bold text-foreground text-center mb-8">
            Other Noteworthy Projects
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {otherProjects.map((project) => (
              <div
                key={project.title}
                className="bg-card p-6 rounded hover:-translate-y-2 transition-transform duration-300 group"
              >
                <div className="mb-6">
                  <Folder className="w-10 h-10 text-primary" />
                </div>
                <h4 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h4>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                <ul className="flex flex-wrap gap-2 text-xs font-mono text-muted-foreground">
                  {project.tech.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

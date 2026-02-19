"use client"

import { useState } from "react"
import Link from "next/link"
import { ExternalLink } from "lucide-react"

const experiences = [
  {
    company: "McMaster Start Coding",
    role: "Vice President & Developer",
    period: "Sep 2024 – Present",
    location: "Hamilton, Canada",
    url: "#",
    highlights: [
      "Participated in executive planning meetings and contributed to coordination of student technical events",
      "Assisted in organizing 2025 Mcmaster Wordathon, supporting scheduling, communication, and on-site logistics",
      "Developed feature modules in Elm for the Design Journey Dashboard (TEASync), defining typed Model structures, implementing update logic, and working within LocalMsg/GlobalMsg flows in the DJDSteps layer to manage state transitions",
      "Configured the local TEASync/IHP environment by modifying Nix setup and resolving build and compilation issues",
    ],
  },
  {
    company: "Chongqing Airport Group Co., Ltd.",
    role: "Software Developer Intern",
    period: "May 2024 – Jul 2024",
    location: "Chongqing",
    url: "#",
    highlights: [
      "Developed and maintained RESTful APIs for Python/Node.js backend services, defining request/response schemas and data contracts to support React frontends across 5+ modules",
      "Implemented backend control flow including error handling, logging, and query-level optimizations, improving system robustness and reducing crash rate by 10% while lowering API latency by 8–12%",
      "Conducted integration testing and backend debugging by simulating real user workflows, identifying and resolving 25+ defects prior to deployment",
      "Joined the internal systems team as a contract developer through technology service provider Xiaonuo Technology",
    ],
  },
]

export function Experience() {
  const [activeTab, setActiveTab] = useState(0)

  return (
    <section id="experience" className="py-24 px-6 md:px-12 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            <span className="text-primary font-mono mr-2">02.</span>
            Where I&apos;ve Worked
          </h2>
          <div className="flex-1 h-px bg-border max-w-xs" />
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Tab list */}
          <div className="flex md:flex-col overflow-x-auto md:overflow-visible border-b md:border-b-0 md:border-l border-border">
            {experiences.map((exp, index) => (
              <button
                key={exp.company}
                type="button"
                onClick={() => setActiveTab(index)}
                className={`px-4 py-3 text-sm font-mono whitespace-nowrap text-left transition-all duration-200 border-b-2 md:border-b-0 md:border-l-2 -mb-px md:mb-0 md:-ml-px ${
                  activeTab === index
                    ? "text-primary border-primary bg-primary/5"
                    : "text-muted-foreground border-transparent hover:text-foreground hover:bg-secondary/50"
                }`}
              >
                {exp.company.split(" ").slice(0, 2).join(" ")}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="flex-1 min-h-[400px]">
            {experiences.map((exp, index) => (
              <div
                key={exp.company}
                className={`${activeTab === index ? "block" : "hidden"}`}
              >
                <h3 className="text-xl md:text-2xl font-medium text-foreground mb-1">
                  {exp.role}{" "}
                  <Link
                    href={exp.url}
                    className="text-primary hover:underline inline-flex items-center gap-1"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    @ {exp.company}
                    <ExternalLink className="w-4 h-4" />
                  </Link>
                </h3>
                <p className="text-muted-foreground font-mono text-sm mb-1">
                  {exp.period}
                </p>
                <p className="text-muted-foreground text-sm mb-6">
                  {exp.location}
                </p>
                <ul className="space-y-4">
                  {exp.highlights.map((highlight, i) => (
                    <li key={i} className="flex gap-3 text-muted-foreground text-base md:text-lg">
                      <span className="text-primary mt-1.5 flex-shrink-0">▹</span>
                      <span className="leading-relaxed">{highlight}</span>
                    </li>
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

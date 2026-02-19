import Image from "next/image"

export function About() {
  return (
    <section id="about" className="py-24 px-6 md:px-12 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            <span className="text-primary font-mono mr-2">01.</span>
            About Me
          </h2>
          <div className="flex-1 h-px bg-border max-w-xs" />
        </div>

        <div className="grid md:grid-cols-3 gap-12 items-start">
          <div className="md:col-span-2 space-y-5">
            <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
              I&apos;m a third-year Honours Computer Science Co-op student at{" "}
              <span className="text-foreground">McMaster University</span>, with a minor in 
              Statistics and Economics. I&apos;m passionate about building scalable, user-centric 
              systems and have hands-on experience in backend-driven full-stack development.
            </p>
            <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
              My journey in software development has led me to work on production-ready knowledge 
              graph systems, real-time transcription applications, and internal tools that reduced 
              manual coordination by hours. I&apos;ve designed entity extraction pipelines achieving{" "}
              <span className="text-primary">90%+ accuracy</span> and optimized backend workflows 
              with measurable latency improvements.
            </p>
            <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
              As a <span className="text-foreground">Vice President &amp; Developer</span> at McMaster Start Coding, I
              work with a student team to plan technical events, coordinate logistics, and support beginner-friendly
              programming workshops through clear communication and structured facilitation.
            </p>
            <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
              I&apos;m a recipient of <span className="text-foreground">Mitacs research awards</span> and 
              academic scholarships, reflecting my commitment to academic excellence and research.
            </p>

            <div className="pt-4">
              <p className="text-foreground font-medium mb-3">Here are some technologies I&apos;ve been working with:</p>
              <ul className="grid grid-cols-2 gap-2 text-sm">
                {[
                  "Python",
                  "Java",
                  "TypeScript/JavaScript",
                  "React & React Native",
                  "FastAPI & Flask",
                  "Neo4j & PostgreSQL",
                ].map((tech) => (
                  <li key={tech} className="flex items-center gap-2 text-muted-foreground">
                    <span className="text-primary">▹</span>
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative group ml-auto md:mr-0">
            <div className="relative w-60 h-90 rounded overflow-hidden">
              <div className="absolute inset-0 bg-secondary flex items-center justify-center">
                <Image
                  src="/images/profile.jpg"
                  alt="Zuomeng Zhang"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-300" />
            </div>
            <div className="absolute -bottom-3 -right-3 w-60 h-90 border-2 border-primary rounded -z-10 group-hover:-bottom-4 group-hover:-right-4 transition-all duration-300" />
          </div>
        </div>
      </div>
    </section>
  )
}

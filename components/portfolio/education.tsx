import { GraduationCap, Award, BookOpen } from "lucide-react"

export function Education() {
  return (
    <section className="py-24 px-6 md:px-12 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            <span className="text-primary font-mono mr-2">05.</span>
            Education
          </h2>
          <div className="flex-1 h-px bg-border max-w-xs" />
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2 hidden md:block" />

          <div className="space-y-12">
            {/* Main Education */}
            <div className="relative md:grid md:grid-cols-2 md:gap-8 items-center">
              <div className="md:text-right md:pr-8">
                <div className="bg-card p-6 rounded shadow-lg">
                  <div className="flex items-center gap-3 mb-4 md:justify-end">
                    <GraduationCap className="w-6 h-6 text-primary" />
                    <h3 className="text-xl font-bold text-foreground">McMaster University</h3>
                  </div>
                  <p className="text-primary font-medium mb-2">
                    B.A.Sc. Honours Computer Science Co-op
                  </p>
                  <p className="text-muted-foreground text-sm font-mono mb-4">
                    Sep 2024 – Apr 2028 | Hamilton, ON
                  </p>
                  <p className="text-muted-foreground text-sm">
                    Minor in Statistics and Economics
                  </p>
                </div>
              </div>
              <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background" />
              <div className="hidden md:block" />
            </div>

            {/* Relevant Courses */}
            <div className="relative md:grid md:grid-cols-2 md:gap-8 items-center">
              <div className="hidden md:block" />
              <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background" />
              <div className="md:pl-8">
                <div className="bg-card p-6 rounded shadow-lg">
                  <div className="flex items-center gap-3 mb-4">
                    <BookOpen className="w-6 h-6 text-primary" />
                    <h3 className="text-lg font-bold text-foreground">Relevant Coursework</h3>
                  </div>
                  <ul className="space-y-2 text-muted-foreground text-sm">
                    <li className="flex items-center gap-2">
                      <span className="text-primary">▹</span>
                      Development Basics
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-primary">▹</span>
                      Intro to Software Development
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-primary">▹</span>
                      Algorithms and Software Design
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-primary">▹</span>
                      Discrete Math for Computer Science
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Awards */}
            <div className="relative md:grid md:grid-cols-2 md:gap-8 items-center">
              <div className="md:text-right md:pr-8">
                <div className="bg-card p-6 rounded shadow-lg">
                  <div className="flex items-center gap-3 mb-4 md:justify-end">
                    <Award className="w-6 h-6 text-primary" />
                    <h3 className="text-lg font-bold text-foreground">Awards & Recognition</h3>
                  </div>
                  <ul className="space-y-2 text-muted-foreground text-sm md:text-right">
                    <li className="flex items-center gap-2 md:flex-row-reverse">
                      <span className="text-primary">▹</span>
                      Mitacs Research Awards
                    </li>
                    <li className="flex items-center gap-2 md:flex-row-reverse">
                      <span className="text-primary">▹</span>
                      Academic Scholarships
                    </li>
                  </ul>
                </div>
              </div>
              <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background" />
              <div className="hidden md:block" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

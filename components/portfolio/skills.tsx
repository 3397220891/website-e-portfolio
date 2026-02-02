const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["Python", "Java", "JavaScript/TypeScript", "C", "SQL", "Haskell", "R"],
  },
  {
    title: "Backend & Systems",
    skills: [
      "FastAPI",
      "Flask",
      "Node.js",
      "RESTful API Design",
      "Error Handling",
      "Logging",
      "Testing & Debugging",
      "Performance Optimization",
    ],
  },
  {
    title: "Databases",
    skills: [
      "Neo4j",
      "PostgreSQL",
      "MySQL",
      "Schema Design",
      "Data Modeling",
      "Query Optimization",
    ],
  },
  {
    title: "Frontend / Full-Stack",
    skills: ["React", "React Native", "Ant Design", "ECharts", "HTML/CSS", "Tailwind CSS"],
  },
  {
    title: "DevOps & Tools",
    skills: ["Git", "Linux", "Docker", "Postman", "CI/CD", "API Testing"],
  },
  {
    title: "CS Fundamentals",
    skills: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "RESTful System Design",
      "Basic Concurrency Concepts",
    ],
  },
]

export function Skills() {
  return (
    <section id="skills" className="py-24 px-6 md:px-12 lg:px-16 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            <span className="text-primary font-mono mr-2">04.</span>
            Technical Skills
          </h2>
          <div className="flex-1 h-px bg-border max-w-xs" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category) => (
            <div key={category.title} className="bg-card p-6 rounded">
              <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-secondary text-muted-foreground text-sm rounded font-mono hover:text-primary hover:bg-primary/10 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

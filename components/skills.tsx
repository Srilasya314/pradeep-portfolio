export default function Skills() {
  const skillCategories = [
    {
      title: "Languages",
      skills: ["Python", "Java", "JavaScript", "SQL"],
      color: "from-primary/10 to-transparent",
      accent: "text-primary",
    },
    {
      title: "Web Technologies",
      skills: ["HTML5", "CSS", "EJS", "jQuery", "Node.js", "REST APIs"],
      color: "from-secondary/10 to-transparent",
      accent: "text-secondary",
    },
    {
      title: "Frameworks & Libraries",
      skills: ["Bootstrap", "Express.js", "ReactJS"],
      color: "from-accent/10 to-transparent",
      accent: "text-accent",
    },
    {
      title: "Databases",
      skills: ["MongoDB", "PostgreSQL", "Firebase"],
      color: "from-primary/10 to-secondary/10",
      accent: "text-primary",
    },
    {
      title: "Tools & Platforms",
      skills: ["ServiceNow", "Git", "PyCharm", "VS Code"],
      color: "from-secondary/10 to-accent/10",
      accent: "text-secondary",
    },
  ]

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="space-y-3 mb-12">
          <p className="text-accent font-medium text-sm uppercase tracking-wide">My toolkit</p>
          <h2 className="text-4xl font-bold">Skills & Expertise</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className={`p-6 bg-gradient-to-br ${category.color} rounded-2xl border border-border hover:border-primary/50 transition-smooth hover:shadow-md`}
            >
              <h3 className={`font-bold text-lg mb-4 ${category.accent}`}>{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-background/80 text-foreground rounded-full text-sm font-medium border border-border"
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

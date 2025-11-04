export default function Projects() {
  const projects = [
    {
      title: "Teacher Appraisal System",
      description:
        "Automated web-based faculty appraisal platform reducing manual paperwork and enhancing real-time data accuracy by 90%.",
      technologies: ["ReactJS", "Firebase", "Node.js", "Express.js"],
      highlights: ["Role-based dashboards", "Real-time updates", "Evaluation reports"],
      color: "from-primary",
    },
    {
      title: "LibTrack - Library Management",
      description:
        "Full-stack library management system automating book lending, returns, and inventory tracking for institutions.",
      technologies: ["Node.js", "Express.js", "Firebase", "EJS"],
      highlights: ["Real-time tracking", "Multi-role access", "Institution-wide system"],
      color: "from-secondary",
    },
  ]

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/40 border-y border-border">
      <div className="max-w-6xl mx-auto">
        <div className="space-y-3 mb-12">
          <p className="text-accent font-medium text-sm uppercase tracking-wide">What I've built</p>
          <h2 className="text-4xl font-bold">Featured Projects</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`group bg-gradient-to-br ${project.color}/10 to-transparent p-8 rounded-3xl border border-border hover:border-primary/50 transition-smooth hover:shadow-lg overflow-hidden`}
            >
              {/* Background image placeholder */}
              <div className="relative mb-6 h-48 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl overflow-hidden group-hover:scale-105 transition-smooth duration-300">
                <img
                  src={`https://images.unsplash.com/photo-${index === 0 ? "1552664730-d307ca884978" : "1517694712202-14dd9538aa97"}?w=500&h=300&fit=crop`}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
              <p className="text-foreground/70 leading-relaxed mb-4">{project.description}</p>

              <div className="space-y-4">
                <div>
                  <p className="text-sm font-semibold text-foreground/60 mb-2">Key Highlights:</p>
                  <ul className="space-y-1">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="text-foreground/60 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-primary/20 text-primary rounded-full text-xs font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Experience() {
  const experiences = [
    {
      company: "Syncorsol",
      role: "Intern",
      period: "Aug 2024 – Oct 2024",
      description:
        "Built a web app for a US client to organize and present inmate data clearly. Used data mining to clean and structure large, complex datasets. Created simple, user-friendly interfaces.",
      color: "from-primary/20",
    },
    {
      company: "Codeway",
      role: "Intern",
      period: "Jan 2024 – Feb 2024",
      description:
        "Independently completed tasks with efficiency and quickly learned new technologies. Took initiative to solve problems and improve coding skills through hands-on work.",
      color: "from-secondary/20",
    },
  ]

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="space-y-3 mb-12">
          <p className="text-accent font-medium text-sm uppercase tracking-wide">My journey</p>
          <h2 className="text-4xl font-bold">Work Experience</h2>
        </div>

        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`bg-gradient-to-r ${exp.color} to-transparent p-8 rounded-2xl border border-border hover:border-primary/50 transition-smooth hover:shadow-md`}
            >
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-foreground">{exp.role}</h3>
                  <p className="text-lg text-primary font-semibold">{exp.company}</p>
                </div>
                <div className="px-4 py-2 bg-background/80 rounded-lg text-sm font-medium text-foreground/60 whitespace-nowrap">
                  {exp.period}
                </div>
              </div>
              <p className="text-foreground/70 leading-relaxed">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

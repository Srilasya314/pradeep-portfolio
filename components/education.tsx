export default function Education() {
  const education = [
    {
      school: "Vishnu Institute of Technology",
      location: "Bhimavaram, AP",
      degree: "Bachelor of Technology in Information Technology",
      details: "CGPA: 8.9/10",
      period: "Aug 2022 – Present",
      color: "from-primary",
    },
    {
      school: "Viswasanthi EMH School",
      location: "Vuyyuru, AP",
      degree: "Senior Secondary Education",
      details: "CGPA: 8.7/10",
      period: "July 2020 – May 2022",
      color: "from-secondary",
    },
  ]

  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/40 border-y border-border">
      <div className="max-w-6xl mx-auto">
        <div className="space-y-3 mb-12">
          <p className="text-accent font-medium text-sm uppercase tracking-wide">Academic background</p>
          <h2 className="text-4xl font-bold">Education</h2>
        </div>

        <div className="space-y-6">
          {education.map((edu, index) => (
            <div
              key={index}
              className={`bg-gradient-to-r ${edu.color}/10 to-transparent p-8 rounded-2xl border border-border hover:border-primary/50 transition-smooth hover:shadow-md`}
            >
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-foreground">{edu.degree}</h3>
                  <p className="text-lg text-primary font-semibold">{edu.school}</p>
                  <p className="text-foreground/60">{edu.location}</p>
                  <p className="text-foreground/70 font-medium mt-2">{edu.details}</p>
                </div>
                <div className="px-4 py-2 bg-background/80 rounded-lg text-sm font-medium text-foreground/60 whitespace-nowrap">
                  {edu.period}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

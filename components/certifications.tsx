export default function Certifications() {
  const certifications = [
    {
      title: "ServiceNow Certified System Administrator",
      description: "Skilled in configuring and managing the ServiceNow platform, including workflows and architecture.",
      icon: "🏆",
    },
    {
      title: "ServiceNow Certified Application Developer",
      description: "Built secure, scalable apps on ServiceNow using automation and platform best practices.",
      icon: "⭐",
    },
  ]

  return (
    <section id="certifications" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="space-y-3 mb-12">
          <p className="text-accent font-medium text-sm uppercase tracking-wide">Credentials</p>
          <h2 className="text-4xl font-bold">Certifications</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="p-8 bg-gradient-to-br from-accent/10 to-primary/10 rounded-2xl border border-border hover:border-primary/50 transition-smooth hover:shadow-md flex gap-4"
            >
              <div className="text-4xl flex-shrink-0">{cert.icon}</div>
              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">{cert.title}</h3>
                <p className="text-foreground/70">{cert.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

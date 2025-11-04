export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/40 border-y border-border">
      <div className="max-w-6xl mx-auto">
        <div className="space-y-3 mb-12">
          <p className="text-accent font-medium text-sm uppercase tracking-wide">Get to know me</p>
          <h2 className="text-4xl font-bold">About Me</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <p className="text-lg text-foreground/70 leading-relaxed">
              I'm a dedicated Information Technology student at Vishnu Institute of Technology with a strong foundation
              in real-time systems and problem-solving. My passion lies in building impactful digital solutions that
              make a difference.
            </p>
            <p className="text-lg text-foreground/70 leading-relaxed">
              With experience in full-stack development, I've worked on projects ranging from automated faculty
              appraisal systems to library management platforms. I'm committed to continuous learning and collaborating
              on real-world tech challenges.
            </p>
            <p className="text-lg text-foreground/70 leading-relaxed">
              Currently seeking opportunities in placement drives where I can contribute my technical expertise and grow
              as a developer. I believe in clean code, user-centric design, and delivering solutions that exceed
              expectations.
            </p>
          </div>

          <div className="space-y-4">
            <div className="p-6 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl border border-primary/20 hover:border-primary/40 transition-smooth">
              <h3 className="font-bold text-lg text-primary mb-2">Education First</h3>
              <p className="text-foreground/60">
                B.Tech in IT with 8.9 CGPA, dedicated to academic excellence and practical learning.
              </p>
            </div>
            <div className="p-6 bg-gradient-to-br from-secondary/10 to-accent/10 rounded-2xl border border-secondary/20 hover:border-secondary/40 transition-smooth">
              <h3 className="font-bold text-lg text-secondary mb-2">Practical Experience</h3>
              <p className="text-foreground/60">
                Internships at Syncorsol and Codeway, building real-world applications for clients.
              </p>
            </div>
            <div className="p-6 bg-gradient-to-br from-accent/10 to-primary/10 rounded-2xl border border-accent/20 hover:border-accent/40 transition-smooth">
              <h3 className="font-bold text-lg text-accent mb-2">Problem Solver</h3>
              <p className="text-foreground/60">
                Passionate about solving complex challenges through innovative and efficient solutions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

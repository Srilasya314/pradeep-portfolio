export default function Hero() {
  return (
    <section className="relative pt-20 pb-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Content */}
        <div className="space-y-6">
          <div className="space-y-2">
            <p className="text-accent font-medium text-sm uppercase tracking-wide">Welcome to my portfolio</p>
            <h1 className="text-5xl sm:text-6xl font-bold leading-tight">
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Pradeep</span>
            </h1>
          </div>

          <p className="text-xl text-foreground/70 leading-relaxed max-w-lg">
            Information Technology student passionate about real-time systems, problem-solving, and building impactful
            digital solutions. Eager to learn and collaborate on real-world tech projects.
          </p>

          <div className="flex gap-4 pt-4">
            <a
              href="#projects"
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:shadow-lg hover:scale-105 transition-smooth"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="px-6 py-3 bg-secondary/30 text-foreground border-2 border-secondary rounded-lg font-medium hover:bg-secondary/50 transition-smooth"
            >
              Get In Touch
            </a>
          </div>

          {/* Contact Info */}
          <div className="pt-6 space-y-2 text-sm text-foreground/60">
            <p>📞 +91 8309562974</p>
            <p>📍 Srikakulam, AP</p>
            <p>📧 pradeepoffline222@gmail.com</p>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative h-96 md:h-full">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-3xl"></div>
          <div className="relative bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl p-8 border border-primary/20 h-96 flex items-center justify-center">
            <img
              src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=500&fit=crop"
              alt="Profile"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

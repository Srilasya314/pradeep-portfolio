export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/40 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="space-y-3 mb-12">
          <p className="text-accent font-medium text-sm uppercase tracking-wide">Get in touch</p>
          <h2 className="text-4xl font-bold">Let's Connect</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold text-foreground mb-4">Contact Information</h3>
              <div className="space-y-4">
                <a
                  href="tel:+918309562974"
                  className="flex items-center gap-4 p-4 bg-gradient-to-r from-primary/10 to-transparent rounded-xl hover:from-primary/20 transition-smooth"
                >
                  <span className="text-3xl">📞</span>
                  <div>
                    <p className="text-foreground/60 text-sm">Phone</p>
                    <p className="font-semibold text-foreground">+91 8309562974</p>
                  </div>
                </a>
                <a
                  href="mailto:pradeepoffline222@gmail.com"
                  className="flex items-center gap-4 p-4 bg-gradient-to-r from-secondary/10 to-transparent rounded-xl hover:from-secondary/20 transition-smooth"
                >
                  <span className="text-3xl">📧</span>
                  <div>
                    <p className="text-foreground/60 text-sm">Email</p>
                    <p className="font-semibold text-foreground break-all">pradeepoffline222@gmail.com</p>
                  </div>
                </a>
                <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-accent/10 to-transparent rounded-xl">
                  <span className="text-3xl">📍</span>
                  <div>
                    <p className="text-foreground/60 text-sm">Location</p>
                    <p className="font-semibold text-foreground">Srikakulam, Andhra Pradesh</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-xl font-bold text-foreground mb-4">Social Profiles</h3>
              <div className="flex gap-4">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-primary/20 hover:bg-primary/40 rounded-xl flex items-center justify-center transition-smooth text-lg"
                >
                  👨‍💻
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-secondary/20 hover:bg-secondary/40 rounded-xl flex items-center justify-center transition-smooth text-lg"
                >
                  💼
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-accent/20 hover:bg-accent/40 rounded-xl flex items-center justify-center transition-smooth text-lg"
                >
                  🐦
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import Link from "next/link"
import { Mail, Linkedin, Github, Phone } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="py-24 px-6 md:px-12 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            <span className="text-primary font-mono mr-2">06.</span>
            Get In Touch
          </h2>
          <div className="flex-1 h-px bg-border max-w-xs" />
        </div>
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-muted-foreground leading-relaxed mb-8 text-base md:text-lg">
            I&apos;m currently looking for 4–16 month software or data-focused work terms 
            starting May/September 2026. Whether you have a position that fits my background 
            or just want to say hello, I&apos;d love to hear from you!
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link
              href="mailto:zhanz583@mcmaster.ca"
              className="inline-flex items-center gap-2 px-6 py-3 border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors rounded font-medium"
            >
              <Mail className="w-5 h-5" />
              Say Hello
            </Link>
            <Link
              href="tel:905-537-0497"
              className="inline-flex items-center gap-2 px-6 py-3 bg-secondary text-foreground hover:bg-secondary/80 transition-colors rounded font-medium"
            >
              <Phone className="w-5 h-5" />
              905-537-0497
            </Link>
          </div>

          <div className="flex items-center justify-center gap-8">
            <Link
              href="https://github.com/3397220891"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors flex flex-col items-center gap-2"
              aria-label="GitHub Profile"
            >
              <Github className="w-6 h-6" />
              <span className="text-xs font-mono">GitHub</span>
            </Link>
            <Link
              href="https://linkedin.com/in/zhanz583"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors flex flex-col items-center gap-2"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-6 h-6" />
              <span className="text-xs font-mono">LinkedIn</span>
            </Link>
            <Link
              href="mailto:zhanz583@mcmaster.ca"
              className="text-muted-foreground hover:text-primary transition-colors flex flex-col items-center gap-2"
              aria-label="Email"
            >
              <Mail className="w-6 h-6" />
              <span className="text-xs font-mono">Email</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

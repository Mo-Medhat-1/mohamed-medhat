import { Linkedin, Github, Mail, ArrowUp, Globe2 } from "lucide-react";
import { usePersonalInfo } from "@/hooks/use-portfolio-data";

const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "volunteer", label: "Volunteer" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

/**
 * Footer component displaying personal contacts, external social profiles,
 * copyright tags, and deep-navigation links to portfolio sections.
 * 
 * @component
 */
const Footer = () => {
  const { data } = usePersonalInfo();

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="bg-background border-t border-border">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-foreground text-background font-semibold text-sm">
                MM
              </span>
              <div>
                <p className="font-medium tracking-tight">{data?.name || "Mohamed Medhat"}</p>
                <p className="text-xs text-muted-foreground">{data?.tagline || "AI Engineer & Data Analyst"}</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              Crafting intelligent systems and turning data into clear, actionable insight.
            </p>
          </div>

          {/* Nav */}
          <div className="md:col-span-4">
            <p className="mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-4">
              Navigate
            </p>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <button
                    onClick={() => scrollTo(l.id)}
                    className="text-sm text-foreground/80 hover:text-primary transition-colors"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="md:col-span-3">
            <p className="mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-4">
              Connect
            </p>
            <div className="flex gap-2">
              {data?.linkedin_url && (
                <a
                  href={data.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="h-10 w-10 inline-flex items-center justify-center rounded-xl bg-muted/60 hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Linkedin className="h-4 w-4" strokeWidth={1.6} />
                </a>
              )}
              {data?.github_url && (
                <a
                  href={data.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="h-10 w-10 inline-flex items-center justify-center rounded-xl bg-muted/60 hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Github className="h-4 w-4" strokeWidth={1.6} />
                </a>
              )}
              {data?.huggingface_url && (
                <a
                  href={data.huggingface_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Hugging Face"
                  className="h-10 w-10 inline-flex items-center justify-center rounded-xl bg-muted/60 hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Globe2 className="h-4 w-4" strokeWidth={1.6} />
                </a>
              )}
              {data?.email && (
                <a
                  href={`mailto:${data.email}`}
                  aria-label="Email"
                  className="h-10 w-10 inline-flex items-center justify-center rounded-xl bg-muted/60 hover:bg-foreground hover:text-background transition-colors"
                >
                  <Mail className="h-4 w-4" strokeWidth={1.6} />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {data?.name || "Mohamed Medhat"}. All rights reserved.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" strokeWidth={1.8} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

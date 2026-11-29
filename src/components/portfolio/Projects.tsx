import { motion } from "framer-motion";
import { ExternalLink, Github, FolderKanban, Rocket, BrainCircuit } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useProjects } from "@/hooks/use-portfolio-data";
import type { Project, ProjectLink } from "@/types";

/**
 * Resolves a Lucide React icon by its string name for project icons.
 * Defaults to FolderKanban icon if not found or empty.
 * 
 * @param {string|null} iconName - Icon identifier.
 * @returns {React.ComponentType} Lucide Icon component.
 */
const getIconComponent = (iconName: string | null) => {
  if (!iconName) return FolderKanban;
  const icons = { Rocket, BrainCircuit };
  return icons[iconName as keyof typeof icons] || FolderKanban;
};

const getProjectLinks = (project: Project): ProjectLink[] => [
  ...(project.github_url ? [{ label: "Repository", url: project.github_url, kind: "github" as const }] : []),
  ...(project.live_url ? [{ label: project.id === "motivai" ? "Live website" : "Open Space", url: project.live_url, kind: "external" as const }] : []),
  ...(project.links || []),
];

const ProjectVisual = ({ project, featured = false }: { project: Project; featured?: boolean }) => {
  const Icon = getIconComponent(project.icon);
  return (
    <div role="img" className={`project-visual ${featured ? "project-visual-featured" : ""}`} aria-label={`${project.title} visual summary`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="mono text-[10px] uppercase tracking-[0.2em] text-primary">{featured ? "Flagship project" : "Project study"}</span>
          <p className="mt-2 text-lg sm:text-xl font-medium tracking-tight">{project.title}</p>
        </div>
        <div className="project-visual-icon"><Icon className="h-5 w-5 text-primary" strokeWidth={1.7} /></div>
      </div>
      <div className="project-visual-flow" aria-hidden="true">
        <span className="project-visual-node">Input</span>
        <span className="project-visual-line" />
        <span className="project-visual-node project-visual-node-active">AI workflow</span>
        <span className="project-visual-line" />
        <span className="project-visual-node">Output</span>
      </div>
    </div>
  );
};

/**
 * Projects section grid.
 * Displays featured projects with dynamic tag rendering, cards hover effects,
 * external demo links, and GitHub code access.
 * 
 * @component
 */
const Projects = () => {
  const { data: projects } = useProjects();
  
  return (
    <section id="projects" className="section-wrap bg-background">
      <div className="container">
        <SectionHeader title="Projects." subtitle="Selected Work" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {projects.map((p, i) => {
            const Icon = getIconComponent(p.icon);
            
            if (p.featured) {
              return (
                <motion.article
                  key={p.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  className="group relative bento-card overflow-hidden flex flex-col lg:col-span-2"
                >
                  <ProjectVisual project={p} featured />
                  <div className="p-6 sm:p-8 flex-1 flex flex-col">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-2xl bg-primary/10 inline-flex items-center justify-center border border-primary/20 shrink-0">
                          <Icon className="h-6 w-6 text-primary" strokeWidth={1.5} />
                        </div>
                        <div>
                          <h3 className="text-xl sm:text-2xl font-semibold tracking-tight group-hover:text-primary transition-colors">
                            {p.title}
                          </h3>
                          <p className="text-sm text-foreground/70">{p.type}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-1 mb-8">
                      <div className="space-y-4">
                        <h4 className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Overview</h4>
                        <p className="text-sm text-foreground/80 leading-relaxed">
                          {p.description}
                        </p>
                      </div>
                      <div className="space-y-4">
                        <h4 className="text-xs font-medium uppercase tracking-widest text-muted-foreground">My Role & Impact</h4>
                        <ul className="space-y-3">
                          {p.bullets?.map((bullet, idx) => (
                            <li key={idx} className="flex items-start gap-2.5 text-sm text-foreground/80 leading-relaxed">
                              <span className="text-primary mt-1">•</span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-auto pt-6 border-t border-border/60">
                      <div className="flex flex-wrap gap-2">
                        {p.tags?.map(t => (
                          <span key={t} className="mono text-[10px] uppercase tracking-wider px-2.5 py-1.5 rounded-md bg-primary/10 text-primary border border-primary/20">
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 shrink-0">
                        {getProjectLinks(p).map((link) => (
                          <a key={`${link.label}-${link.url}`} href={link.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground hover:text-primary transition">
                            {link.kind === "github" ? <Github className="h-4 w-4" strokeWidth={1.8} /> : <ExternalLink className="h-4 w-4 text-primary" strokeWidth={2} />}
                            {link.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            }

            return (
              <motion.article
                key={p.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="group relative bento-card overflow-hidden flex flex-col"
              >
                {p.image_url && (
                  <div className="w-full aspect-[16/10] overflow-hidden bg-primary/5">
                    <img src={p.image_url} alt={p.title || "Project"} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                  </div>
                )}
                {!p.image_url && <ProjectVisual project={p} />}
                <div className="p-6 sm:p-8 flex-1 flex flex-col">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="h-12 w-12 rounded-2xl bg-primary/10 inline-flex items-center justify-center border border-primary/20 shrink-0">
                      <Icon className="h-6 w-6 text-primary" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-semibold tracking-tight group-hover:text-primary transition-colors leading-tight">
                        {p.title}
                      </h3>
                      <p className="text-xs text-foreground/70 mt-1">{p.type}</p>
                    </div>
                  </div>
                  
                  <p className="text-sm text-foreground/80 leading-relaxed mb-6 flex-1 mt-2">
                    {p.description}
                  </p>

                  <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 mt-auto pt-5 border-t border-border/60">
                    <div className="flex flex-wrap gap-1.5">
                      {p.tags?.map(t => (
                        <span key={t} className="mono text-[9px] uppercase tracking-wider px-2 py-1 rounded-md bg-muted/60 text-muted-foreground">
                          {t}
                        </span>
                      ))}
                    </div>

                    {getProjectLinks(p).length > 0 && (
                      <div className="flex items-center gap-3 shrink-0 xl:justify-end">
                        {getProjectLinks(p).map((link) => (
                          <a key={`${link.label}-${link.url}`} href={link.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[11px] font-medium text-foreground hover:text-primary transition">
                            {link.kind === "github" ? <Github className="h-3.5 w-3.5" strokeWidth={1.8} /> : <ExternalLink className="h-3.5 w-3.5 text-primary" strokeWidth={2} />}
                            {link.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;

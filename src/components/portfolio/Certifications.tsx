import { motion } from "framer-motion";
import { Award, Database, LineChart, Presentation } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useCertifications } from "@/hooks/use-portfolio-data";
/**
 * Resolves a Lucide React icon by its string name for certifications.
 * Defaults to Award icon if not found.
 * 
 * @param {string|null} iconName - Name of the Lucide icon.
 * @returns {React.ComponentType} The Lucide icon component.
 */
const getIconComponent = (iconName: string | null) => {
  if (!iconName) return Award;
  const icons = { Award, Database, LineChart, Presentation };
  return icons[iconName as keyof typeof icons] || Award;
};

/**
 * Certifications section grid.
 * Displays certificates, issuers, credential links, and validation badges.
 * 
 * @component
 */
const Certifications = () => {
  const { data: certifications } = useCertifications();

  return (
    <section id="certifications" className="section-wrap bg-background">
      <div className="container">
        <SectionHeader title="Certifications." subtitle="Credentials" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-6xl mx-auto">
          {certifications.map((c, i) => {
            const Icon = getIconComponent(c.icon);
            return (
              <motion.a
                key={c.id || i}
                href={c.link || undefined}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className={`group relative flex overflow-hidden rounded-2xl border border-border/50 bg-secondary/10 transition-all duration-300 ${c.link ? "hover:border-primary/50 hover:shadow-[0_0_30px_-5px_hsl(var(--primary)/0.15)] hover:-translate-y-1" : "opacity-90"}`}
              >
                {/* Left Edge Accent Bar */}
                <div className="w-1.5 bg-border group-hover:bg-primary transition-colors duration-300 shrink-0" />
                
                {/* Left Icon Section */}
                <div className="p-5 sm:p-6 flex flex-col items-center justify-center border-r border-dashed border-border/50 bg-background/50 min-w-[90px] sm:min-w-[110px] shrink-0">
                   <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                     <Icon className="h-6 w-6 text-primary" strokeWidth={1.5} />
                   </div>
                </div>

                {/* Right Content Section */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-center bg-background/20 backdrop-blur-sm">
                  <h3 className="text-base sm:text-lg font-semibold tracking-tight mb-2 group-hover:text-primary transition-colors leading-tight">
                    {c.name}
                  </h3>
                  
                  {c.description && (
                    <p className="text-xs sm:text-sm text-foreground/80 mb-5 leading-relaxed">
                      {c.description}
                    </p>
                  )}

                  <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 mt-auto pt-4 border-t border-border/40">
                    <p className="text-[10px] sm:text-xs font-medium text-muted-foreground uppercase tracking-wider">{c.issuer}</p>
                    <span className="mono text-[10px] text-primary/90 font-medium bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-sm shrink-0">
                      {c.year}
                    </span>
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Certifications;

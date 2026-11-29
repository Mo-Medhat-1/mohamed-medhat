import { motion } from "framer-motion";
import { Briefcase, Terminal } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useExperiences } from "@/hooks/use-portfolio-data";
import type { Experience as ExperienceT } from "@/types";

/**
 * Experience timeline section. It keeps the former data boundary so the
 * presentation remains easy to extend while the portfolio stays static.
 * 
 * @component
 */
const Experience = () => {
  const { data: experiences } = useExperiences();

  /**
   * Helper function to classify experience type based on organization and title.
   */
  const isInternship = (e: ExperienceT) => {
    const org = (e.organization || "").toLowerCase();
    const title = (e.title || "").toLowerCase();
    return (
      org.includes("nti") ||
      org.includes("depi") ||
      title.includes("intern") ||
      title.includes("trainee")
    );
  };

  const professional = experiences.filter((e) => !isInternship(e));
  const internships = experiences.filter((e) => isInternship(e));

  return (
    <>
      <section id="experience" className="section-wrap bg-background">
        <div className="container">
          <SectionHeader title="Professional journey." subtitle="Experience" />

          <div className="max-w-4xl mx-auto space-y-6">
            {professional.map((exp, idx) => (
              <motion.article
                key={exp.id || idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group bento-card p-6 sm:p-8 flex flex-col border-primary/20"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-4 gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="h-10 w-10 rounded-xl bg-primary/10 inline-flex items-center justify-center flex-shrink-0">
                        <Briefcase className="h-5 w-5 text-primary" strokeWidth={1.5} />
                      </div>
                      <h4 className="text-lg sm:text-xl font-semibold tracking-tight group-hover:text-primary transition-colors">
                        {exp.title}
                      </h4>
                    </div>
                    <p className="text-sm text-foreground/80 ml-13">{exp.organization}</p>
                  </div>
                  <span className="mono text-[10px] uppercase tracking-widest text-muted-foreground border border-border px-3 py-1 rounded-full whitespace-nowrap self-start sm:self-center">
                    {exp.period}
                  </span>
                </div>
                {exp.bullets && exp.bullets.length > 0 && (
                  <ul className="text-sm text-foreground/80 space-y-3 ml-0 sm:ml-13 mt-2">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5">
                        <span className="text-primary mt-1">•</span>
                        <span
                          className="leading-relaxed"
                          dangerouslySetInnerHTML={{ __html: bullet }}
                        />
                      </li>
                    ))}
                  </ul>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="internships" className="section-wrap bg-secondary/40">
        <div className="container">
          <SectionHeader title="Where I've trained." subtitle="Internships" />

          <div className="max-w-4xl mx-auto space-y-6">
            {internships.map((exp, idx) => (
              <motion.article
                key={exp.id || idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group bento-card p-6 sm:p-8 flex flex-col"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-4 gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="h-10 w-10 rounded-xl bg-primary/10 inline-flex items-center justify-center flex-shrink-0">
                        <Terminal className="h-5 w-5 text-primary" strokeWidth={1.5} />
                      </div>
                      <h4 className="text-lg sm:text-xl font-semibold tracking-tight group-hover:text-primary transition-colors">
                        {exp.title}
                      </h4>
                    </div>
                    <p className="text-sm text-foreground/80 ml-13">{exp.organization}</p>
                  </div>
                  <span className="mono text-[10px] uppercase tracking-widest text-muted-foreground border border-border px-3 py-1 rounded-full whitespace-nowrap self-start sm:self-center">
                    {exp.period}
                  </span>
                </div>
                {exp.bullets && exp.bullets.length > 0 && (
                  <ul className="text-sm text-foreground/80 space-y-3 ml-0 sm:ml-13 mt-2">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5">
                        <span className="text-primary mt-1">•</span>
                        <span
                          className="leading-relaxed"
                          dangerouslySetInnerHTML={{ __html: bullet }}
                        />
                      </li>
                    ))}
                  </ul>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Experience;

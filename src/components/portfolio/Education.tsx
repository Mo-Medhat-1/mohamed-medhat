import { motion } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useEducation } from "@/hooks/use-portfolio-data";

/**
 * Education background section.
 * Renders Mohamed's academic qualifications and focal subject lists dynamically.
 * 
 * @component
 */
const Education = () => {
  const { data: education } = useEducation();

  return (
    <section id="education" className="section-wrap bg-background">
      <div className="container">
        <SectionHeader title="Academic background." subtitle="Education" />

        <div className="max-w-6xl mx-auto space-y-8">
          {education.map((edu, idx) => (
            <motion.article
              key={edu.id || idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative bento-card overflow-hidden"
            >
              {/* Background Accent Element */}

              <div className="p-6 sm:p-10 flex flex-col md:flex-row gap-8 lg:gap-12 relative z-10">
                
                {/* Left Column: Icon and Dates */}
                <div className="flex flex-col items-start shrink-0 md:w-48">
                  <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-2xl bg-primary/10 inline-flex items-center justify-center border border-primary/20 mb-6 shrink-0">
                    <GraduationCap className="h-7 w-7 sm:h-8 sm:w-8 text-primary" strokeWidth={1.5} />
                  </div>
                    <span className="mono text-[10px] uppercase tracking-widest text-primary font-medium bg-primary/10 border border-primary/20 px-3 py-1.5 rounded-full whitespace-nowrap mb-3">
                    {edu.year}
                  </span>
                  {edu.location && (
                    <p className="text-xs text-muted-foreground ml-1 flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" /> {edu.location}
                    </p>
                  )}
                </div>

                {/* Right Column: Content */}
                <div className="flex-1">
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight mb-2 group-hover:text-primary transition-colors">
                    {edu.degree}
                  </h3>
                  <p className="text-sm sm:text-base text-foreground/80 mb-6 border-b border-border/50 pb-6">
                    {edu.institution}
                  </p>
                  
                  <div className="space-y-4">
                    <h4 className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Academic Focus & Skills</h4>
                    <p className="text-sm text-foreground/80 leading-relaxed max-w-4xl">
                      {edu.description}
                    </p>
                    
                    {edu.bullets && edu.bullets.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-4 mt-auto">
                        {edu.bullets.map((tag) => (
                          <span key={tag} className="mono text-[10px] uppercase tracking-wider px-2.5 py-1.5 rounded-md bg-primary/5 border border-primary/15 text-primary">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;

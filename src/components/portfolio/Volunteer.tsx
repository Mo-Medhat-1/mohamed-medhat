import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useVolunteer } from "@/hooks/use-portfolio-data";

/**
 * Volunteer community leadership history.
 * Displays Mohamed's IEEE Student Branch contributions, achievements, and technical role progression.
 * 
 * @component
 */
const Volunteer = () => {
  const { data: storySteps } = useVolunteer();

  return (
    <section id="volunteer" className="section-wrap bg-background">
      <div className="container">
        <SectionHeader title="My IEEE Journey." subtitle="Community Leadership" />

        <div className="max-w-3xl mx-auto mt-6">
          {/* Top Logo Banner */}
          <div className="flex justify-center mb-12">
            <div className="bg-primary/5 border border-primary/10 rounded-3xl p-8 flex items-center justify-center">
              <img 
                src="/ieee-logo.svg" 
                alt="IEEE BNS Branch" 
                className="h-24 w-auto invert dark:invert-0 opacity-80" 
              />
            </div>
          </div>

          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-[7px] top-2 bottom-0 w-px bg-primary/25" />

            <div className="space-y-12">
              {storySteps.map((step, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  className="relative pl-8 sm:pl-12 flex flex-col"
                >
                  {/* Timeline Simple Dot */}
                  <div className="absolute left-0 top-1.5 h-4 w-4 rounded-full bg-primary ring-4 ring-background z-10" />

                  <div className="mb-4 flex items-center">
                     <span className="mono text-[10px] uppercase tracking-widest text-primary font-medium bg-primary/10 border border-primary/20 px-3 py-1.5 rounded-full">
                       {step.season} • {step.year}
                     </span>
                  </div>

                  {/* Content Card */}
                  <div className="bento-card p-6 sm:p-8 group transition-colors">
                  <h3 className="text-xl sm:text-2xl font-semibold tracking-tight mb-2 group-hover:text-primary transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-foreground/80 leading-relaxed mb-6">
                    {step.description}
                  </p>

                  <div className="space-y-3">
                    {step.achievements.map((ach, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <Zap className="h-4 w-4 text-primary shrink-0 mt-1" />
                        <span className="text-sm text-muted-foreground leading-relaxed">
                          {ach}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Volunteer;

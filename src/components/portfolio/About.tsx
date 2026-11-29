import { motion } from "framer-motion";
import { MapPin, User } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { usePersonalInfo } from "@/hooks/use-portfolio-data";

/**
 * About biography section.
 * Renders a structured description, vision, and mission cards detailing Mohamed's career goals.
 * 
 * @component
 */
const About = () => {
  const { data: info } = usePersonalInfo();

  return (
    <section id="about" className="section-wrap bg-background">
      <div className="container">
        <SectionHeader title="A bit about me." subtitle="About" />

        <div className="max-w-4xl mx-auto">
          {/* Bio — main */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bento-card p-8 sm:p-10 flex flex-col justify-center"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-xl bg-primary/10 inline-flex items-center justify-center">
                <User className="h-5 w-5 text-primary" strokeWidth={1.5} />
              </div>
              <p className="mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">My Story</p>
            </div>
            <div className="text-base sm:text-lg leading-relaxed text-foreground/90 font-light space-y-5">
              <p>
                <strong>AI Engineer and Computer Science graduate</strong> with hands-on experience in Machine Learning, Generative AI, NLP, and AI-powered application development.
              </p>
              <p>
                I build intelligent solutions with Python, SQL, and modern AI tools, while collaborating on full-stack integration using .NET, React, and SQL Server.
              </p>
            </div>
            
            {info?.location && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground mt-8 pt-6 border-t border-border/60">
                <MapPin className="h-4 w-4" strokeWidth={1.5} /> {info.location}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

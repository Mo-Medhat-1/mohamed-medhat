import { motion } from "framer-motion";
import { Download, Mail, ArrowDown } from "lucide-react";
import { usePersonalInfo } from "@/hooks/use-portfolio-data";

/**
 * Hero landing section displaying profile tagline, biography summary,
 * avatar initials, and primary CTA download links.
 * 
 * @component
 */
const Hero = () => {
  const { data } = usePersonalInfo();
  const initials =
    data?.name?.split(" ").map((n) => n[0]).slice(0, 2).join("") || "MM";

  return (
    <section className="hero-section relative flex items-center pt-20 pb-10 overflow-hidden bg-background">
      <div className="container relative z-10 max-w-2xl flex flex-col items-center text-center">
          {/* Text */}
          <div className="order-2 w-full space-y-5 flex flex-col items-center">
            <>
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-card"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-60" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                  </span>
                  <span className="mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                    Available for freelance & full-time opportunities
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.05 }}
                  className="max-w-3xl text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.02] tracking-[-0.03em]"
                >
                  Mohamed Medhat Soliman
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.15 }}
                  className="max-w-2xl text-lg sm:text-2xl font-light"
                >
                  <span className="text-primary font-medium">{data?.tagline || "AI Engineer | Machine Learning | Generative AI"}</span>
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.25 }}
                  className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl"
                >
                  {data?.about || "I build intelligent systems and data-driven solutions that turn complex problems into clear, actionable insights."}
                </motion.p>

                {/* Tech Stack Snapshot */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="flex flex-wrap justify-center gap-2 text-sm text-foreground/80 font-medium pt-2"
                >
                  {['Python', 'SQL', 'Power BI', 'ML', 'NLP', 'LLMs'].map((skill) => (
                    <span key={skill} className="bg-muted text-foreground/80 px-3 py-1 rounded-md border border-border">
                      {skill}
                    </span>
                  ))}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.35 }}
                  className="flex flex-wrap items-center justify-center gap-3 pt-2"
                >
                  <a
                    href={data?.cv_url && data.cv_url !== "#" ? data.cv_url : "#"}
                    target={data?.cv_url && data.cv_url !== "#" ? "_blank" : undefined}
                    rel={data?.cv_url && data.cv_url !== "#" ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 font-medium text-sm transition-colors"
                  >
                    <Download className="h-4 w-4" /> Download CV
                  </a>
                  <button
                    onClick={() =>
                      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-black/30 dark:border-white/10 bg-transparent hover:border-primary dark:hover:border-primary hover:text-primary font-medium text-sm transition-all text-foreground"
                  >
                    <Mail className="h-4 w-4" /> Contact Me
                  </button>
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                  >
                    View projects <ArrowDown className="h-4 w-4" />
                  </a>
                </motion.div>
            </>
          </div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="order-1 flex justify-center mb-7"
          >
            <div className="relative">
              <div className="relative h-36 w-36 sm:h-44 sm:w-44 lg:h-48 lg:w-48 rounded-full overflow-hidden border-4 border-background ring-1 ring-border bg-card shadow-2xl">
                {data?.profile_image_url ? (
                  <img
                    src={data.profile_image_url}
                    alt={data.name || "Profile"}
                    loading="eager"
                    className="w-full h-full object-contain bg-white"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-5xl font-semibold bg-primary text-primary-foreground">
                    {initials}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
      </div>
    </section>
  );
};

export default Hero;

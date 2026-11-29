import { motion } from "framer-motion";

interface SectionHeaderProps {
  title: React.ReactNode;
  subtitle: string;
}

export function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      className="max-w-3xl mb-12 sm:mb-16"
    >
      <p className="text-xs sm:text-sm font-medium text-primary mb-3 sm:mb-4 flex items-center gap-2">
        <span className="w-6 h-px bg-primary/50 inline-block" />
        {subtitle}
      </p>
      <h2 className="section-title">
        {title}
      </h2>
    </motion.div>
  );
}

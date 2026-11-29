import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useSkills } from "@/hooks/use-portfolio-data";
import type { Skill as SkillGroup } from "@/types";
import {
  BarChart3, Brain, Code2, Cpu, Database, Eye, Filter,
  Languages, Lightbulb, Network, Search, Sparkles,
  Table, Workflow, Zap,
} from "lucide-react";

/**
 * Dynamically resolves a Lucide React icon by its string name.
 * Defaults to Cpu icon if not found.
 * 
 * @param {string} iconName - The name of the icon to render.
 * @returns {React.ComponentType} The Lucide icon React component.
 */
const skillIcons: Record<string, typeof Cpu> = {
  BarChart3, Brain, Code2, Cpu, Database, Eye, Filter,
  Languages, Lightbulb, Network, Search, Sparkles,
  Table, Workflow, Zap,
};

const getIconComponent = (iconName: string) => skillIcons[iconName] || Cpu;

/**
 * Skills section. Renders the local skill groups and supports both layouts.
 * Supports Pills and Lists layouts.
 * 
 * @component
 */
const Skills = () => {
  const { data: skillGroups } = useSkills();

  return (
    <section id="skills" className="section-wrap bg-secondary/40">
      <div className="container">
        <SectionHeader title="Technologies I use." subtitle="Technical Skills" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillGroups.map((group, i) => {
            const isFullWidth = group.is_full_width;
            
            return (
              <motion.div
                key={group.title || i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className={`bento-card p-6 sm:p-8 flex flex-col gap-6 ${isFullWidth ? "md:col-span-2" : ""}`}
              >
                <h3 className="text-xl font-semibold tracking-tight">{group.title}</h3>
                
                {group.layout === "list" ? (
                  <div className="space-y-4">
                    {group.items?.map((item, idx) => {
                      const Icon = getIconComponent(item.icon);
                      const glow = "group-hover:text-primary";
                      const bg = "bg-primary/10 text-primary";
                      return (
                        <div key={item.name || idx} className="flex items-center gap-4 group">
                          <div className={`h-12 w-12 rounded-xl flex items-center justify-center shrink-0 transition-colors ${bg}`}>
                            <Icon className="h-6 w-6" strokeWidth={1.5} />
                          </div>
                          <div>
                            <p className={`font-medium transition-colors ${glow}`}>{item.name}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-3">
                    {group.items?.map((item, idx) => {
                      const Icon = getIconComponent(item.icon);
                      const isPrimary = item.color === "primary";
                      return (
                        <div
                          key={item.name || idx}
                          className={`flex items-center gap-2 px-4 py-2.5 rounded-full border transition-all cursor-default ${
                            isPrimary 
                              ? "bg-primary/5 border-primary/20 hover:border-primary/50 hover:bg-primary/10 text-foreground" 
                              : "bg-primary/5 border-primary/20 hover:border-primary/50 hover:bg-primary/10 text-foreground"
                          }`}
                        >
                          <Icon className="h-4 w-4 text-primary" strokeWidth={2} />
                          <span className="text-sm font-medium">{item.name}</span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;

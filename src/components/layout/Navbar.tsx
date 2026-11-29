import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { Moon, Sun, Menu, X, FileText } from "lucide-react";
import { useTheme } from "@/hooks/theme-context";
import { usePersonalInfo } from "@/hooks/use-portfolio-data";
import { cn } from "@/utils/cn";

const sections = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

/**
 * Global Navigation Bar component providing light/dark mode triggers,
 * mobile responsive overlay menus, and scroll spy highlights on home paths.
 * 
 * @component
 */
const Navbar = () => {
  const { theme, toggle } = useTheme();
  const { data } = usePersonalInfo();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const onHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      if (!onHome) return;
      const offsets = sections.map((s) => {
        const el = document.getElementById(s.id);
        return { id: s.id, top: el ? el.getBoundingClientRect().top : Infinity };
      });
      const current = offsets
        .filter((o) => o.top < 120)
        .sort((a, b) => b.top - a.top)[0];
      setActive(current?.id || "");
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [onHome]);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        scrolled ? "glass py-1" : "bg-transparent py-2"
      )}
    >
      <div className="container flex items-center justify-between h-14">
        <Link to="/" className="flex items-center gap-2.5 group">
          <span className="inline-flex items-center justify-center h-8 w-8 rounded-xl bg-foreground text-background font-semibold text-xs transition-transform group-hover:scale-105">
            MM
          </span>
          <span className="hidden sm:inline font-medium text-sm tracking-tight">Mohamed Medhat</span>
        </Link>

        {onHome && (
          <nav className="hidden md:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
            {sections.map((s) => (
              <button
                key={s.id}
                onClick={() => go(s.id)}
                className={cn(
                  "relative px-3.5 py-1.5 text-sm font-medium rounded-full transition-all",
                  active === s.id
                    ? "text-foreground bg-muted"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {s.label}
              </button>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-2">
          {data?.cv_url && data.cv_url !== "#" && (
            <a
              href={data.cv_url}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-medium rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors border border-primary/20 mr-1"
            >
              <FileText className="h-3.5 w-3.5" />
              Resume
            </a>
          )}
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="h-9 w-9 inline-flex items-center justify-center rounded-md hover:bg-muted transition-colors"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          {onHome && (
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="md:hidden h-9 w-9 inline-flex items-center justify-center rounded-md hover:bg-muted"
            >
              <Menu className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm md:hidden"
            onClick={() => setOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25 }}
              className="absolute right-0 top-0 h-full w-72 bg-card border-l border-border p-6 flex flex-col gap-2 shadow-card"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <span className="font-display font-bold">Menu</span>
                <button onClick={() => setOpen(false)} className="h-9 w-9 rounded-md hover:bg-muted inline-flex items-center justify-center">
                  <X className="h-5 w-5" />
                </button>
              </div>
              {sections.map((s) => (
                <button
                  key={s.id}
                  onClick={() => go(s.id)}
                  className="text-left px-3 py-3 rounded-md hover:bg-muted font-medium"
                >
                  {s.label}
                </button>
              ))}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;

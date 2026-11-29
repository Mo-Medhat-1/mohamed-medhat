import { useEffect, useState } from "react";

/**
 * ScrollProgress bar component mounted at the top of the viewport.
 * Dynamically computes scroll offsets and displays visual completion indicator.
 * 
 * @component
 */
const ScrollProgress = () => {
  const [w, setW] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      setW(total > 0 ? (h.scrollTop / total) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="fixed top-0 inset-x-0 h-0.5 z-[60] bg-transparent">
      <div className="h-full bg-primary transition-[width] duration-150" style={{ width: `${w}%` }} />
    </div>
  );
};

export default ScrollProgress;

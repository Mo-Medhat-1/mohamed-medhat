import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/hooks/use-theme";
import { useTheme } from "@/hooks/theme-context";
import Navbar from "@/components/layout/Navbar";
import ScrollProgress from "@/components/layout/ScrollProgress";
import { MotionConfig } from "framer-motion";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

const AppShell = () => {
  const { theme } = useTheme();
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollProgress />
        <Navbar />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Toaster theme={theme} position="bottom-right" richColors />
      </BrowserRouter>
    </MotionConfig>
  );
};

const App = () => (
  <HelmetProvider>
    <ThemeProvider>
      <AppShell />
    </ThemeProvider>
  </HelmetProvider>
);

export default App;

import { Helmet } from "react-helmet-async";
import Hero from "@/components/portfolio/Hero";
import About from "@/components/portfolio/About";
import Skills from "@/components/portfolio/Skills";
import Experience from "@/components/portfolio/Experience";
import Volunteer from "@/components/portfolio/Volunteer";
import Projects from "@/components/portfolio/Projects";
import Education from "@/components/portfolio/Education";
import Certifications from "@/components/portfolio/Certifications";
import Contact from "@/components/portfolio/Contact";
import Footer from "@/components/layout/Footer";
import { usePersonalInfo } from "@/hooks/use-portfolio-data";

/**
 * Main index homepage view compiling metadata head queries and mounting all sections.
 * 
 * @component
 */
const Index = () => {
  const { data } = usePersonalInfo();
  const origin = typeof window !== "undefined" ? window.location.origin : "https://mo-medhat.vercel.app";
  const ogImage = data?.profile_image_url
    ? data.profile_image_url.startsWith("http")
      ? data.profile_image_url
      : `${origin}${data.profile_image_url}`
    : undefined;
  return (
    <>
      <Helmet>
        <title>{data?.name ? `${data.name} — ${data.tagline}` : "Mohamed Medhat Soliman — Portfolio"}</title>
        <meta name="description" content={data?.about?.slice(0, 160) || "Data Analyst & AI Engineer turning data into actionable insights."} />
        <meta property="og:title" content={data?.name || "Mohamed Medhat Soliman"} />
        <meta property="og:description" content={data?.tagline || ""} />
        {ogImage && <meta property="og:image" content={ogImage} />}
        <link rel="canonical" href={origin} />
      </Helmet>
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Education />
        <Certifications />
        <Volunteer />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default Index;

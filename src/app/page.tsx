import { Navbar } from "@/components/layout/Navbar";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { About } from "@/components/sections/About";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { CustomCursor } from "@/components/ui/CustomCursor";

export default function Home() {
  return <SmoothScroll><Navbar /><main id="main-content" tabIndex={-1}><Hero /><About /><Projects /><Skills /><Certifications /></main><Contact /><CustomCursor /></SmoothScroll>;
}

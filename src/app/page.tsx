import About from "@/components/About";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import ThemeToggle from "@/components/ThemeToggle";
import { ArrowUp, Download } from "@/components/icons";

export default function Home() {
  return (
    <div className="page">
      <div className="tools">
        <ThemeToggle />
        {/* 파일은 npm run pdf가 만든다 */}
        <a
          href="/resume.pdf"
          download="김종연_이력서.pdf"
          className="tool"
          aria-label="이력서 PDF 내려받기"
          title="PDF 내려받기"
        >
          <Download />
        </a>
      </div>
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
      </main>
      <Footer />
      <div className="to-top">
        <a href="#" aria-label="맨 위로">
          <ArrowUp className="size-5 text-accent" />
        </a>
      </div>
    </div>
  );
}

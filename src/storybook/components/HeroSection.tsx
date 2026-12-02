import Image from "next/image";
import { SketchButton } from "@/components/ui/SketchButton";
import cottage from "../../../public/cottage-hero-storybook.webp";

export function HeroSection() {
  return (
    <section className="container hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title">
          Hey, I’m
          <br />
          <span className="hero-name">Vivanna Mo</span>
          <span className="hero-bang">!</span>
        </h1>
        <p>[A short introduction about you and the work you do.]</p>
        <SketchButton href="#selected-works">
          Explore my work
          <span aria-hidden="true">↓</span>
        </SketchButton>
      </div>
      <Image
        className="hero-art"
        src={cottage}
        alt="An illustrated cottage and blue mailbox beneath a golden autumn tree"
        sizes="(min-width: 1100px) 590px, (min-width: 768px) 53vw, calc(100vw - 48px)"
        preload
      />
    </section>
  );
}

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

import TitleHeader from "../components/TitleHeader";
import { techStackImgs } from "../constants";

gsap.registerPlugin(ScrollTrigger);

const TechStack = () => {
  // Animate the tech cards in the skills section
  useGSAP(() => {
    const cards = document.querySelectorAll(".tech-card");
    
    cards.forEach((card, index) => {
      gsap.fromTo(
        card,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          delay: index * 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top bottom-=100",
            toggleActions: "play none none reverse"
          }
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  });

  return (
    <section id="skills" className="py-16">
      <div className="container mx-auto px-4 md:px-10">
        <TitleHeader
          title="How I Can Contribute & My Key Skills"
          sub="🤝 What I Bring to the Table"
        />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-10">
          {techStackImgs.map((techStackIcon, index) => (
            <div
              key={techStackIcon.name}
              className="card-border tech-card overflow-hidden group rounded-lg h-[140px] bg-zinc-900/50 backdrop-blur-sm"
            >
              <div className="tech-card-animated-bg" />
              <div className="tech-card-content p-4 flex flex-col items-center justify-center h-full">
                <div className="tech-icon-wrapper h-16 flex items-center justify-center">
                  <img 
                    src={techStackIcon.imgPath} 
                    alt={techStackIcon.name}
                    className="w-12 h-12 object-contain"
                  />
                </div>
                <div className="mt-2 text-center">
                  <p className="text-white text-sm font-medium">{techStackIcon.name}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;

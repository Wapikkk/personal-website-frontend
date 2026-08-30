"use client";

import Link from 'next/link';
import { useSnapScroll } from '@/src/hooks/useSnapScroll';
import { projectsData } from '@/src/constants/projectsData';
import ProjectCard from '@/src/components/ui/ProjectCard';

export default function Projects() {
  const { scrollRef, handleScroll } = useSnapScroll(2, 244);
  return (
    <section id="projects" className="py-24 px-4 md:px-8 w-full max-w-7xl mx-auto scroll-mt-24">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
        
        <div className="w-full lg:w-1/2 flex flex-col items-start">
          <h2 className="text-5xl md:text-7xl font-extrabold text-white mb-6 uppercase tracking-tight">
            Projects<span className="text-[#F26522]">.</span>
          </h2>
          <p className="text-zinc-400 text-base leading-relaxed mb-10 max-w-md">
            A curated selection of my works, ranging from scalable web applications to embedded hardware telemetry.
          </p>
          
          <Link href="/projects" className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-zinc-200 transition-all">
            Learn More Projects
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>

        <div className="w-full lg:w-1/2 relative">
          
          <div className="absolute -right-4 lg:-right-8 top-1/2 -translate-y-1/2 flex flex-col items-center gap-6 animate-pulse z-10">
            <button 
              onClick={() => handleScroll('up')}
              className="text-zinc-500 hover:text-[#F26522] transition-colors focus:outline-none"
              aria-label="Scroll Up"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
              </svg>
            </button>
            
            <button 
              onClick={() => handleScroll('down')}
              className="text-zinc-500 hover:text-[#F26522] transition-colors focus:outline-none"
              aria-label="Scroll Down"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            </button>
          </div>

          <div 
            ref={scrollRef}
            className="h-100 overflow-y-auto snap-y snap-mandatory custom-scrollbar flex flex-col gap-6 overscroll-none pr-4"
          >
            <div className="shrink-0 h-22.5"></div>

            {projectsData.map((project) => (
              <ProjectCard
                key={project.id} 
                title={project.title} 
                category={project.category} 
                image={project.image} 
                link={project.link}
              />
            ))}

            <div className="shrink-0 h-22.5"></div>
          </div>

        </div>
      </div>
    </section>
  );
}
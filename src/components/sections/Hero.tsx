"use client";

import { useTypingEffect } from '@/src/hooks/useTyipingEffect'; 

const FIRST_LINE = "I am Fullstack ";
const SECOND_LINE = "Software Engineer";

export default function Hero() {
  const text = useTypingEffect(FIRST_LINE + SECOND_LINE, 100);

  const firstLine = text.slice(0, FIRST_LINE.length);
  const secondLine = text.slice(FIRST_LINE.length);

  return (
    <section id="home" className="scroll-mt-24 pt-10 pb-16 lg:pt-24 lg:pb-32 px-4 md:px-8 w-full max-w-7xl mx-auto flex items-center min-h-[85vh]">
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight flex flex-col items-center lg:items-start min-h-[2.75em] mb-4">
            
                <div className="text-foreground">
                    {firstLine}
                    {text.length < FIRST_LINE.length && <span className="animate-pulse font-light">|</span>}
                </div>
                
                <div className="bg-linear-to-r from-orange-400 via-pink-500 to-purple-500 bg-clip-text text-transparent pb-3 whitespace-nowrap">
                    {secondLine}
                    {text.length >= FIRST_LINE.length && <span className="text-foreground animate-pulse font-light ml-1 inline-block">|</span>}
                </div>
            
            </h1>

            <p className="max-w-xl text-muted text-base md:text-lg mb-10 leading-relaxed">
                I am an Informatics Engineering student and full-stack software engineer. My expertise 
                lies in crafting robust cross-platform applications and scalable backend architectures.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4">
                <a href="#contact" className="btn-swipe px-8 py-3 border border-foreground text-foreground font-semibold rounded-full">
                    Contact Me
                </a>
            </div>
        </div>

        <div className="flex justify-center lg:justify-end order-1 lg:order-2 w-full">
          <div className="w-48 h-64 sm:w-64 sm:h-96 lg:w-72 lg:h-112 rounded-[200px] bg-linear-to-b from-orange-400 to-purple-500 p-1 shadow-2xl">
            <div className="w-full h-full bg-surface rounded-[200px] overflow-hidden relative flex items-center justify-center text-muted text-sm">
               [Image Placeholder]
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
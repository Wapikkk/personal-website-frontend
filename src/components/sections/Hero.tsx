"use client";

import Link from 'next/link';
import { useTypingEffect } from '@/src/hooks/useTyipingEffect'; 

export default function Hero() {
  const text = useTypingEffect("Iam Fullstack Software Engineer", 100);

  const firstLine = text.slice(0, 14);
  const secondLine = text.slice(14);

  return (
    <section className="pt-24 pb-32 px-4 md:px-8 w-full max-w-7xl mx-auto flex items-center min-h-[85vh]">
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8 items-center">
        <div className="flex flex-col items-center md:items-start text-center md:text-left order-2 md:order-1">
            
            <h1 className="text-5xl md:text-5xl lg:text-7xl font-extrabold tracking-tight flex flex-col items-center md:items-start h-30 md:h-35 lg:h-45">
            
                <div className="text-white">
                    {firstLine}
                    {text.length < 14 && <span className="animate-pulse font-light">|</span>}
                </div>
                
                <div className="bg-linear-to-r from-orange-400 via-pink-500 to-purple-500 bg-clip-text text-transparent pb-3 whitespace-nowrap">
                    {secondLine}
                    {text.length >= 14 && <span className="text-white animate-pulse font-light ml-1 inline-block">|</span>}
                </div>
            
            </h1>

            <p className="max-w-xl text-zinc-400 text-base md:text-lg mb-10 leading-relaxed">
                I am an Informatics Engineering student and full-stack software engineer. My expertise 
                lies in crafting robust cross-platform applications and scalable backend architectures.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4">
                <Link  href="/cv.pdf" className="px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-zinc-200 transition-all">
                    Download CV
                </Link>
                <Link href="#contact" className="px-8 py-3 bg-transparent border border-white text-white font-semibold rounded-full hover:bg-white/10 transition-all">
                    Contact Me
                </Link>
            </div>
        </div>

        <div className="flex justify-center md:justify-end order-1 md:order-2 w-full">
          <div className="w-64 h-96 md:w-72 md:h-112 rounded-[200px] bg-linear-to-b from-orange-400 to-purple-500 p-1 shadow-2xl">
            <div className="w-full h-full bg-zinc-900 rounded-[200px] overflow-hidden relative flex items-center justify-center text-zinc-500 text-sm">
               [Image Placeholder]
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
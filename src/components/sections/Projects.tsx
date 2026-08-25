"use client";

import Image from 'next/image';
import Link from 'next/link';

export default function Projects(){
    return(
        <section id="projects" className="py-4 px-4 w-full scroll-mt-24">
            <div className="max-w-4xl mx-auto">
                <div className="mb-6">
                    <h3 className="text-center text-sm font-bold tracking-[0.2em] text-zinc-400 uppercase mb-6">
                        Interest With
                    </h3>
                    
                    <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
                        <div className="w-12 h-12 bg-zinc-800 rounded-md flex items-center justify-center text-xs text-white">JS</div>
                        <div className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center text-xs text-white">Next</div>
                        <div className="w-12 h-12 bg-zinc-800 rounded-md flex items-center justify-center text-xs text-white">HTML</div>
                        <div className="w-12 h-12 bg-zinc-800 rounded-md flex items-center justify-center text-xs text-white">CSS</div>
                        <div className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center text-xs text-white">React</div>
                    </div>
                </div>

                <h2 className="text-4xl md:text-5xl font-black text-[#F26522] text-center mb-16 tracking-tight">
                    PROJECTS
                </h2>

                <div className="max-w-[850px] mx-auto">
                    {/* place-items-center akan memastikan kartu berada persis di tengah jika layarnya diperbesar */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 place-items-center">
                        
                        {/* --- Kartu Proyek 1 --- */}
                        {/* PERUBAHAN 2: Mengunci ukuran persis seperti Figma (w-[390px] h-[301px]) dan memakai flex-col */}
                        <Link href="#" className="group flex flex-col w-full max-w-[390px] h-[301px] rounded-3xl overflow-hidden bg-[#222222] transition-transform duration-300 hover:-translate-y-2">
                            
                            {/* Area Gambar (Thumbnail) - Tinggi diatur ke 210px agar proporsinya persis desain */}
                            <div className="relative h-[210px] w-full bg-zinc-900 overflow-hidden shrink-0">
                                <div className="absolute inset-0 flex items-center justify-center text-zinc-600 text-sm">
                                    [Gambar Power of HTML]
                                </div>
                            </div>
                            
                            {/* Area Box Teks - flex-1 akan otomatis mengisi sisa tinggi dari 301px */}
                            <div className="flex-1 px-7 py-4 flex items-center justify-between">
                                <div>
                                    <p className="text-[10px] font-bold text-zinc-400 mb-1 tracking-widest uppercase">
                                        CLICK HERE TO VISIT
                                    </p>
                                    <h3 className="text-xl font-bold text-white group-hover:text-[#F26522] transition-colors">
                                        HTML TUTORIAL
                                    </h3>
                                </div>
                            
                                <div className="text-zinc-400 group-hover:text-white transition-colors">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                                    </svg>
                                </div>
                            </div>
                        </Link>

                        {/* --- Kartu Proyek 2 --- */}
                        <Link href="#" className="group flex flex-col w-full max-w-[390px] h-[301px] rounded-3xl overflow-hidden bg-[#222222] transition-transform duration-300 hover:-translate-y-2">
                            
                            <div className="relative h-[210px] w-full bg-zinc-900 overflow-hidden shrink-0">
                                <div className="absolute inset-0 flex items-center justify-center text-zinc-600 text-sm">
                                    [Gambar Unlock CSS Magic]
                                </div>
                            </div>
                            
                            <div className="flex-1 px-7 py-4 flex items-center justify-between">
                                <div>
                                    <p className="text-[10px] font-bold text-zinc-400 mb-1 tracking-widest uppercase">
                                        CLICK HERE TO VISIT
                                    </p>
                                    <h3 className="text-xl font-bold text-white group-hover:text-[#F26522] transition-colors">
                                        CSS TUTORIAL
                                    </h3>
                                </div>
                                
                                <div className="text-zinc-400 group-hover:text-white transition-colors">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                                    </svg>
                                </div>
                            </div>
                        </Link>

                    </div>
                </div>
            </div>
        </section>
    );
}
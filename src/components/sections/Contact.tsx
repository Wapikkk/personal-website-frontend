import { socialLinks } from '@/src/constants/socialLinks';

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-4 md:px-8 w-full max-w-7xl mx-auto scroll-mt-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-8 items-center">
            
            <div className="flex flex-col items-start">
            
                <h2 className="text-5xl md:text-7xl font-extrabold text-white mb-8 flex items-center whitespace-nowrap">
                    Get In Touch
                    <span className="text-white animate-pulse font-light ml-2 inline-block">|</span>
                </h2>

                <p className="text-zinc-400 text-base md:text-lg mb-8 max-w-md leading-relaxed">
                    Feel free to contact me if you have any questions or just want to say hi.
                </p>

                <a href="mailto:waffiqw999@gmail.com" className="text-zinc-300 hover:text-white font-medium mb-10 transition-colors">
                    waffiqw999@gmail.com
                </a>

                <div className="flex items-center gap-4">
                    {socialLinks.map((social) => (
                        <a 
                            key={social.name}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-11 h-11 rounded-full bg-[#3f3f46] flex items-center justify-center text-white hover:bg-[#F26522] transition-colors"
                            aria-label={social.name}
                        >
                            {social.icon}
                        </a>
                    ))}
                </div>
            </div>

            <div className="w-full h-full flex justify-center md:justify-end">
                <div className="w-full max-w-md h-100 bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-500 overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-500">
                    [Gambar Workspace Anda]
                </div>
            </div>
            
        </div>
    </section>
  );
}
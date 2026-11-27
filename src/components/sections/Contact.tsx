import { socialLinks } from '@/src/constants/socialLinks';

export default function Contact() {
  return (
    <section id="contact" className="py-16 lg:py-24 px-4 md:px-8 w-full max-w-7xl mx-auto scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            
            <div className="flex flex-col items-start">
            
                <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-foreground mb-8 flex items-center whitespace-nowrap">
                    Get In Touch
                    <span className="text-foreground animate-pulse font-light ml-2 inline-block">|</span>
                </h2>

                <p className="text-muted text-base md:text-lg mb-8 max-w-md leading-relaxed">
                    Feel free to contact me if you have any questions or just want to say hi.
                </p>

                <a href="mailto:waffiqw999@gmail.com" className="text-foreground hover:text-accent font-medium mb-10 transition-colors">
                    waffiqw999@gmail.com
                </a>

                <div className="flex items-center gap-4">
                    {socialLinks.map((social) => (
                        <a 
                            key={social.name}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-swipe w-11 h-11 rounded-full bg-surface-strong flex items-center justify-center text-foreground"
                            aria-label={social.name}
                        >
                            {social.icon}
                        </a>
                    ))}
                </div>
            </div>

            <div className="w-full h-full flex justify-center lg:justify-end">
                <div className="w-full lg:max-w-md h-64 sm:h-80 lg:h-100 bg-surface border border-line flex items-center justify-center text-muted overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-500">
                    [Gambar Workspace Anda]
                </div>
            </div>
            
        </div>
    </section>
  );
}
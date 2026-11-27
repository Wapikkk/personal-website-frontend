import Link from 'next/link';

type ProjectCardProps = {
    title: string;
    category: string;
    image: string;
    link: string;
};

export default function ProjectCard({ title, category, image, link}: ProjectCardProps) {
    return (
        <Link 
        href={link} 
        className="snap-center group flex flex-col sm:flex-row w-full bg-surface rounded-3xl overflow-hidden hover:-translate-y-1 transition-transform duration-300 border border-line hover:border-accent shrink-0 h-55"
        >
        <div className="w-full sm:w-60 h-28 sm:h-full bg-surface-strong relative shrink-0">
            <div className="absolute inset-0 flex items-center justify-center text-muted text-xs font-mono">
                {image}
            </div>
        </div>
        
        <div className="flex-1 p-4 sm:p-8 flex flex-col justify-center relative">
            <p className="text-[10px] font-bold text-muted mb-2 tracking-widest uppercase">
                {category}
            </p>
            <h3 className="text-xl sm:text-2xl font-bold text-foreground group-hover:text-accent transition-colors sm:mb-4 pr-8">
                {title}
            </h3>
            
            <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-8 text-muted group-hover:text-accent transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                </svg>
            </div>
        </div>
        </Link>
    );
}
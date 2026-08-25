import Link from 'next/link';

export default function Navbar() {
    return(
        <header className="sticky top-0 z-50 w-full bg-[#222222] shadow-sm">
            <nav className="relative w-full py-6 px-8 md:px-12 flex items-center max-w-7xl mx-auto">
                {/* <div className="text-2xl font-bold text-white tracking-tighter">
                    <span className="italic font-serif">WM</span>
                </div> */}

                <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center gap-8 text-sm font-medium text-zinc-300">
                    <Link href="/" className="text-white hover:text-zinc-300 transition-colors">Home</Link>
                    <Link href="#projects" className="hover:text-white transition-colors">Projects</Link>
                    <Link href="#experience" className="hover:text-white transition-colors">Experience</Link>
                    <Link href="#contact" className="hover:text-white transition-colors">Contact</Link>
                </div>
            </nav>
        </header>
    );
}
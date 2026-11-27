import ThemeToggle from '@/src/components/ui/ThemeToggle';

const links = [
    { label: 'Home', href: '#home' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 w-full bg-header border-b border-line">
            <nav className="relative w-full py-5 px-4 md:px-12 flex items-center justify-center max-w-7xl mx-auto">

                <div className="flex items-center gap-5 md:gap-8 text-sm font-medium text-muted">
                    {links.map((link) => (
                        <a key={link.href} href={link.href} className="hover:text-accent transition-colors">
                            {link.label}
                        </a>
                    ))}
                </div>

                <div className="absolute right-4 md:right-12">
                    <ThemeToggle />
                </div>
            </nav>
        </header>
    );
}

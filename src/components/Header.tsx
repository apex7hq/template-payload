'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
import { Sun, Moon } from 'lucide-react';
import Image from 'next/image';

// Template Configuration - Customize these values
const SITE_NAME = 'Your Brand';
const LOGO_PATH = '/logo.png';
const NAV_LINKS = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/#about' },
    { name: 'Services', href: '/#services' },
    { name: 'Projects', href: '/projects' },
    { name: 'Contact', href: '/contact' },
];

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setMounted(true);
    }, []);


    // Prevent body scroll when menu is open
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isMenuOpen]);

    const navLinks = NAV_LINKS;

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 bg-bg-light/80 backdrop-blur-md `}
        >
            <nav className="container mx-auto px-6 py-4 flex items-center justify-between relative z-[101]">
                {/* Logo & Brand Name */}
                <Link
                    href="/"
                    className="flex-shrink-0 flex items-center gap-2"
                    onClick={() => setIsMenuOpen(false)}
                >
                    <Image src={LOGO_PATH} alt="Logo" width={40} height={40} className="w-10 h-10 md:w-12 md:h-12" />
                    <span className="hidden sm:inline text-lg font-bold text-title-color">{SITE_NAME}</span>
                </Link>

                {/* Right Side Actions */}
                <div className="flex items-center gap-4 md:gap-8">
                    {/* Desktop Navigation */}
                    <ul className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <Link
                                    href={link.href}
                                    className="text-text-muted hover:text-title-color font-medium transition-colors duration-200 relative group text-sm uppercase tracking-wide"
                                >
                                    {link.name}
                                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-title-color transition-all duration-300 group-hover:w-full" />
                                </Link>
                            </li>
                        ))}
                    </ul>

                    {/* Theme Toggle */}
                    <button
                        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                        className="p-2 rounded-full hover:bg-bg-active/10 transition-colors duration-200"
                        aria-label="Toggle theme"
                    >
                        {mounted ? (
                            theme === 'dark' ? (
                                <Sun className="w-5 h-5 text-text-muted" />
                            ) : (
                                <Moon className="w-5 h-5 text-text-muted" />
                            )
                        ) : (
                            <span className="w-5 h-5 block" /> // placeholder
                        )}       </button>

                    {/* Hamburger Button */}
                    <button
                        onClick={toggleMenu}
                        className="md:hidden relative w-10 h-10 flex flex-col items-center justify-center focus:outline-none z-[102] text-text-muted"
                        aria-label="Toggle menu"
                    >
                        <span
                            className={`block w-6 h-0.5 bg-current rounded-full transition-all duration-300 ease-in-out ${isMenuOpen ? 'rotate-45 translate-y-1.5' : '-translate-y-1'
                                }`}
                        />
                        <span
                            className={`block w-6 h-0.5 bg-current rounded-full transition-all duration-300 ease-in-out ${isMenuOpen ? 'opacity-0' : 'opacity-100'
                                }`}
                        />
                        <span
                            className={`block w-6 h-0.5 bg-current rounded-full transition-all duration-300 ease-in-out ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : 'translate-y-1'
                                }`}
                        />
                    </button>
                </div>
            </nav>

            {/* Mobile Menu - Full Screen */}
            <div
                className={`fixed inset-0 bg-bg-light z-[100] md:hidden transition-all duration-500 ease-in-out overflow-hidden flex flex-col ${isMenuOpen
                    ? 'opacity-100 visible pointer-events-auto'
                    : 'opacity-0 invisible pointer-events-none'
                    }`}
                style={{ height: '100dvh' }}
            >
                <div className="flex flex-col items-center justify-center flex-1 space-y-8 w-full">
                    {navLinks.map((link, index) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsMenuOpen(false)}
                            className={`text-4xl font-bold text-text-main hover:text-text-muted transition-all duration-300 ${isMenuOpen
                                ? 'translate-y-0 opacity-100'
                                : 'translate-y-10 opacity-0'
                                }`}
                            style={{
                                transitionDelay: isMenuOpen ? `${150 + index * 75}ms` : '0ms',
                            }}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Mobile Menu Footer Decoration */}
                <div className="p-8 text-center text-text-muted text-sm opacity-50">
                    <p>© 2026 Creative Kitchen</p>
                </div>
            </div>
        </header>
    );
}

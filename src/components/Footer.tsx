'use client';

import Link from 'next/link';
import { Facebook, Instagram, Linkedin, Mail } from 'lucide-react';

// Template Configuration - Customize these values
const SITE_NAME = 'Your Brand';
const SITE_DESCRIPTION = 'Welcome to our website. Update this description and links to customize the footer.';
const CONTACT_EMAIL = 'hello@yourbrand.com';
const SOCIAL_LINKS = [
    { name: 'Facebook', icon: Facebook, url: 'https://facebook.com' },
    { name: 'Instagram', icon: Instagram, url: 'https://instagram.com' },
    { name: 'LinkedIn', icon: Linkedin, url: 'https://linkedin.com' },
];
const QUICK_LINKS = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/#about' },
    { name: 'Services', href: '/#services' },
    { name: 'Projects', href: '/projects' },
    { name: 'Contact', href: '/contact' },
];
const FOOTER_SECTIONS = [
    {
        title: 'Services',
        links: [
            { name: 'Service One', href: '/#services' },
            { name: 'Service Two', href: '/#services' },
            { name: 'Service Three', href: '/#services' },
            { name: 'Service Four', href: '/#services' },
        ]
    },
];

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-bg-light border-t border-border pt-16 pb-8 transition-colors duration-300">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand Info */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold text-title-color">{SITE_NAME}</h3>
                        <p className="text-text-muted leading-relaxed">
                            {SITE_DESCRIPTION}
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold mb-6 text-title-color">Quick Links</h4>
                        <ul className="space-y-4">
                            {QUICK_LINKS.map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-text-muted hover:text-title-color transition-colors">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services/Custom Section */}
                    {FOOTER_SECTIONS.map((section) => (
                        <div key={section.title}>
                            <h4 className="text-lg font-semibold mb-6 text-title-color">{section.title}</h4>
                            <ul className="space-y-4">
                                {section.links.map((link) => (
                                    <li key={link.name}>
                                        <Link href={link.href} className="text-text-muted hover:text-title-color transition-colors">
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    {/* Contact & Social */}
                    <div>
                        <h4 className="text-lg font-semibold mb-6 text-title-color">Connect</h4>
                        <div className="flex space-x-4 mb-6">
                            {SOCIAL_LINKS.map((social) => {
                                const IconComponent = social.icon;
                                return (
                                    <a
                                        key={social.name}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-10 h-10 rounded-full bg-bg-surface flex items-center justify-center text-text-muted hover:bg-button-bg hover:text-white transition-all duration-300"
                                        aria-label={social.name}
                                    >
                                        <IconComponent size={20} />
                                    </a>
                                );
                            })}
                            <a
                                href={`mailto:${CONTACT_EMAIL}`}
                                className="w-10 h-10 rounded-full bg-bg-surface flex items-center justify-center text-text-muted hover:bg-button-bg hover:text-white transition-all duration-300"
                                aria-label="Email"
                            >
                                <Mail size={20} />
                            </a>
                        </div>
                        <p className="text-foreground/70">
                            <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-foreground transition-colors">
                                {CONTACT_EMAIL}
                            </a>
                        </p>
                    </div>
                </div>

                <div className="border-t border-foreground/10 pt-8 text-center text-foreground/50 text-sm">
                    <p>&copy; {currentYear} {SITE_NAME}. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}

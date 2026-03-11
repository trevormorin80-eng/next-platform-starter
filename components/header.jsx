'use client';

import Link from 'next/link';
import { useState } from 'react';

const navItems = [
    { linkText: 'Home', href: '/' },
    { linkText: 'Services', href: '/services' },
    { linkText: 'About', href: '/about' },
    { linkText: 'Contact', href: '/contact' }
];

export function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
            <nav className="container-width flex items-center justify-between py-4">
                <Link href="/" className="flex items-center gap-3 no-underline">
                    <div className="w-10 h-10 bg-primary rounded-md flex items-center justify-center">
                        <span className="text-white font-bold text-lg" style={{ fontFamily: 'var(--font-serif)' }}>
                            TM
                        </span>
                    </div>
                    <div>
                        <span className="text-primary font-bold text-lg tracking-tight">T. Morin Finance</span>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <ul className="hidden md:flex items-center gap-1">
                    {navItems.map((item, index) => (
                        <li key={index}>
                            <Link
                                href={item.href}
                                className="px-4 py-2 text-sm font-medium text-text-medium no-underline hover:text-primary transition-colors rounded-md hover:bg-gray-50"
                            >
                                {item.linkText}
                            </Link>
                        </li>
                    ))}
                    <li className="ml-4">
                        <Link href="/contact" className="btn btn-primary btn-sm no-underline">
                            Free Consultation
                        </Link>
                    </li>
                </ul>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden p-2 text-text-medium"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label="Toggle menu"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {mobileMenuOpen ? (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        )}
                    </svg>
                </button>
            </nav>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden border-t border-gray-100 bg-white">
                    <div className="container-width py-4 flex flex-col gap-2">
                        {navItems.map((item, index) => (
                            <Link
                                key={index}
                                href={item.href}
                                className="px-4 py-2 text-sm font-medium text-text-medium no-underline hover:text-primary hover:bg-gray-50 rounded-md"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {item.linkText}
                            </Link>
                        ))}
                        <Link
                            href="/contact"
                            className="btn btn-primary btn-sm no-underline mt-2"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Free Consultation
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
}

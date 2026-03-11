import Link from 'next/link';

export function Footer() {
    return (
        <footer className="bg-primary text-white">
            <div className="container-width py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="md:col-span-1">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 bg-accent rounded-md flex items-center justify-center">
                                <span className="text-white font-bold text-lg" style={{ fontFamily: 'var(--font-serif)' }}>
                                    TM
                                </span>
                            </div>
                            <span className="font-bold text-lg">T. Morin Finance</span>
                        </div>
                        <p className="text-white/70 text-sm leading-relaxed">
                            Trusted accounting and financial consulting for businesses and individuals.
                        </p>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-accent mb-4">Services</h4>
                        <ul className="space-y-2 text-sm text-white/70">
                            <li><Link href="/services" className="no-underline hover:text-white transition-colors">Tax Planning</Link></li>
                            <li><Link href="/services" className="no-underline hover:text-white transition-colors">Bookkeeping</Link></li>
                            <li><Link href="/services" className="no-underline hover:text-white transition-colors">Financial Advisory</Link></li>
                            <li><Link href="/services" className="no-underline hover:text-white transition-colors">Business Consulting</Link></li>
                        </ul>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-accent mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-sm text-white/70">
                            <li><Link href="/about" className="no-underline hover:text-white transition-colors">About Us</Link></li>
                            <li><Link href="/services" className="no-underline hover:text-white transition-colors">Our Services</Link></li>
                            <li><Link href="/contact" className="no-underline hover:text-white transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-accent mb-4">Get in Touch</h4>
                        <ul className="space-y-3 text-sm text-white/70">
                            <li className="flex items-start gap-2">
                                <svg className="w-4 h-4 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                <span>info@tmorinfinance.com</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <svg className="w-4 h-4 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                <span>(555) 123-4567</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 mt-12 pt-8 text-center text-sm text-white/50">
                    <p>&copy; {new Date().getFullYear()} T. Morin Finance. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}

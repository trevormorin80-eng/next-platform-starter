import Link from 'next/link';

export const metadata = {
    title: 'About Us',
    description: 'Learn about T. Morin Finance — our mission, values, and the experienced team behind our accounting and financial consulting services.',
};

const values = [
    {
        title: 'Integrity',
        description: 'We uphold the highest ethical standards in everything we do. Your trust is the foundation of our business.',
        icon: (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
        )
    },
    {
        title: 'Excellence',
        description: 'We strive for excellence in every engagement, delivering thorough analysis and actionable recommendations.',
        icon: (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
        )
    },
    {
        title: 'Partnership',
        description: 'We see ourselves as an extension of your team, invested in your success as much as you are.',
        icon: (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
        )
    },
    {
        title: 'Innovation',
        description: 'We stay current with the latest financial strategies, tax laws, and technology to serve you better.',
        icon: (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
        )
    }
];

const team = [
    {
        name: 'T. Morin',
        role: 'Founder & Principal Consultant',
        bio: 'With over 15 years of experience in accounting and financial consulting, T. Morin founded the firm with a vision to make expert financial guidance accessible to businesses and individuals alike.'
    },
    {
        name: 'Professional Team',
        role: 'Financial Analysts & Accountants',
        bio: 'Our team of certified professionals brings diverse expertise across tax planning, audit, bookkeeping, and financial strategy to deliver comprehensive solutions.'
    }
];

export default function AboutPage() {
    return (
        <>
            {/* Page Header */}
            <section className="bg-primary text-white">
                <div className="container-width py-16 sm:py-20">
                    <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">About Us</p>
                    <h1 className="text-white mb-4 max-w-3xl">Built on trust, driven by expertise</h1>
                    <p className="text-white/80 text-lg max-w-2xl">
                        Get to know the people and principles behind T. Morin Finance —
                        your dedicated partner in financial success.
                    </p>
                </div>
            </section>

            {/* Our Story */}
            <section className="section-padding">
                <div className="container-width">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                        <div>
                            <h2 className="text-text-dark mb-6">Our Story</h2>
                            <p className="text-text-medium leading-relaxed mb-4">
                                T. Morin Finance was founded with a simple mission: to provide businesses and individuals
                                with the same caliber of financial guidance that was once reserved for large corporations.
                            </p>
                            <p className="text-text-medium leading-relaxed mb-4">
                                Over the years, we have grown from a solo practice into a trusted consulting firm serving
                                hundreds of clients across diverse industries. From startups navigating their first tax
                                season to established businesses planning for growth, we bring the same dedication and
                                attention to every engagement.
                            </p>
                            <p className="text-text-medium leading-relaxed">
                                Today, we continue to expand our services and expertise, always staying true to our
                                founding principle: your financial success is our success.
                            </p>
                        </div>
                        <div className="bg-surface rounded-lg p-8 lg:p-10">
                            <h3 className="text-text-dark mb-6">Our Mission</h3>
                            <p className="text-text-medium leading-relaxed mb-6">
                                To empower our clients with clear financial insights, proactive strategies, and
                                dependable support — enabling them to make confident decisions and achieve their goals.
                            </p>
                            <div className="border-t border-gray-200 pt-6">
                                <h3 className="text-text-dark mb-4">Our Vision</h3>
                                <p className="text-text-medium leading-relaxed">
                                    To be the most trusted accounting and financial consulting firm for small and
                                    mid-sized businesses, known for our integrity, expertise, and client-first approach.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="section-padding bg-surface">
                <div className="container-width">
                    <div className="text-center mb-14">
                        <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Our Values</p>
                        <h2 className="text-text-dark">The principles that guide us</h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, index) => (
                            <div key={index} className="bg-white rounded-lg p-6 text-center">
                                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto mb-4">
                                    {value.icon}
                                </div>
                                <h3 className="text-lg text-text-dark mb-2">{value.title}</h3>
                                <p className="text-sm text-text-medium leading-relaxed">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="section-padding">
                <div className="container-width">
                    <div className="text-center mb-14">
                        <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Our Team</p>
                        <h2 className="text-text-dark">Meet the experts behind your finances</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {team.map((member, index) => (
                            <div key={index} className="border border-gray-100 rounded-lg p-8">
                                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4">
                                    <span className="text-white text-xl font-bold" style={{ fontFamily: 'var(--font-serif)' }}>
                                        {member.name.split(' ').map(n => n[0]).join('')}
                                    </span>
                                </div>
                                <h3 className="text-text-dark mb-1">{member.name}</h3>
                                <p className="text-accent text-sm font-medium mb-4">{member.role}</p>
                                <p className="text-text-medium text-sm leading-relaxed">{member.bio}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="bg-primary text-white">
                <div className="container-width py-16 sm:py-20 text-center">
                    <h2 className="text-white mb-4">Want to work with us?</h2>
                    <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8">
                        We would love to learn about your financial goals and explore how we can help.
                    </p>
                    <Link href="/contact" className="btn btn-accent btn-lg no-underline">
                        Get in Touch
                    </Link>
                </div>
            </section>
        </>
    );
}

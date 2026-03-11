import Link from 'next/link';

const services = [
    {
        title: 'Tax Planning & Preparation',
        description:
            'Strategic tax planning and meticulous preparation for individuals and businesses. We minimize your tax burden while ensuring full compliance.',
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2zM10 8.5a.5.5 0 11-1 0 .5.5 0 011 0zm5 5a.5.5 0 11-1 0 .5.5 0 011 0z" />
            </svg>
        )
    },
    {
        title: 'Bookkeeping & Accounting',
        description:
            'Comprehensive bookkeeping services that keep your financial records accurate, organized, and ready for decision-making at any time.',
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
        )
    },
    {
        title: 'Financial Advisory',
        description:
            'Data-driven financial guidance to help you make informed decisions about investments, retirement planning, and wealth management.',
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
        )
    },
    {
        title: 'Business Consulting',
        description:
            'Strategic consulting to optimize your business operations, improve profitability, and plan for sustainable growth.',
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
        )
    }
];

const stats = [
    { value: '15+', label: 'Years of Experience' },
    { value: '500+', label: 'Clients Served' },
    { value: '98%', label: 'Client Retention' },
    { value: '$50M+', label: 'Tax Savings Delivered' }
];

const testimonials = [
    {
        quote: "T. Morin Finance transformed our business finances. Their strategic tax planning saved us significantly, and their ongoing advisory has been invaluable to our growth.",
        name: 'Sarah Mitchell',
        title: 'CEO, Mitchell & Co.'
    },
    {
        quote: "Professional, thorough, and always available when we need them. They don't just do our books — they help us understand our numbers and make better decisions.",
        name: 'David Chen',
        title: 'Owner, Chen Properties'
    },
    {
        quote: "Working with this team gave me confidence in my financial future. Their retirement planning advice was exactly what I needed to feel secure.",
        name: 'Maria Rodriguez',
        title: 'Medical Professional'
    }
];

export default function Page() {
    return (
        <>
            {/* Hero Section */}
            <section className="bg-primary text-white">
                <div className="container-width py-20 sm:py-28 lg:py-32">
                    <div className="max-w-3xl">
                        <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-4">
                            Accounting & Financial Consulting
                        </p>
                        <h1 className="text-white mb-6">
                            Financial clarity for your business and personal goals
                        </h1>
                        <p className="text-lg sm:text-xl text-white/80 mb-8 leading-relaxed max-w-2xl">
                            We provide expert accounting, tax planning, and financial consulting services
                            that help you make confident decisions and achieve lasting financial success.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link href="/contact" className="btn btn-accent btn-lg no-underline">
                                Schedule a Free Consultation
                            </Link>
                            <Link href="/services" className="btn btn-outline-white btn-lg no-underline">
                                Explore Our Services
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Bar */}
            <section className="bg-surface border-b border-gray-200">
                <div className="container-width py-10">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {stats.map((stat, index) => (
                            <div key={index}>
                                <div className="text-3xl sm:text-4xl font-bold text-primary" style={{ fontFamily: 'var(--font-serif)' }}>
                                    {stat.value}
                                </div>
                                <div className="text-sm text-text-light mt-1">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="section-padding">
                <div className="container-width">
                    <div className="text-center mb-14">
                        <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">What We Offer</p>
                        <h2 className="text-text-dark mb-4">Comprehensive Financial Services</h2>
                        <p className="text-text-medium max-w-2xl mx-auto">
                            From day-to-day bookkeeping to long-term financial strategy, we provide the expertise
                            you need at every stage of your financial journey.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {services.map((service, index) => (
                            <div
                                key={index}
                                className="bg-white border border-gray-100 rounded-lg p-8 hover:shadow-lg transition-shadow"
                            >
                                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-5">
                                    {service.icon}
                                </div>
                                <h3 className="text-text-dark mb-3">{service.title}</h3>
                                <p className="text-text-medium leading-relaxed">{service.description}</p>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Link href="/services" className="btn btn-outline no-underline">
                            View All Services
                        </Link>
                    </div>
                </div>
            </section>

            {/* About Preview */}
            <section className="section-padding bg-surface">
                <div className="container-width">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                        <div>
                            <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Why Choose Us</p>
                            <h2 className="text-text-dark mb-6">A trusted partner in your financial success</h2>
                            <p className="text-text-medium leading-relaxed mb-6">
                                With over 15 years of experience in accounting and financial consulting,
                                T. Morin Finance has built a reputation for delivering personalized, results-driven
                                financial services. We take the time to understand your unique situation and craft
                                strategies that align with your goals.
                            </p>
                            <ul className="space-y-4 mb-8">
                                {[
                                    'Personalized strategies tailored to your needs',
                                    'Proactive approach to tax savings and compliance',
                                    'Transparent communication and regular reporting',
                                    'Dedicated team with deep industry expertise'
                                ].map((item, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <svg className="w-5 h-5 text-accent mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                        <span className="text-text-medium">{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <Link href="/about" className="btn btn-primary no-underline">
                                Learn More About Us
                            </Link>
                        </div>
                        <div className="bg-primary rounded-lg p-10 lg:p-12 text-white">
                            <h3 className="text-white text-2xl mb-6" style={{ fontFamily: 'var(--font-serif)' }}>
                                Our Commitment
                            </h3>
                            <p className="text-white/80 leading-relaxed mb-6">
                                We believe every client deserves the same level of attention and expertise,
                                regardless of the size of their business or portfolio. Our mission is to
                                simplify the complex world of finance so you can focus on what matters most.
                            </p>
                            <div className="border-t border-white/20 pt-6 space-y-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-sm font-bold">1</div>
                                    <span className="text-white/90">Understand your financial goals</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-sm font-bold">2</div>
                                    <span className="text-white/90">Develop a customized strategy</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-sm font-bold">3</div>
                                    <span className="text-white/90">Execute with precision and transparency</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="section-padding">
                <div className="container-width">
                    <div className="text-center mb-14">
                        <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Client Testimonials</p>
                        <h2 className="text-text-dark">What our clients say</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, index) => (
                            <div key={index} className="bg-surface rounded-lg p-8">
                                <svg className="w-8 h-8 text-accent/40 mb-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                                </svg>
                                <p className="text-text-medium leading-relaxed mb-6 italic">
                                    &ldquo;{testimonial.quote}&rdquo;
                                </p>
                                <div>
                                    <div className="font-semibold text-text-dark">{testimonial.name}</div>
                                    <div className="text-sm text-text-light">{testimonial.title}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-primary text-white">
                <div className="container-width py-16 sm:py-20 text-center">
                    <h2 className="text-white mb-4">Ready to take control of your finances?</h2>
                    <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8">
                        Schedule a free consultation and discover how our accounting and financial
                        consulting services can help you achieve your goals.
                    </p>
                    <Link href="/contact" className="btn btn-accent btn-lg no-underline">
                        Get Started Today
                    </Link>
                </div>
            </section>
        </>
    );
}

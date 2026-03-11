import Link from 'next/link';

export const metadata = {
    title: 'Services',
    description: 'Explore our comprehensive accounting and financial consulting services including tax planning, bookkeeping, financial advisory, and business consulting.',
};

const services = [
    {
        title: 'Tax Planning & Preparation',
        description: 'Our tax professionals develop customized strategies to minimize your tax liability while maintaining full compliance with all regulations.',
        features: [
            'Individual and business tax return preparation',
            'Year-round tax planning and strategy',
            'IRS representation and audit support',
            'Multi-state tax compliance',
            'Tax-efficient retirement planning',
            'Estate and gift tax planning'
        ],
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2zM10 8.5a.5.5 0 11-1 0 .5.5 0 011 0zm5 5a.5.5 0 11-1 0 .5.5 0 011 0z" />
            </svg>
        )
    },
    {
        title: 'Bookkeeping & Accounting',
        description: 'Keep your financial records accurate and up-to-date with our comprehensive bookkeeping services, giving you real-time visibility into your business performance.',
        features: [
            'Monthly bookkeeping and reconciliation',
            'Accounts payable and receivable management',
            'Financial statement preparation',
            'Payroll processing and compliance',
            'Cloud accounting setup and training',
            'Chart of accounts optimization'
        ],
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
        )
    },
    {
        title: 'Financial Advisory',
        description: 'Make informed financial decisions with our data-driven advisory services. We help you plan for the future with confidence and clarity.',
        features: [
            'Cash flow analysis and forecasting',
            'Investment analysis and guidance',
            'Retirement planning strategies',
            'Risk assessment and management',
            'Financial goal setting and tracking',
            'Debt management and optimization'
        ],
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
        )
    },
    {
        title: 'Business Consulting',
        description: 'Strategic consulting that helps you optimize operations, improve profitability, and position your business for sustainable long-term growth.',
        features: [
            'Business formation and structuring',
            'Profitability analysis and improvement',
            'Budgeting and financial planning',
            'Mergers and acquisitions support',
            'Operational efficiency reviews',
            'Growth strategy development'
        ],
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
        )
    },
    {
        title: 'Audit & Assurance',
        description: 'Independent audit and assurance services that provide stakeholders with confidence in your financial reporting.',
        features: [
            'Financial statement audits',
            'Internal audit services',
            'Compliance audits',
            'Agreed-upon procedures',
            'Internal controls review',
            'Fraud risk assessment'
        ],
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
        )
    },
    {
        title: 'Nonprofit Accounting',
        description: 'Specialized accounting services designed for nonprofit organizations, ensuring compliance and transparent financial stewardship.',
        features: [
            'Fund accounting and reporting',
            'Grant management and compliance',
            'Form 990 preparation',
            'Board financial reporting',
            'Donor management support',
            'Budget development and monitoring'
        ],
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
        )
    }
];

export default function ServicesPage() {
    return (
        <>
            {/* Page Header */}
            <section className="bg-primary text-white">
                <div className="container-width py-16 sm:py-20">
                    <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Our Services</p>
                    <h1 className="text-white mb-4 max-w-3xl">Comprehensive financial solutions tailored to you</h1>
                    <p className="text-white/80 text-lg max-w-2xl">
                        Whether you need help with taxes, bookkeeping, or long-term financial planning,
                        we have the expertise to guide you every step of the way.
                    </p>
                </div>
            </section>

            {/* Services List */}
            <section className="section-padding">
                <div className="container-width">
                    <div className="space-y-12">
                        {services.map((service, index) => (
                            <div
                                key={index}
                                className="border border-gray-100 rounded-lg p-8 lg:p-10 hover:shadow-lg transition-shadow"
                            >
                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                    <div className="lg:col-span-1">
                                        <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-4">
                                            {service.icon}
                                        </div>
                                        <h3 className="text-text-dark mb-3">{service.title}</h3>
                                        <p className="text-text-medium leading-relaxed">{service.description}</p>
                                    </div>
                                    <div className="lg:col-span-2">
                                        <h4 className="text-text-dark mb-4">What&apos;s Included</h4>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                            {service.features.map((feature, fIndex) => (
                                                <div key={fIndex} className="flex items-start gap-2">
                                                    <svg className="w-5 h-5 text-accent mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                    </svg>
                                                    <span className="text-text-medium text-sm">{feature}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="bg-surface">
                <div className="container-width py-16 sm:py-20 text-center">
                    <h2 className="text-text-dark mb-4">Not sure which service you need?</h2>
                    <p className="text-text-medium text-lg max-w-2xl mx-auto mb-8">
                        Schedule a free consultation and we will help you identify the right solutions for your financial situation.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link href="/contact" className="btn btn-primary btn-lg no-underline">
                            Schedule a Free Consultation
                        </Link>
                        <Link href="/about" className="btn btn-outline btn-lg no-underline">
                            Learn About Our Team
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}

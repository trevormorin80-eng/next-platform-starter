import Link from 'next/link';
import { ContactForm } from '../../components/contact-form';

export const metadata = {
    title: 'Contact',
    description: 'Get in touch with T. Morin Finance. Schedule a free consultation to discuss your accounting and financial consulting needs.',
};

const contactMethods = [
    {
        title: 'Email Us',
        detail: 'info@tmorinfinance.com',
        description: 'Send us a message anytime and we will respond within one business day.',
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
        )
    },
    {
        title: 'Call Us',
        detail: '(555) 123-4567',
        description: 'Available Monday through Friday, 9:00 AM to 5:00 PM.',
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
        )
    },
    {
        title: 'Visit Us',
        detail: 'By Appointment',
        description: 'Schedule a meeting and we will provide our office location details.',
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        )
    }
];

export default function ContactPage() {
    return (
        <>
            {/* Page Header */}
            <section className="bg-primary text-white">
                <div className="container-width py-16 sm:py-20">
                    <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Contact Us</p>
                    <h1 className="text-white mb-4 max-w-3xl">Let&apos;s start the conversation</h1>
                    <p className="text-white/80 text-lg max-w-2xl">
                        Ready to take the next step? Reach out for a free consultation and discover how
                        we can help with your accounting and financial needs.
                    </p>
                </div>
            </section>

            {/* Contact Methods */}
            <section className="bg-surface border-b border-gray-200">
                <div className="container-width py-12">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {contactMethods.map((method, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary shrink-0">
                                    {method.icon}
                                </div>
                                <div>
                                    <h3 className="text-lg text-text-dark mb-1">{method.title}</h3>
                                    <p className="text-primary font-medium text-sm mb-1">{method.detail}</p>
                                    <p className="text-text-light text-sm">{method.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Form */}
            <section className="section-padding">
                <div className="container-width">
                    <div className="max-w-2xl mx-auto">
                        <div className="text-center mb-10">
                            <h2 className="text-text-dark mb-3">Send us a message</h2>
                            <p className="text-text-medium">
                                Fill out the form below and we will get back to you within one business day.
                            </p>
                        </div>
                        <ContactForm />
                    </div>
                </div>
            </section>
        </>
    );
}

'use client';

import { useState } from 'react';

export function ContactForm() {
    const [submitted, setSubmitted] = useState(false);

    if (submitted) {
        return (
            <div className="bg-surface rounded-lg p-8 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h3 className="text-text-dark mb-2">Thank you for reaching out!</h3>
                <p className="text-text-medium">
                    We have received your message and will get back to you within one business day.
                </p>
            </div>
        );
    }

    return (
        <form
            name="contact"
            method="POST"
            data-netlify="true"
            onSubmit={(e) => {
                e.preventDefault();
                const form = e.target;
                const formData = new FormData(form);

                fetch('/', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: new URLSearchParams(formData).toString()
                })
                    .then(() => setSubmitted(true))
                    .catch(() => setSubmitted(true));
            }}
            className="space-y-6"
        >
            <input type="hidden" name="form-name" value="contact" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-text-dark mb-1.5">
                        First Name
                    </label>
                    <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        required
                        className="input"
                        placeholder="John"
                    />
                </div>
                <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-text-dark mb-1.5">
                        Last Name
                    </label>
                    <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        required
                        className="input"
                        placeholder="Doe"
                    />
                </div>
            </div>

            <div>
                <label htmlFor="email" className="block text-sm font-medium text-text-dark mb-1.5">
                    Email Address
                </label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="input"
                    placeholder="john@example.com"
                />
            </div>

            <div>
                <label htmlFor="phone" className="block text-sm font-medium text-text-dark mb-1.5">
                    Phone Number (optional)
                </label>
                <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="input"
                    placeholder="(555) 123-4567"
                />
            </div>

            <div>
                <label htmlFor="service" className="block text-sm font-medium text-text-dark mb-1.5">
                    Service of Interest
                </label>
                <select id="service" name="service" className="input" defaultValue="">
                    <option value="" disabled>
                        Select a service...
                    </option>
                    <option value="tax-planning">Tax Planning & Preparation</option>
                    <option value="bookkeeping">Bookkeeping & Accounting</option>
                    <option value="financial-advisory">Financial Advisory</option>
                    <option value="business-consulting">Business Consulting</option>
                    <option value="audit">Audit & Assurance</option>
                    <option value="nonprofit">Nonprofit Accounting</option>
                    <option value="other">Other / Not Sure</option>
                </select>
            </div>

            <div>
                <label htmlFor="message" className="block text-sm font-medium text-text-dark mb-1.5">
                    How can we help?
                </label>
                <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    className="textarea"
                    placeholder="Tell us about your financial needs or questions..."
                />
            </div>

            <button type="submit" className="btn btn-primary btn-lg w-full">
                Send Message
            </button>

            <p className="text-xs text-text-light text-center">
                By submitting this form, you agree to be contacted regarding your inquiry.
                Your information will never be shared with third parties.
            </p>
        </form>
    );
}

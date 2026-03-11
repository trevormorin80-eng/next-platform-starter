import '../styles/globals.css';
import { Header } from '../components/header';
import { Footer } from '../components/footer';

export const metadata = {
    title: {
        template: '%s | T. Morin Finance',
        default: 'T. Morin Finance | Accounting & Financial Consulting'
    },
    description:
        'Expert accounting and financial consulting services. We help businesses and individuals navigate complex financial landscapes with confidence.',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <link rel="icon" href="/favicon.svg" sizes="any" />
            </head>
            <body className="antialiased">
                <Header />
                <main>{children}</main>
                <Footer />
            </body>
        </html>
    );
}

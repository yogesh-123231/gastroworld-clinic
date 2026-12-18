import TouchCards from '@/shared/components/ui/TouchCards';
import localFont from 'next/font/local';
import './globals.css';
import '@/shared/styles/icons.css';
import Header from '@/shared/components/layout/Header';
import PageLoader from '@/shared/components/layout/PageLoader';
import Footer from '@/shared/components/layout/Footer';

const quicksand = localFont({ src: '../../public/fonts/quicksand-var.woff2', weight: '300 700', variable: '--font-quicksand' });
const montserrat = localFont({ src: '../../public/fonts/montserrat-var.woff2', weight: '300 700', variable: '--font-montserrat' });
const lato = localFont({ src: '../../public/fonts/lato-400.woff2', weight: '400', variable: '--font-lato' });

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://gastroworldclinic.com'),
  title: 'Gastroworld Clinic',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${quicksand.variable} ${montserrat.variable} ${lato.variable}`}>
      <body>
        <TouchCards />
        <PageLoader />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

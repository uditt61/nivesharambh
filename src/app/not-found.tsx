import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="inner-main">
        <section className="page-hero">
          <div className="container">
            <span className="page-kicker">404 &bull; Page Not Found</span>
            <h1>
              We couldn&rsquo;t find <span className="serif">that page.</span>
            </h1>
            <p className="page-hero-copy">
              Let&rsquo;s guide you back to our services, financial calculators, or homepage.
            </p>
            <div className="page-hero-actions">
              <Link className="btn btn-primary" href="/">
                Return Home &rarr;
              </Link>
              <Link className="btn btn-secondary" href="/services">
                Explore Services
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

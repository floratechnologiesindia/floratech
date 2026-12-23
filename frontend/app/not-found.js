import Link from 'next/link';

export const metadata = {
  title: 'Page not found | Flora Technologies',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="section not-found">
      <div className="wrap">
        <h1>We could not find that page</h1>
        <p className="lead">It may have moved, or the address may be mistyped.</p>
        <div className="actions">
          <Link href="/" className="button button-primary">
            Go to the home page
          </Link>
          <Link href="/services" className="button button-outline">
            See our services
          </Link>
        </div>
      </div>
    </section>
  );
}

import Link from 'next/link';
import { CONTACT_PHONE_DISPLAY, contactTelHref, contactWhatsAppHref } from '../lib/contactInfo';

export default function CtaBand({
  title = 'Tell us what you want to build',
  text = 'The first consultation is free. We will talk through what you need, what it is likely to cost and where to start.',
}) {
  return (
    <section className="cta-band">
      <div className="wrap cta-band-inner">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cta-band-actions">
          <Link href="/contact" className="button button-light">
            Book a free consultation
          </Link>
          <p>
            Or <a href={contactWhatsAppHref}>message us on WhatsApp</a>, or call{' '}
            <a href={contactTelHref}>{CONTACT_PHONE_DISPLAY}</a>.
          </p>
        </div>
      </div>
    </section>
  );
}

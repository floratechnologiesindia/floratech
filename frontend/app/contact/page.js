import ContactForm from '../../components/ContactForm';
import PageHeader from '../../components/PageHeader';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  contactMailto,
  contactTelHref,
  contactWhatsAppHref,
} from '../../lib/contactInfo';
import { buildDetailMetadata } from '../../lib/seo';

export const metadata = buildDetailMetadata({
  path: '/contact',
  title: 'Contact Us for a Free Consultation',
  description: `Book a free consultation with Flora Technologies. Send an enquiry, message us on WhatsApp or call ${CONTACT_PHONE_DISPLAY}.`,
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        trail={[{ name: 'Contact', path: '/contact' }]}
        title="Contact us"
        lead="Tell us a little about your project and we will get back to you. The first consultation is free."
      />
      <section className="section">
        <div className="wrap split split-main">
          <ContactForm />
          <aside className="facts">
            <h2>Prefer to talk?</h2>
            <dl>
              <div>
                <dt>WhatsApp</dt>
                <dd>
                  <a href={contactWhatsAppHref} target="_blank" rel="noopener">
                    Start a chat
                  </a>
                </dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>
                  <a href={contactTelHref}>{CONTACT_PHONE_DISPLAY}</a>
                </dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={contactMailto} className="break">
                    {CONTACT_EMAIL}
                  </a>
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>
    </>
  );
}

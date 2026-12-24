import CtaBand from '../../components/CtaBand';
import PageHeader from '../../components/PageHeader';
import ProductGallery from '../../components/ProductGallery';
import { products } from '../../lib/products';
import { buildDetailMetadata } from '../../lib/seo';

export const metadata = buildDetailMetadata({
  path: '/products',
  title: 'Our Products: Classbo and AiVert',
  description:
    'Software made by Flora Technologies: Classbo for running a coaching class, and AiVert for handling WhatsApp Business as a team.',
});

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        trail={[{ name: 'Products', path: '/products' }]}
        title="Our products"
        lead="Software we build and run ourselves, ready to use today: Classbo for coaching classes and AiVert for WhatsApp Business."
      />
      <section className="section">
        <div className="wrap">
          <ProductGallery items={products} headingLevel="h2" />
        </div>
      </section>
      <CtaBand
        title="Not sure if a product fits?"
        text="Tell us how you work today. We will say whether Classbo or AiVert covers it, or whether you need something built for you."
      />
    </>
  );
}

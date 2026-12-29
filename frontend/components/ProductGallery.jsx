import Image from 'next/image';
import Link from 'next/link';
import SharedShot from './SharedShot';
import VisitLink from './VisitLink';

/** Flora's own products, each with its home page. Shares the look of WorkGallery. */
export default function ProductGallery({ items, headingLevel: Heading = 'h3' }) {
  return (
    <ul className="work-gallery">
      {items.map((item) => (
        <li key={item.slug}>
          <SharedShot name={item.slug}>
            <div className="work-shot">
              <Image src={item.screenshot} alt="" width={1350} height={648} sizes="(max-width: 760px) 100vw, 600px" />
            </div>
          </SharedShot>
          <div className="work-caption">
            <Heading>
              <Link href={`/products/${item.slug}`}>{item.name}</Link>
            </Heading>
            <span>{item.kind}</span>
          </div>
          <p>{item.summary}</p>
          <VisitLink url={item.url} host={item.host} className="button button-outline visit-link" />
        </li>
      ))}
    </ul>
  );
}

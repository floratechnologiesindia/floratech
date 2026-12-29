import Image from 'next/image';
import Link from 'next/link';
import { sectorLabel } from '../lib/portfolio';
import SharedShot from './SharedShot';
import VisitLink from './VisitLink';

/** Client projects with a screenshot of the finished site. Takes items from presentCase(). */
export default function WorkGallery({ items, headingLevel: Heading = 'h3' }) {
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
              <Link href={`/portfolio/${item.slug}`}>{item.title}</Link>
            </Heading>
            <span>{sectorLabel(item.industry)}</span>
          </div>
          <p>{item.summary}</p>
          {item.liveUrl && (
            <VisitLink url={item.liveUrl} host={item.liveHost} className="button button-outline visit-link" />
          )}
        </li>
      ))}
    </ul>
  );
}

import Link from 'next/link';
import { sectorLabel } from '../lib/portfolio';

/** Client projects as a ruled index. The whole row links to the case study. Takes items from presentCase(). */
export default function WorkIndex({ items, headingLevel: Heading = 'h3' }) {
  return (
    <ul className="work-index">
      {items.map((item) => (
        <li key={item.slug} className="work-row">
          <Heading className="work-name">
            <Link href={`/portfolio/${item.slug}`}>{item.title}</Link>
          </Heading>
          <p className="work-summary">{item.summary}</p>
          <p className="work-meta">
            <span>{sectorLabel(item.industry)}</span>
            {item.liveUrl && (
              <a href={item.liveUrl} target="_blank" rel="noopener">
                {item.liveHost}
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            )}
          </p>
        </li>
      ))}
    </ul>
  );
}

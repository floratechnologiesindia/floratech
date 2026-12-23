import Link from 'next/link';
import JsonLd from './JsonLd';
import { breadcrumbJsonLd } from '../lib/seo';

/** @param {{ trail: { name: string; path: string }[] }} props Last entry is the current page. */
export default function Breadcrumbs({ trail }) {
  const full = [{ name: 'Home', path: '/' }, ...trail];
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <JsonLd data={breadcrumbJsonLd(full)} />
      <ol>
        {full.map((item, i) => (
          <li key={item.path}>
            {i === full.length - 1 ? (
              <span aria-current="page">{item.name}</span>
            ) : (
              <Link href={item.path}>{item.name}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

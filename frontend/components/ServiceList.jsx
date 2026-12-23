import Link from 'next/link';
import { orderServices, serviceLabel } from '../lib/serviceContent';

export default function ServiceList({ services, headingLevel: Heading = 'h3' }) {
  return (
    <ul className="service-list">
      {orderServices(services).map((service) => (
        <li key={service.slug}>
          <Heading>
            <Link href={`/services/${service.slug}`}>{serviceLabel(service)}</Link>
          </Heading>
          <p>{service.summary}</p>
        </li>
      ))}
    </ul>
  );
}

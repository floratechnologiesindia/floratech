import Image from 'next/image';

function Visual({ feature }) {
  if (feature.chat) {
    return (
      <figure className="chat">
        <figcaption>Example conversation</figcaption>
        <ol>
          {feature.chat.map((line) => (
            <li key={line.text} className={`chat-${line.from}`}>
              {line.from !== 'note' && (
                <span className="visually-hidden">{line.from === 'team' ? 'Business: ' : 'Customer: '}</span>
              )}
              {line.text}
            </li>
          ))}
        </ol>
      </figure>
    );
  }

  const phones = feature.images.length > 1;
  return (
    <div className={phones ? 'feature-phones' : 'feature-screen'}>
      {feature.images.map((img) => (
        <Image
          key={img.src}
          src={img.src}
          alt={img.alt}
          width={img.width}
          height={img.height}
          sizes={phones ? '(max-width: 760px) 32vw, 220px' : '(max-width: 760px) 100vw, 700px'}
        />
      ))}
    </div>
  );
}

/** Product features, each beside a product screen or an example conversation. */
export default function FeatureRows({ items }) {
  return (
    <ul className="feature-rows">
      {items.map((feature) => (
        <li key={feature.title}>
          <div>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
            <ul className="feature-points">
              {feature.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
          <Visual feature={feature} />
        </li>
      ))}
    </ul>
  );
}

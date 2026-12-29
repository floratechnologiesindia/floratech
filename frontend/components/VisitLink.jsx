/** Opens a live site in a new tab, so visitors can try it. Sits above the card's own stretched link. */
export default function VisitLink({ url, host, className }) {
  return (
    <a href={url} className={className} target="_blank" rel="noopener">
      Visit {host}
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  );
}

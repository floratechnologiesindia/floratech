import Breadcrumbs from './Breadcrumbs';

export default function PageHeader({ trail, title, lead, children }) {
  return (
    <header className="page-header">
      <div className="wrap">
        <Breadcrumbs trail={trail} />
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </header>
  );
}

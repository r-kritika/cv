function CompactList({ heading, items }) {
  return (
    <div>
      <h3 className="label">{heading}</h3>
      <ul className="compact">
        {items.map(({ title, detail }) => (
          <li key={title}>
            <strong>{title}</strong>
            <span>{detail}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Credentials({ certifications, volunteering }) {
  return (
    <div className="groups">
      <CompactList heading="Certifications" items={certifications} />
      <CompactList heading="Volunteering" items={volunteering} />
    </div>
  );
}

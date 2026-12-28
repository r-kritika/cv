export default function Education({ items }) {
  return (
    <ul className="stack">
      {items.map((item) => (
        <li key={item.school}>
          <h3>{item.school}</h3>
          <p>{item.qualification}</p>
          <p className="meta">{item.period}</p>
        </li>
      ))}
    </ul>
  );
}

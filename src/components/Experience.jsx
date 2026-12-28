export default function Experience({ item }) {
  return (
    <article>
      <h3>{item.role}</h3>
      <p className="meta">{item.company} · {item.period}</p>
      {item.points.length > 0 && (
        <ul className="points">
          {item.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
    </article>
  );
}

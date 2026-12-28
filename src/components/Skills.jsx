import Tags from './Tags.jsx';

export default function Skills({ groups }) {
  return (
    <div className="stack">
      {groups.map(({ group, items }) => (
        <div key={group}>
          <h3 className="label">{group}</h3>
          <Tags items={items} />
        </div>
      ))}
    </div>
  );
}

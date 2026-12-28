import ExternalLink from './ExternalLink.jsx';
import Tags from './Tags.jsx';

export default function ProjectCard({ project }) {
  const { name, subtitle, date, team, summary, points, tech, screenshot, screenshotAlt, links } = project;
  return (
    <article className="project">
      <h3>{name}</h3>
      <p className="meta">{subtitle} · {team} · {date}</p>
      <p>{summary}</p>
      {screenshot && (
        <img className="screenshot" src={screenshot} alt={screenshotAlt} />
      )}
      <ul className="points">
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <Tags items={tech} label={`Technology used in ${name}`} />
      <ul className="project-links">
        {links.map(({ label, url }) => (
          <li key={label}>
            <ExternalLink href={url}>
              <span className="sr-only">{name}: </span>
              {label} <span aria-hidden="true">↗</span>
            </ExternalLink>
          </li>
        ))}
      </ul>
    </article>
  );
}

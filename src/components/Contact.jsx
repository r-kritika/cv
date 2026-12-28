import ExternalLink from './ExternalLink.jsx';

export default function Contact({ email, linkedin }) {
  return (
    <ul className="stack contact">
      <li>
        <h3 className="label">Email</h3>
        <a href={`mailto:${email}`}>{email}</a>
      </li>
      <li>
        <h3 className="label">LinkedIn</h3>
        <ExternalLink href={linkedin}>{linkedin.replace('https://', '')}</ExternalLink>
      </li>
    </ul>
  );
}

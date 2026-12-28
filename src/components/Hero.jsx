import ExternalLink from './ExternalLink.jsx';

export default function Hero({ profile }) {
  return (
    <div className="hero">
      <h1>{profile.name}</h1>
      <p className="hero-title">{profile.title}</p>
      <p className="hero-intro">{profile.intro}</p>
      <div className="actions">
        <ExternalLink className="button" href={profile.github}>GitHub</ExternalLink>
        <ExternalLink className="button" href={profile.linkedin}>LinkedIn</ExternalLink>
        <a className="button button-primary" href={profile.resumeFile} download>
          Download Resume
        </a>
      </div>
    </div>
  );
}

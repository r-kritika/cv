import Contact from './components/Contact.jsx';
import Credentials from './components/Credentials.jsx';
import Education from './components/Education.jsx';
import Experience from './components/Experience.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import ProjectCard from './components/ProjectCard.jsx';
import Section from './components/Section.jsx';
import Skills from './components/Skills.jsx';
import {
  certifications,
  education,
  experience,
  profile,
  projects,
  skills,
  volunteering,
} from './data/resume.js';

export default function App() {
  return (
    <div className="page" id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <Header name={profile.name} />
      <main id="main" tabIndex={-1}>
        <Hero profile={profile} />
        <Section id="projects" title="Projects">
          <div className="stack stack-large">
            {projects.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
        </Section>
        <Section id="experience" title="Experience">
          {experience.map((item) => (
            <Experience key={item.company} item={item} />
          ))}
        </Section>
        <Section id="skills" title="Skills">
          <Skills groups={skills} />
        </Section>
        <Section id="education" title="Education">
          <Education items={education} />
        </Section>
        <Section id="credentials" title="Certifications & volunteering">
          <Credentials certifications={certifications} volunteering={volunteering} />
        </Section>
        <Section id="contact" title="Contact">
          <Contact email={profile.email} linkedin={profile.linkedin} />
        </Section>
      </main>
    </div>
  );
}

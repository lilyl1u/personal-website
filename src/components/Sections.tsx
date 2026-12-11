import { about, contact, experience, footer, projects, site } from '../content';
import { Txt } from './Txt';

export const SECTIONS = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
] as const;

function Ext() {
  return (
    <svg className="ext" viewBox="0 0 10 10" aria-hidden="true">
      <path d="M2.2 7.8 7.8 2.2M3.4 2.2h4.4v4.4" />
    </svg>
  );
}

const external = (href: string) => (href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {});

export function Sections() {
  return (
    <>
      <section className="cover liner" aria-labelledby="name">
        <h1 id="name">{site.name}</h1>
        <p className="lede">
          <Txt>{site.intro}</Txt>
        </p>
        {about.map((p, i) => (
          <p key={i}>
            <Txt>{p}</Txt>
          </p>
        ))}
      </section>

      {experience.length > 0 && (
        <section id="experience" className="liner" aria-labelledby="experience-h">
          <h2 id="experience-h">Experience</h2>
          <ol className="rows">
            {experience.map((r, i) => (
              <li key={i} className="row">
                <span className="row-name">
                  <Txt>{r.org}</Txt>
                </span>
                <span className="row-desc">
                  <Txt>{r.team}</Txt>
                </span>
                <span className="row-when">
                  <Txt>{r.when}</Txt>
                </span>
              </li>
            ))}
          </ol>
        </section>
      )}

      {projects.length > 0 && (
        <section id="projects" className="liner" aria-labelledby="projects-h">
          <h2 id="projects-h">Projects</h2>
          <ol className="rows">
            {projects.map((p, i) => (
              <li key={i} className="row">
                {p.href ? (
                  <a className="row-name" href={p.href} {...external(p.href)}>
                    <Txt>{p.title}</Txt>
                    <Ext />
                  </a>
                ) : (
                  <span className="row-name">
                    <Txt>{p.title}</Txt>
                  </span>
                )}
                <span className="row-desc">
                  <Txt>{p.summary}</Txt>
                </span>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section id="contact" className="liner" aria-labelledby="contact-h">
        <h2 id="contact-h">Contact</h2>
        <ul className="links">
          {contact.map(l => (
            <li key={l.label}>
              <a href={l.href} {...external(l.href)}>
                {l.label}
                {l.href.startsWith('http') && <Ext />}
              </a>
            </li>
          ))}
        </ul>
        <footer className="foot">
          <span>{footer}</span>
          <a href="#top">Back to the top ↑</a>
        </footer>
      </section>
    </>
  );
}

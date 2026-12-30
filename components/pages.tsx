import React from 'react';
import { RESUME_DATA } from '../constants';
import { ExperienceItem, Link, ProjectItem } from '../types';
import { BackCover, FrontCover } from './Cover';
import Contact from './Contact';

export interface BookPage {
  /** Set on the first page of a chapter; the index lists these. */
  chapter?: string;
  /** Covers fill the whole sheet and carry no page number. */
  isCover?: boolean;
  render: (openPage: (page: number) => void) => React.ReactNode;
}

const { about, contact, education, experience, leadership, projects, sideProjects, skills } = RESUME_DATA;

const ExternalLink: React.FC<Link> = ({ label, url }) => (
  <a href={url} target="_blank" rel="noopener noreferrer">{label}</a>
);

const Points: React.FC<{ points: string[] }> = ({ points }) => (
  <ul className="points">
    {points.map((point) => <li key={point}>{point}</li>)}
  </ul>
);

const Role: React.FC<{ item: ExperienceItem }> = ({ item }) => (
  <article>
    <h3>{item.role}</h3>
    <p className="meta">{item.company}<br />{item.location}, {item.period}</p>
    <Points points={item.points} />
  </article>
);

const Project: React.FC<{ item: ProjectItem }> = ({ item }) => (
  <article>
    <h3>{item.title}</h3>
    <p className="meta">{item.association}<br />{item.period}</p>
    <Points points={item.points} />
    <p className="built-with">Built with {item.technologies.join(', ')}.</p>
    <ExternalLink {...item.link} />
  </article>
);

const TitlePage: React.FC = () => (
  <div className="title-page">
    <p>This book is about</p>
    <h2>{RESUME_DATA.name}</h2>
    <p>who builds scalable AI solutions, data science and machine learning applications.</p>
  </div>
);

const Index: React.FC<{ pages: BookPage[]; openPage: (page: number) => void }> = ({ pages, openPage }) => (
  <>
    <h2>Index</h2>
    <ol className="index">
      {pages.map((page, number) => page.chapter && (
        <li key={page.chapter}>
          <button type="button" onClick={() => openPage(number)}>
            <span>{page.chapter}</span>
            <i aria-hidden="true" />
            <span>{number}</span>
          </button>
        </li>
      ))}
    </ol>
  </>
);

const Education: React.FC = () => (
  <>
    <h3>{education.school}</h3>
    <p className="meta">{education.degree}<br />Graduating {education.graduation}</p>
    <h4>Coursework</h4>
    <ul className="coursework">
      {education.coursework.map((course) => <li key={course}>{course}</li>)}
    </ul>
  </>
);

const Skills: React.FC = () => (
  <dl className="skills">
    {skills.map((group) => (
      <div key={group.category}>
        <dt>{group.category}</dt>
        <dd>{group.items.join(', ')}</dd>
      </div>
    ))}
  </dl>
);

const SideProjects: React.FC = () => (
  <>
    {sideProjects.map((item) => (
      <article key={item.title} className="side-project">
        <h3>{item.title}</h3>
        <p className="meta">{item.period}</p>
        <p>{item.summary}</p>
        <ExternalLink {...item.link} />
      </article>
    ))}
    <h4>Find me elsewhere</h4>
    <ul className="links">
      <li><ExternalLink label="GitHub" url={contact.github} /></li>
      <li><ExternalLink label="LinkedIn" url={contact.linkedin} /></li>
      <li><ExternalLink label="Resume" url={contact.resume} /></li>
    </ul>
  </>
);

const AboutMe: React.FC = () => (
  <div className="about">
    {about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
  </div>
);

/** One page per item, with the chapter title on the first. */
const chapterOf = <T,>(chapter: string, items: T[], render: (item: T) => React.ReactNode): BookPage[] =>
  items.map((item, i) => ({ chapter: i === 0 ? chapter : undefined, render: () => render(item) }));

export const buildPages = (): BookPage[] => {
  const pages: BookPage[] = [
    { isCover: true, render: () => <FrontCover /> },
    { render: () => <TitlePage /> },
    { render: (openPage) => <Index pages={pages} openPage={openPage} /> },
    { chapter: 'Education', render: () => <Education /> },
    { chapter: 'Skills', render: () => <Skills /> },
    ...chapterOf('Experience', experience, (item) => <Role item={item} />),
    ...chapterOf('Projects', projects, (item) => <Project item={item} />),
    { chapter: 'Everything Else', render: () => <Role item={leadership} /> },
    { render: () => <SideProjects /> },
    { chapter: 'About Me', render: () => <AboutMe /> },
    { chapter: 'Write to Me', render: () => <Contact /> },
    { isCover: true, render: () => <BackCover /> },
  ];
  // Two pages per sheet: an odd count would leave the back cover on the wrong side.
  if (pages.length % 2 !== 0) {
    throw new Error(`The book needs an even number of pages, got ${pages.length}`);
  }
  return pages;
};

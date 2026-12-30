import React from 'react';
import { RESUME_DATA } from '../constants';

// A scatter plot and its fitted curve, drawn in foil as the book lands.
const POINTS = [
  [22, 168], [40, 176], [58, 150], [74, 160], [92, 136], [104, 150], [122, 118], [138, 128],
  [152, 96], [170, 104], [184, 74], [200, 84], [216, 52], [234, 58], [250, 30], [268, 34],
];

export const FrontCover: React.FC = () => (
  <div className="cloth cover">
    <svg className="cover-art" viewBox="0 0 290 200" aria-hidden="true">
      {POINTS.map(([x, y], i) => (
        <circle key={x} cx={x} cy={y} r="3.4" style={{ animationDelay: `${0.7 + i * 0.05}s` }} />
      ))}
      <path pathLength="1" d="M14 180 C 90 168, 150 116, 190 78 S 250 34, 278 22" />
    </svg>
    <h1>{RESUME_DATA.name}</h1>
    <p>{RESUME_DATA.title}</p>
  </div>
);

export const BackCover: React.FC = () => (
  <div className="cloth back-cover">
    <h2>The End</h2>
    <p>Thank you for reading.</p>
    <a href={`mailto:${RESUME_DATA.contact.email}`}>{RESUME_DATA.contact.email}</a>
    <small>© {new Date().getFullYear()} {RESUME_DATA.name}</small>
  </div>
);

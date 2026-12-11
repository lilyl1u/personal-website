import { forwardRef } from 'react';
import { site } from '../content';
import { Txt } from './Txt';

export type StageRefs = {
  stage: HTMLDivElement | null;
  orbit: HTMLDivElement | null;
  spin: HTMLDivElement | null;
  disc: HTMLCanvasElement | null;
  ribbons: HTMLCanvasElement | null;
  tabA: HTMLDivElement | null;
  tabB: HTMLDivElement | null;
  badgeOrbit: HTMLDivElement | null;
  badge: HTMLDivElement | null;
  heroNote: HTMLDivElement | null;
  cue: HTMLDivElement | null;
};

/** A clockwise circle of radius r starting at 9 o'clock, or at 12 o'clock when fromTop. */
const ring = (r: number, fromTop = false) =>
  fromTop
    ? `M100,100 m0,-${r} a${r},${r} 0 1,1 0,${r * 2} a${r},${r} 0 1,1 0,-${r * 2}`
    : `M100,100 m-${r},0 a${r},${r} 0 1,1 ${r * 2},0 a${r},${r} 0 1,1 -${r * 2},0`;

/**
 * Paper label printed on the record. The track list runs clockwise around it,
 * one track per quarter: 1 and 3 on the outer ring (top, bottom), 2 and 4 on
 * the inner ring (right, left).
 */
function Sticker() {
  const numbered = site.tracks.map((t, i) => ({ ...t, no: i + 1 }));
  const rings = [numbered.filter((_, i) => i % 2 === 0), numbered.filter((_, i) => i % 2 === 1)];
  return (
    <svg className="sticker" viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <path id="ring-0" d={ring(83)} />
        <path id="ring-1" d={ring(71, true)} />
      </defs>
      <circle cx="100" cy="100" r="99" className="sticker-paper" />
      <circle cx="100" cy="100" r="93" className="sticker-line" />
      <circle cx="100" cy="100" r="66" className="sticker-line thin" />
      {rings.map((tracks, ri) => (
        <text key={ri} className="sticker-text">
          {tracks.map((t, ti) => (
            <textPath key={ti} href={`#ring-${ri}`} startOffset={`${25 + ti * 50}%`} textAnchor="middle">
              <tspan className="sticker-no">{t.no}</tspan>
              <tspan className="sticker-title" dx="3">{t.title}</tspan>
              <tspan dx="2">— {t.artist}</tspan>
            </textPath>
          ))}
        </text>
      ))}
    </svg>
  );
}

export const Stage = forwardRef<StageRefs>(function Stage(_, ref) {
  const refs = ref as React.MutableRefObject<StageRefs>;
  const set = <K extends keyof StageRefs>(k: K) => (node: StageRefs[K]) => {
    refs.current[k] = node;
  };

  return (
    <div className="stage" ref={set('stage')} aria-hidden="true">
      <div className="orbit" ref={set('orbit')}>
        <canvas className="disc" ref={set('disc')} />
        <div className="spin" ref={set('spin')}>
          <Sticker />
        </div>
      </div>

      <canvas className="ribbons" ref={set('ribbons')} />
      <div className="ribbon-tab" ref={set('tabA')} />
      <div className="ribbon-tab" ref={set('tabB')} />

      <div className="orbit badge-orbit" ref={set('badgeOrbit')}>
        <div className="badge" ref={set('badge')}>
          <span className="badge-top">{site.labelTop}</span>
          <span className="badge-bottom">{site.labelBottom}</span>
          <span className="badge-side">Side A</span>
        </div>
      </div>

      <div className="hero-note" ref={set('heroNote')}>
        <span className="caps kicker">Now playing</span>
        <p>
          <Txt>{site.intro}</Txt>
        </p>
        <span className="hero-meaning">
          {site.tracks[0].title} — {site.tracks[0].artist}
        </span>
      </div>

      <div className="cue" ref={set('cue')}>
        <span className="caps">Drop the needle</span>
        <i>↓</i>
      </div>
    </div>
  );
});

/*
 * ─────────────────────────────────────────────────────────────────────────
 *  SITE CONTENT — the only file you need to edit to update the site.
 * ─────────────────────────────────────────────────────────────────────────
 *
 *  Kept deliberately short: one line per role and per project. Anything
 *  wrapped in [square brackets] is a PLACEHOLDER and is highlighted on the
 *  page with a dotted underline so it cannot slip through.
 *
 *  Empty arrays are fine: a section with nothing in it is hidden.
 */

export type Track = { title: string; artist: string };
export type Role = { org: string; team: string; when: string };
export type Project = { title: string; summary: string; href?: string };
export type Link = { label: string; href: string };

export const site = {
  name: 'Lily Liu',
  labelTop: 'Lily',
  labelBottom: 'Liu',
  status: 'Toronto, ON',
  intro: 'building bridges through data and software',
  /** Printed around the record's label, in order. Text only. */
  tracks: [
    { title: 'Unwritten', artist: 'Natasha Bedingfield' },
    { title: 'Old Recliners', artist: 'ROLE MODEL' },
    { title: 'Her', artist: 'The American Dawn' },
    { title: 'By Your Side', artist: 'Sade' },
  ] as Track[],
};

export const about = [
  'Software engineering student at the University of Waterloo, based in Toronto.',
  'When I’m not coding, I’m cooking, travelling, scrolling Pinterest or listening to a podcast.',
];

export const experience: Role[] = [
  { org: 'Faire', team: 'Retailer Acquisition', when: 'Now' },
  { org: 'Faire', team: 'Relationship Growth', when: '2026' },
  { org: 'Hack the North', team: 'Backend', when: '2026' },
  { org: 'Rocket', team: 'Closing', when: '2025' },
];

export const projects: Project[] = [
  { title: 'Sync', summary: 'rhythm game with on-chain randomness', href: 'https://github.com/lilyl1u/Sync' },
  { title: 'EmotiBox', summary: 'Slack sentiment analytics for teams', href: 'https://github.com/lilyl1u/EmotiBox' },
];

export const contact: Link[] = [
  { label: 'email', href: 'mailto:l425liu@uwaterloo.ca' },
  { label: 'github', href: 'https://github.com/lilyl1u' },
  { label: 'linkedin', href: 'https://www.linkedin.com/in/lilyliu438' },
];

export const footer = `© ${new Date().getFullYear()} Lily Liu`;

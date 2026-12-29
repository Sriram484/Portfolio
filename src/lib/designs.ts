export const designs = [
  { slug: 'relief', name: 'Paper Relief', note: 'A sculptural portrait mount with warm paper, ink-blue type, and pointer-driven depth.' },
  { slug: 'press', name: 'Overprint', note: 'A vermilion typographic poster. A movable ink layer gives the name a screen-printed edge.' },
  { slug: 'cinema', name: 'Contact Sheet', note: 'A dark, cinematic film strip. Scrub between portrait frames with the framing control.' },
  { slug: 'orbit', name: 'Orbital Atlas', note: 'An indigo star chart with the portrait at its center. Rotate the stack of orbital rings.' },
  { slug: 'fold', name: 'Gatefold', note: 'A three-panel editorial cover in plum and mint. Open and close the portrait fold.' },
  { slug: 'signal', name: 'Signal Room', note: 'A phosphor-green instrument panel. Adjust the scan line across the portrait display.' },
] as const;
export type Design = typeof designs[number];

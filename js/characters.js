// The cast, in simple ink line art. Drafts for Katie's approval.
// Mapotaur keeps his original medallion drawing (js/mapotaur.js).
// CAT: Doug, a cat flattened by geography; he lies on the Who's-playing screen.
// DUKE: the Duke of Tuskington, a walrus in an enormous fur coat who throws you a party for mastering a topic.
window.CAST = {};
const INK = 'stroke="#1d1a16" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke-width="2.2"';
const DOT = (x, y, r = 1.8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#1d1a16" stroke="none"/>`;

CAST.cat = `
<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Doug, a cat lying flat on a map">
  <g ${INK}>
    <path d="M10 84 L150 84 L158 114 L2 114 Z" fill="#fff"/>
    <path d="M80 84 V114" stroke-width="1.4"/>
    <path d="M30 88 C24 74 36 62 54 60 L106 60 C124 62 136 74 130 88"/>
    <path d="M130 86 C142 86 150 80 151 70"/>
    <path d="M52 78 C50 58 62 46 80 46 C98 46 110 58 108 78 C107 90 96 96 80 96 C64 96 53 90 52 78 Z" fill="#fff"/>
    <path d="M56 60 C50 54 49 46 51 42 C57 44 61 48 63 52"/>
    <path d="M104 60 C110 54 111 46 109 42 C103 44 99 48 97 52"/>
    <path d="M58 56 C58 42 68 34 80 34 C92 34 102 42 102 56 C90 52 70 52 58 56 Z" fill="#fff"/>
    <circle cx="80" cy="30" r="5" fill="#fff"/>
    <path d="M63 72 H75 M85 72 H97"/>
    ${DOT(69, 74.5)}${DOT(91, 74.5)}
    <path d="M80 80 V83 M75 86 H85"/>
    <path d="M64 82 H50 M96 82 H110" stroke-width="1.4"/>
    <path d="M118 40 C122 36 118 32 122 28" stroke-width="1.6"/>
  </g>
</svg>`;

CAST.duke = `
<svg viewBox="0 0 150 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The Duke of Tuskington, a walrus in a huge fur coat and tiny glasses, raising a glass">
  <g ${INK}>
    <path d="M14 160 C10 130 20 108 38 100 C30 90 38 80 46 84 C46 74 58 72 62 78 C66 70 82 70 86 78 C90 72 102 74 102 84 C110 80 118 90 110 100 C128 108 138 130 134 160" fill="#fff"/>
    <path d="M60 104 C62 124 64 142 66 160 M88 104 C86 124 84 142 82 160"/>
    <path d="M44 62 C42 40 56 26 74 26 C92 26 106 40 104 62 C103 78 92 88 74 88 C56 88 45 78 44 62 Z" fill="#fff"/>
    <circle cx="66" cy="50" r="3.2" stroke-width="1.6"/><circle cx="82" cy="50" r="3.2" stroke-width="1.6"/>
    <path d="M69.2 50 H78.8" stroke-width="1.4"/>
    ${DOT(66, 50.4, 1.2)}${DOT(82, 50.4, 1.2)}
    <path d="M74 60 C64 58 54 62 54 68 C54 74 66 75 74 69 C82 75 94 74 94 68 C94 62 84 58 74 60 Z" fill="#fff"/>
    <path d="M65 74 C64 82 65 90 68 95 C69.5 90 69.6 82 69.4 75" fill="#fff"/>
    <path d="M83 74 C84 82 83 90 80 95 C78.5 90 78.4 82 78.6 75" fill="#fff"/>
    <path d="M108 104 C118 94 120 82 118 70"/>
    <path d="M110 52 C110 60 114 63 118 63 C122 63 126 60 126 52 Z" fill="#fff"/>
    <path d="M118 63 V69 M113.6 69.4 H122.4"/>
  </g>
</svg>`;

// GUILLAUME: a young puppy who writes Mapotaur very earnest letters.
CAST.guillaume = `
<svg viewBox="0 0 140 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Guillaume, a puppy holding up a letter">
  <g ${INK}>
    <path d="M44 60 C42 38 56 26 70 26 C84 26 98 38 96 60 C95 74 84 82 70 82 C56 82 45 74 44 60 Z" fill="#fff"/>
    <path d="M48 42 C38 42 32 56 34 72 C35 80 42 82 46 76 C49 70 48 58 50 48"/>
    <path d="M92 42 C102 42 108 56 106 72 C105 80 98 82 94 76 C91 70 92 58 90 48"/>
    ${DOT(61, 56, 2.4)}${DOT(79, 56, 2.4)}
    <path d="M57 49 C59 48 62 48 64 49 M76 49 C78 48 81 48 83 49" stroke-width="1.6"/>
    <path d="M66 65 C66 63 74 63 74 65 C74 67.6 71.6 69 70 69 C68.4 69 66 67.6 66 65 Z" fill="#1d1a16"/>
    <path d="M70 69 V73 M66 75 C68 76.6 72 76.6 74 75"/>
    <path d="M52 82 C46 92 44 108 46 130 H94 C96 108 94 92 88 82"/>
    <path d="M58 130 V142 M82 130 V142 M54 142 H62 M78 142 H86"/>
    <g transform="rotate(-6 70 104)">
      <rect x="48" y="90" width="44" height="30" fill="#fff"/>
      <path d="M54 98 H86 M54 104 H82 M54 110 H76" stroke-width="1.2"/>
      <path d="M78 114 C80 112 84 112 86 114" stroke-width="1.2"/>
    </g>
    <path d="M44 100 C40 104 41 110 46 110 M96 98 C100 102 99 108 94 108"/>
    <path d="M100 82 L112 64" stroke-width="2.6"/><path d="M112 64 L114 60" stroke-width="1.4"/>
  </g>
</svg>`;

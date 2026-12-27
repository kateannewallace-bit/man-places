// The cast, in simple ink line art. Drafts for Katie's approval.
// Mapotaur keeps his original medallion drawing (js/mapotaur.js).
// CAT: Doug, a cat flattened by geography; he lies on the Who's-playing screen.
// DUKE: the Duke of Tuskington, a sly, avuncular walrus who has been everywhere, in spectacles and a battered traveler's hat of about 1890.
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
<svg viewBox="0 0 150 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The Duke of Tuskington, an old walrus in round spectacles and a battered traveler's hat, with a walking stick and a carpetbag">
  <g ${INK}>
    <path d="M24 158 C18 128 26 104 46 92 L100 92 C120 104 128 128 122 158 Z" fill="#fff"/>
    <path d="M58 98 L73 130 L88 98" fill="#fff"/>
    <path d="M58 98 L48 112 L62 118 L73 158 L84 118 L98 112 L88 98"/>
    ${DOT(79, 132, 1.5)}${DOT(79, 144, 1.5)}
    <path d="M36 122 L42 158 M110 122 L105 158" stroke-width="1.6"/>
    <path d="M79 133 C84 141 92 141 97 135 M92 134 H103" stroke-width="1.5"/>
    <path d="M43 60 C42 40 54 30 73 30 C92 30 104 40 103 60 C106 74 108 86 106 98 C96 106 50 106 40 98 C38 86 40 74 43 60 Z" fill="#fff"/>
    <path d="M62 83 C59 97 60 112 65 124 C69 112 70.5 97 70.5 83 Z" fill="#fff"/>
    <path d="M84 83 C87 97 86 112 81 124 C77 112 75.5 97 75.5 83 Z" fill="#fff"/>
    <path d="M73 63 C62 57 43 62 42 75 C42 88 64 90 73 81 C82 90 104 88 104 75 C103 62 84 57 73 63 Z" fill="#fff"/>
    <path d="M69 69 C67.5 67.5 67.5 65.5 69 64.5 M77 69 C78.5 67.5 78.5 65.5 77 64.5" stroke-width="2.6"/>
    <path d="M50 77 C44 80 39 85 37 92 M53 80 C48 84 45 90 44 97 M57 82 C53 87 51 93 51 100 M61 83 C59 88 58 93 58 98 M96 77 C102 80 107 85 109 92 M93 80 C98 84 101 90 102 97 M89 82 C93 87 95 93 95 100 M85 83 C87 88 88 93 88 98" stroke-width="1.5"/>
    ${DOT(57, 73, 1)}${DOT(62, 77, 1)}${DOT(55, 79, 1)}${DOT(89, 73, 1)}${DOT(84, 77, 1)}${DOT(91, 79, 1)}
    <circle cx="60" cy="53" r="8" fill="#fff" stroke-width="1.8"/><circle cx="86" cy="53" r="8" fill="#fff" stroke-width="1.8"/>
    <path d="M68 52 C71 49.5 75 49.5 78 52 M52 52 L44 49 M94 52 L102 49" stroke-width="1.6"/>
    ${DOT(62, 54, 2)}${DOT(88, 54, 2)}
    <path d="M52.6 51 H67.4 M78.4 50 C83 48.4 89 48.4 93.6 50" stroke-width="1.8"/>
    <path d="M80 41 C84 37.5 90 37.5 94 41" stroke-width="2"/>
    <g transform="rotate(-6 73 32)">
      <path d="M50 32 C49 20 51 10 58 7 C64 5 68 11 74 10 C80 9 84 3 91 7 C97 11 97 22 96 32 Z" fill="#fff"/>
      <path d="M49.5 26 C62 30 84 30 96.5 26" stroke-width="1.6"/>
      <path d="M26 33 C34 26 42 31 50 31 C64 34 82 34 96 31 C104 30 112 24 121 31 C116 40 104 38 98 41 L94 37 L91 42 C76 45 58 44 48 41 C40 40 32 42 26 33 Z" fill="#fff"/>
      <path d="M72 10 C71 14 73 17 71 21" stroke-width="1.4"/>
      <path d="M82 14 L90 13 L91 21 L83 22 Z M84.5 12 V15.5 M88 11.5 V15 M89.5 16 H93 M81 18 H84.5" stroke-width="1.1"/>
    </g>
    <path d="M118 104 L136 158" stroke-width="3"/><path d="M118 104 C114 95 124 90 128 97" stroke-width="3"/>
    <path d="M106 108 C114 104 124 106 127 112 C128 119 118 122 110 120" fill="#fff"/>
    <path d="M4 134 C4 130 8 128 12 128 H34 C38 128 42 130 42 134 V154 C42 157 40 158 37 158 H9 C6 158 4 157 4 154 Z" fill="#fff"/>
    <path d="M15 128 C15 118 31 118 31 128 M4 137 H42 M20 135 H26 V141 H20 Z" stroke-width="1.7"/>
    <path d="M9 145 L16 143 L17.5 150 L10.5 152 Z" stroke-width="1.2"/><circle cx="32" cy="148" r="4" stroke-width="1.2"/>
    <path d="M40 108 C32 110 24 116 22 121 C24 126 32 124 38 120" fill="#fff"/>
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

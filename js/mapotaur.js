// Mapotaur: a wise minotaur, drawn like an engraved medallion in the margin of an old atlas.
window.MAPOTAUR_SVG = `
<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mapotaur">
  <defs>
    <clipPath id="mt-clip"><circle cx="60" cy="60" r="53"/></clipPath>
    <radialGradient id="mt-bg" cx="50%" cy="35%" r="70%"><stop offset="0" stop-color="#fbf6ea"/><stop offset="1" stop-color="#ece0c6"/></radialGradient>
    <linearGradient id="mt-horn" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e9dcc0"/><stop offset=".7" stop-color="#f7f0e0"/><stop offset="1" stop-color="#d8c7a3"/></linearGradient>
  </defs>
  <circle cx="60" cy="60" r="57" fill="#fbf6ea" stroke="#2b241b" stroke-width="1.4"/>
  <circle cx="60" cy="60" r="53" fill="url(#mt-bg)" stroke="#2b241b" stroke-width=".5"/>
  <g clip-path="url(#mt-clip)" stroke="#2b241b" stroke-linecap="round" stroke-linejoin="round">
    <!-- faint graticule behind him -->
    <g fill="none" stroke="#bfae88" stroke-width=".45">
      <path d="M7 30 Q60 22 113 30"/><path d="M5 52 H115"/><path d="M7 74 Q60 82 113 74"/>
      <path d="M60 3 V117"/><path d="M34 5 Q24 60 34 115"/><path d="M86 5 Q96 60 86 115"/>
    </g>
    <g transform="translate(9 17) scale(.85)">
    <!-- cloak over broad shoulders, with a compass-rose clasp -->
    <path d="M6 120 C10 104 26 97 44 94 C49 99 54 101 60 101 C66 101 71 99 76 94 C94 97 110 104 114 120 Z" fill="#3e586b" stroke="#1d2933" stroke-width="1"/>
    <path d="M44 94 C47 104 52 112 56 120 M76 94 C73 104 68 112 64 120" fill="none" stroke="#1d2933" stroke-width=".7"/>
    <g fill="none" stroke="#2a3d4a" stroke-width=".55"><path d="M22 106 C25 110 27 115 28 120"/><path d="M98 106 C95 110 93 115 92 120"/><path d="M33 100 C36 106 38 112 39 120"/><path d="M87 100 C84 106 82 112 81 120"/></g>
    <!-- neck -->
    <path d="M47 80 C46 88 45 92 44 95 C50 100 70 100 76 95 C75 92 74 88 73 80 Z" fill="#7d5d40" stroke-width="1"/>
    <!-- horns: out to the sides, then up, like a lyre -->
    <path d="M45 38 C37 39 28 38 22 33 C17 29 15 23 16 16 C20 22 24 26 30 28 C36 30 42 30 48 31 Z" fill="url(#mt-horn)" stroke-width="1.1"/>
    <path d="M75 38 C83 39 92 38 98 33 C103 29 105 23 104 16 C100 22 96 26 90 28 C84 30 78 30 72 31 Z" fill="url(#mt-horn)" stroke-width="1.1"/>
    <g fill="none" stroke="#a6916a" stroke-width=".55">
      <path d="M40 36.5 C39 34.5 39 32.5 40 30.5"/><path d="M34 35.5 C33 33.5 33 31.5 34 29.6"/><path d="M28 33.3 C27 31.5 27 29.6 28 27.6"/>
      <path d="M80 36.5 C81 34.5 81 32.5 80 30.5"/><path d="M86 35.5 C87 33.5 87 31.5 86 29.6"/><path d="M92 33.3 C93 31.5 93 29.6 92 27.6"/>
    </g>
    <!-- ears, held out sideways under the horns -->
    <path d="M44 45 C38 42 31 43 26 47 C31 51 38 52 45 50 Z" fill="#8a6847" stroke-width="1"/>
    <path d="M76 45 C82 42 89 43 94 47 C89 51 82 52 75 50 Z" fill="#8a6847" stroke-width="1"/>
    <path d="M42 47 C38 46 33 46.5 30 47.5 M78 47 C82 46 87 46.5 90 47.5" fill="none" stroke="#c7a982" stroke-width=".7"/>
    <!-- the great head -->
    <path d="M44 35 C40 43 40 53 43 61 C46 69 47 75 47 82 C47 90 52 95 60 95 C68 95 73 90 73 82 C73 75 74 69 77 61 C80 53 80 43 76 35 C70 30 50 30 44 35 Z" fill="#8f6c4a" stroke-width="1.3"/>
    <!-- engraved shading down the cheeks -->
    <g fill="none" stroke="#5a412a" stroke-width=".55">
      <path d="M45 44 C44 52 46 60 49 67"/><path d="M47.5 46 C47 53 48.5 60 51 66"/>
      <path d="M75 44 C76 52 74 60 71 67"/><path d="M72.5 46 C73 53 71.5 60 69 66"/>
    </g>
    <!-- curls on the brow -->
    <g fill="none" stroke="#4a3522" stroke-width=".8">
      <path d="M52 37 C52 34.5 55 34.5 55 37 C55 39 53 39.2 53 37.8"/><path d="M57.5 36 C57.5 33.5 60.5 33.5 60.5 36 C60.5 38 58.5 38.2 58.5 36.8"/><path d="M63 37 C63 34.5 66 34.5 66 37 C66 39 64 39.2 64 37.8"/>
      <path d="M55 41 C55 38.8 57.6 38.8 57.6 41 M61 41 C61 38.8 63.6 38.8 63.6 41"/>
    </g>
    <!-- calm, half-lidded eyes under level brows -->
    <path d="M46.5 51 C49 49.2 53 49 56 50.4 M64 50.4 C67 49 71 49.2 73.5 51" fill="none" stroke-width="1.1"/>
    <path d="M47.5 56 C49.5 54.2 53 54.1 55 55.8" fill="none" stroke-width="1.2"/>
    <path d="M72.5 56 C70.5 54.2 67 54.1 65 55.8" fill="none" stroke-width="1.2"/>
    <path d="M48.2 56.3 C50 57.6 53 57.7 54.6 56.2" fill="#f5ecd8" stroke-width=".6"/>
    <path d="M71.8 56.3 C70 57.6 67 57.7 65.4 56.2" fill="#f5ecd8" stroke-width=".6"/>
    <circle cx="51.4" cy="56.4" r="1.15" fill="#1e1710" stroke="none"/>
    <circle cx="68.6" cy="56.4" r="1.15" fill="#1e1710" stroke="none"/>
    <!-- long nose bridge -->
    <path d="M57 60 C57.5 67 57 72 55.5 77 M63 60 C62.5 67 63 72 64.5 77" fill="none" stroke="#5a412a" stroke-width=".6"/>
    <!-- broad, pale muzzle -->
    <path d="M48 83 C48 76 53 74 60 74 C67 74 72 76 72 83 C72 90 67 94 60 94 C53 94 48 90 48 83 Z" fill="#c9a983" stroke-width="1.1"/>
    <path d="M53.5 81 C52.2 81 51.6 82.4 52.4 83.4 C53.4 84.4 55.4 84 55.6 82.2" fill="#4a3522" stroke-width=".8"/>
    <path d="M66.5 81 C67.8 81 68.4 82.4 67.6 83.4 C66.6 84.4 64.6 84 64.4 82.2" fill="#4a3522" stroke-width=".8"/>
    <path d="M55.5 89.4 C58 89.9 62 89.9 64.5 89.4" fill="none" stroke-width=".8"/>
    </g>
  </g>
  <!-- a compass star at the clasp -->
  <g transform="translate(60 105.4) scale(.85)">
    <circle r="4.2" fill="#c9a227" stroke="#6b5310" stroke-width=".6"/>
    <path d="M0 -3.4 L.9 -.9 L3.4 0 L.9 .9 L0 3.4 L-.9 .9 L-3.4 0 L-.9 -.9 Z" fill="#fbf1cf" stroke="#6b5310" stroke-width=".4"/>
  </g>
</svg>`;

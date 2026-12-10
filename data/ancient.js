// The ancient world on the Europe and Africa maps: four moments, and a card for each empire or kingdom.
// Borders come from historical-basemaps (André Ourednik, GPL-3.0); they are approximate.
// STATES is keyed by the name in that data. A name not listed here is drawn as one of the "peoples" of the time.
(function () {
  window.ANCIENT_SNAPS = [
    { id: 'bc1500', label: '1500 BCE', title: 'Egypt and the Bronze Age',
      text: 'Egypt is at its strongest, ruled by pharaohs like Hatshepsut. The Hittites rule what is now Turkey, Babylon rules the land between the rivers, and Greeks build palaces at Mycenae. People make tools and weapons of bronze. Most of Europe and Africa has no kingdoms yet: farmers, herders and hunters live in their own lands.' },
    { id: 'bc500', label: '500 BCE', title: 'Greeks and Persians',
      text: 'Persia rules the biggest empire the world has yet seen, from Egypt to India. Across the sea, Athens has just started its democracy. Carthage controls the western Mediterranean, and Rome is a small new republic in Italy. Soon Persia will invade Greece and lose.' },
    { id: 'bc323', label: '323 BCE', title: 'Alexander the Great',
      text: 'Alexander, a king from Macedon in northern Greece, has conquered all of Persia and marched as far as India in about ten years. He dies in Babylon this year, at 32, and his generals split his empire. Greek language and ideas spread across all of it.' },
    { id: '100', label: '100 CE', title: 'Rome near its biggest',
      text: 'The Roman Empire wraps all the way around the Mediterranean, which Romans call “our sea.” It is near its largest ever: in 117 CE it will reach from Britain to Mesopotamia. Roman roads, laws and Latin spread everywhere it rules. To the east is Parthia, Rome’s great rival; to the south, Meroë and Aksum.' },
  ];

  // c: color (pale enough for labels to read on it)
  window.ANCIENT_STATES = {
    'Egypt': { src: ["Ancient Egypt", "Hatshepsut"], name: 'Egypt', c: '#ecd08b', sub: 'Kingdom on the Nile', facts: [
      ['where', 'Along the Nile, from the sea up to Kush.'],
      ['history', 'Already old in 1500 BCE: it was united about 3150 BCE, and the Giza pyramids had been built long before, in the Old Kingdom.'],
      ['people', 'Ruled by pharaohs. Hatshepsut, a queen who made herself pharaoh, ruled from about 1479 to 1458 BCE.']] },
    'Hittites': { src: ["Hittites", "Battle of Kadesh"], name: 'Hittite Empire', short: 'Hittites', c: '#b8d0a6', sub: 'Empire in Anatolia', facts: [
      ['where', 'Central Anatolia, in what is now Türkiye.'],
      ['history', 'Rivals of Egypt. They fought at Kadesh about 1274 BCE; the peace treaty they signed later is one of the oldest that survives whole.']] },
    'Kush': { src: ["Kingdom of Kush"], name: 'Kush', c: '#d9b08f', sub: 'Kingdom on the upper Nile', facts: [
      ['where', 'Up the Nile from Egypt, in what is now Sudan.'],
      ['history', 'Much of it was under Egypt’s rule in these centuries. Later Kush’s king Piye invaded Egypt, and his family ruled it as the Twenty-fifth Dynasty.']] },
    'Meroe': { src: ["Meroë", "Nubian pyramids"], name: 'Kush (Meroë)', short: 'Meroë', c: '#d9b08f', sub: 'Kingdom on the upper Nile', facts: [
      ['where', 'Up the Nile from Egypt, in what is now Sudan. Its capital was Meroë.'],
      ['fact', 'The Nubians built about 255 pyramids, more than double the number in Egypt. Over 200 stand at Meroë.']] },
    'Assyria': { src: ["Assyria"], name: 'Assyria', c: '#e3c3a8', sub: 'Kingdom in northern Mesopotamia', facts: [
      ['where', 'Upper Mesopotamia, in what is now northern Iraq.'],
      ['history', 'Its greatest empire, the Neo-Assyrian Empire, came later, from 911 to 609 BCE.']] },
    'Babylonia': { src: ["Babylonia", "Code of Hammurabi"], name: 'Babylonia', c: '#cdb2c9', sub: 'Kingdom in southern Mesopotamia', facts: [
      ['where', 'Around the city of Babylon, in central and southern Mesopotamia, now Iraq.'],
      ['history', 'Its king Hammurabi, about 1792–1750 BCE, is known for the Code of Hammurabi, a famous early set of laws.']] },
    'Elam': { src: ["Elam"], name: 'Elam', c: '#c9c0de', sub: 'Kingdom in southwest Iran', facts: [
      ['where', 'East of Babylonia, in what is now southwest Iran.']] },
    'Greek city-states': [
      { from: 'bc1500', to: 'bc1500', name: 'Mycenaean Greece', src: ["Mycenaean Greece", "Minoan civilization"], short: 'Mycenaeans', c: '#a9c8de', sub: 'Bronze Age Greek kingdoms', facts: [
        ['where', 'Southern Greece.'],
        ['history', 'A warrior elite ruled from palaces. Greek stories of the Trojan War are set in this time.'],
        ['fact', 'On the island of Crete just south, the Minoans built the great palace of Knossos.']] },
      { name: 'Greek city-states', src: ["Polis", "Greek colonisation"], short: 'Greeks', c: '#a9c8de', sub: 'Independent cities', facts: [
        ['where', 'Greece, its islands and the coast of what is now Turkey.'],
        ['gov', 'Not one country: many cities, each with its own government, like Athens and Sparta.'],
        ['history', 'They also built colonies around the Mediterranean and Black Sea, such as Massalia, now Marseille, and Cumae, near Naples.']] }],
    'Canaanite city-states': { src: ["Canaan", "Phoenician alphabet"], name: 'Canaanite city-states', short: 'Canaan', c: '#e8c9a0', sub: 'Small cities', facts: [
      ['where', 'Along the eastern Mediterranean coast: what is now Israel, Palestine, Lebanon and Syria.'],
      ['history', 'Egypt, the Hittites and others competed to control it. Its coast cities later became the Phoenicians, whose alphabet, one of the first, is an ancestor of the Greek and Latin alphabets.']] },
    'Achaemenid Empire': { src: ["Achaemenid Empire", "Battle of Marathon", "Battle of Salamis", "Royal Road"], name: 'Persian Empire', short: 'Persia', c: '#cdb2c9', sub: 'The Achaemenid Empire, 550–330 BCE', alt: ['Achaemenid Empire'], facts: [
      ['where', 'From Egypt and Turkey to India, with its heart in what is now Iran.'],
      ['history', 'Cyrus the Great founded it. Persia invaded Greece and lost, at Marathon in 490 BCE and at Salamis, under Xerxes, in 480 BCE.'],
      ['fact', 'Mounted messengers, changing horses at 111 stations, were meant to ride the Royal Road’s 2,700 km (1,700 miles) in nine days.']] },
    'Carthaginian Empire': { src: ["Carthage", "Hannibal"], name: 'Carthage', c: '#a9d3c6', sub: 'Trading empire', facts: [
      ['where', 'Its capital was near today’s Tunis in North Africa. It ruled coasts and islands across the western Mediterranean.'],
      ['history', 'Founded as a Phoenician colony. It fought Rome in the three Punic Wars; its general Hannibal crossed the Alps with war elephants to invade Italy.'],
      ['history', 'Rome destroyed the city in 146 BCE.']] },
    'Rome': { src: ["Roman Republic"], name: 'Rome', c: '#e6b9ae', sub: 'Roman Republic', facts: [
      ['where', 'Central Italy.'],
      ['gov', 'A republic from 509 BCE: Romans chose leaders instead of having a king.'],
      ['history', 'Still small in these years, it later conquered most of the Italian peninsula.']] },
    'Roman Empire': { src: ["Roman Empire"], name: 'Roman Empire', c: '#e6b9ae', sub: 'Ruled by emperors from 27 BCE', facts: [
      ['where', 'All around the Mediterranean Sea, from Britain to Egypt and from Spain to Syria.'],
      ['size', 'Biggest under Trajan, who died in 117 CE. It had perhaps 55–60 million people, a sixth to a quarter of everyone on Earth.'],
      ['history', 'Its western half fell in 476 CE. Its eastern half, the Byzantine Empire, lasted until 1453.'],
      ['lang', 'Latin, which later broke up into the Romance languages: Italian, French, Spanish, Portuguese and Romanian.']] },
    'Etrurians': { src: ["Etruscan civilization"], name: 'Etruscans', c: '#ecd5a8', sub: 'Cities in Italy', facts: [
      ['where', 'Central Italy north of Rome, roughly today’s Tuscany.'],
      ['history', 'Rome conquered their land, Etruria, in the 200s BCE.']] },
    'Samnites': { src: ["Samnites"], name: 'Samnites', c: '#e2dcb0', sub: 'Peoples of the Apennines', facts: [
      ['where', 'The mountains of south-central Italy.'],
      ['history', 'Fought three wars against Rome, and lost.']] },
    'Saba': { src: ["Sheba"], name: 'Saba (Sheba)', short: 'Saba', c: '#ead6a0', sub: 'Kingdom in southern Arabia', alt: ['Sheba'], facts: [
      ['where', 'In what is now Yemen.'],
      ['fact', 'It grew rich trading frankincense and myrrh. It is the Sheba of the Bible’s story of the Queen of Sheba.']] },
    'Empire of Alexander': { src: ["Alexander the Great", "Ptolemaic Kingdom"], name: 'Alexander’s Empire', short: 'Alexander’s Empire', c: '#f1c39a', sub: 'Macedonian empire, 336–323 BCE', facts: [
      ['where', 'From Greece and Egypt to India: everything Persia had ruled, and more.'],
      ['history', 'Alexander never lost a battle. He founded more than twenty cities; the greatest is Alexandria in Egypt.'],
      ['history', 'After he died his generals split it. One of them, Ptolemy, made Egypt his kingdom; his family ruled it until Cleopatra.']] },
    'Celts': { src: ["Celts"], name: 'Celts', c: '#cfdcb4', sub: 'Peoples of Iron Age Europe', facts: [
      ['where', 'Across much of Europe, from Spain, Britain and Ireland to central Europe.'],
      ['gov', 'Many tribes, never one country.'],
      ['lang', 'Irish, Scottish Gaelic, Welsh and Breton are Celtic languages still spoken today.']] },
    'Armenia': { src: ["Kingdom of Armenia (antiquity)"], name: 'Armenia', c: '#d6c2a4', sub: 'Kingdom', facts: [
      ['where', 'The Armenian Highlands.'],
      ['history', 'In 301 (or 314) CE it became the first state to make Christianity its official religion.']] },
    'Parthian Empire': { src: ["Parthian Empire", "Parthian shot"], name: 'Parthian Empire', short: 'Parthia', c: '#cdb2c9', sub: 'Empire in Iran, 247 BCE–224 CE', facts: [
      ['where', 'What is now Iran and Iraq.'],
      ['history', 'Rome’s great rival in the east. Its horse archers would turn in the saddle and shoot backward.']] },
    'Axum': { src: ["Kingdom of Aksum"], name: 'Aksum', c: '#d9c08f', sub: 'Kingdom in the Horn of Africa', alt: ['Axum'], facts: [
      ['where', 'In what is now northern Ethiopia and Eritrea.'],
      ['history', 'A great power on the trade route between Rome and India. It made its own coins and raised giant stone obelisks over royal tombs.']] },
    'Dacia': { src: ["Dacia"], name: 'Dacia', c: '#d7d0a0', sub: 'Kingdom', facts: [
      ['where', 'Centered in Transylvania, in today’s Romania.'],
      ['history', 'Rome conquered it in 106 CE.']] },
    'Nabatean Kingdom': { src: ["Nabataean Kingdom"], name: 'Nabataea', c: '#e9c7a5', sub: 'Kingdom in Arabia', facts: [
      ['where', 'What is now Jordan and northwest Arabia.'],
      ['fact', 'Petra was one of its main cities. Rome annexed it in 106 CE.']] },
    'Himyarite Kingdom': { src: ["Himyarite Kingdom"], name: 'Himyar', c: '#ead6a0', sub: 'Kingdom in southern Arabia', facts: [
      ['where', 'In what is now Yemen.']] },
    'Bosporan Kingdom': { src: ["Bosporan Kingdom"], name: 'Bosporan Kingdom', c: '#b9d3d9', sub: 'Greek kingdom', facts: [
      ['where', 'Around the Strait of Kerch, in Crimea and across the water.']] },
    'Bosporian Kingdom': { src: ["Bosporan Kingdom"], name: 'Bosporan Kingdom', c: '#b9d3d9', sub: 'Greek kingdom under Rome', facts: [
      ['where', 'Around the Strait of Kerch, in Crimea and across the water.']] },
    'Scythians': { src: ["Scythians"], name: 'Scythians', c: '#e3dcc0', sub: 'Horse peoples of the steppe', facts: [
      ['where', 'The grasslands north of the Black Sea.'],
      ['fact', 'Horse-riding nomads, known for fine goldwork, some of it found in their great burial mounds.']] },
  };
})();

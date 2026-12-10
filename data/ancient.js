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
    'Egypt': { name: 'Egypt', c: '#ecd08b', sub: 'Kingdom on the Nile', facts: [
      ['where', 'Along the Nile, from the sea up to Kush. Almost everyone lived within a few miles of the river.'],
      ['history', 'Already about 1,600 years old in 1500 BCE: it was united about 3100 BCE, and the Great Pyramids were built about 2500 BCE.'],
      ['people', 'Ruled by pharaohs. Hatshepsut, one of the few women pharaohs, ruled about 1479–1458 BCE.']] },
    'Hittites': { name: 'Hittite Empire', short: 'Hittites', c: '#b8d0a6', sub: 'Empire in Anatolia', facts: [
      ['where', 'The middle of what is now Turkey.'],
      ['history', 'Rivals of Egypt. After the battle of Kadesh, about 1274 BCE, the two signed one of the oldest peace treaties we know of.']] },
    'Kush': { name: 'Kush', c: '#d9b08f', sub: 'Kingdom on the upper Nile', facts: [
      ['where', 'Up the Nile from Egypt, in what is now Sudan.'],
      ['history', 'Egypt conquered Kush around this time. Later, about 730 BCE, Kush’s kings turned it around and ruled Egypt as pharaohs.']] },
    'Meroe': { name: 'Kush (Meroë)', short: 'Meroë', c: '#d9b08f', sub: 'Kingdom on the upper Nile', facts: [
      ['where', 'Up the Nile from Egypt, in what is now Sudan. Its capital was Meroë.'],
      ['fact', 'Sudan has more pyramids than Egypt: about 200 stand near Meroë.']] },
    'Assyria': { name: 'Assyria', c: '#e3c3a8', sub: 'Kingdom in northern Mesopotamia', facts: [
      ['where', 'On the upper Tigris River, in what is now northern Iraq.'],
      ['history', 'Small in 1500 BCE. About 700 years later it would build a huge empire.']] },
    'Babylonia': { name: 'Babylonia', c: '#cdb2c9', sub: 'Kingdom in southern Mesopotamia', facts: [
      ['where', 'Between the Tigris and Euphrates rivers, in what is now southern Iraq.'],
      ['history', 'About 250 years earlier its king Hammurabi wrote one of the first sets of laws.']] },
    'Elam': { name: 'Elam', c: '#c9c0de', sub: 'Kingdom in southwest Iran', facts: [
      ['where', 'East of Babylonia, in what is now southwest Iran.']] },
    'Greek city-states': [
      { from: 'bc1500', to: 'bc1500', name: 'Mycenaean Greece', short: 'Mycenaeans', c: '#a9c8de', sub: 'Bronze Age Greek kingdoms', facts: [
        ['where', 'Southern Greece.'],
        ['history', 'Warrior kings ruled from palaces like Mycenae. The stories of the Trojan War remember this time.'],
        ['fact', 'On the island of Crete just south, the Minoans built the great palace of Knossos.']] },
      { name: 'Greek city-states', short: 'Greeks', c: '#a9c8de', sub: 'Independent cities', facts: [
        ['where', 'Greece, its islands and the coast of what is now Turkey.'],
        ['gov', 'Not one country: hundreds of cities, each with its own government. Athens and Sparta were the most famous.'],
        ['history', 'They also built colonies around the Mediterranean and Black Sea, such as Marseille and Naples.']] }],
    'Canaanite city-states': { name: 'Canaanite city-states', short: 'Canaan', c: '#e8c9a0', sub: 'Small cities', facts: [
      ['where', 'Along the eastern Mediterranean coast: what is now Israel, Palestine, Lebanon and Syria.'],
      ['history', 'Mostly under Egypt’s rule in 1500 BCE. Its coast cities later became the Phoenicians, who invented the alphabet we use.']] },
    'Achaemenid Empire': { name: 'Persian Empire', short: 'Persia', c: '#cdb2c9', sub: 'The Achaemenid Empire, 550–330 BCE', alt: ['Achaemenid Empire'], facts: [
      ['where', 'From Egypt and Turkey to India, with its heart in what is now Iran.'],
      ['history', 'Cyrus the Great founded it. Darius and Xerxes invaded Greece and lost, at Marathon in 490 BCE and Salamis in 480 BCE.'],
      ['fact', 'A royal road with relay riders carried messages 2,700 km (1,700 miles) in about a week.']] },
    'Carthaginian Empire': { name: 'Carthage', c: '#a9d3c6', sub: 'Trading empire', facts: [
      ['where', 'Its capital was near today’s Tunis in North Africa. It ruled coasts and islands across the western Mediterranean.'],
      ['history', 'Founded by Phoenician sailors. It fought Rome in three wars; its general Hannibal crossed the Alps with elephants in 218 BCE.'],
      ['history', 'Rome destroyed the city in 146 BCE.']] },
    'Rome': { name: 'Rome', c: '#e6b9ae', sub: 'Roman Republic', facts: [
      ['where', 'Central Italy.'],
      ['gov', 'A republic from 509 BCE: Romans chose leaders instead of having a king.'],
      ['history', 'Still small in these years, it would take over all of Italy by about 270 BCE.']] },
    'Roman Empire': { name: 'Roman Empire', c: '#e6b9ae', sub: 'Ruled by emperors from 27 BCE', facts: [
      ['where', 'All around the Mediterranean Sea, from Britain to Egypt and from Spain to Syria.'],
      ['size', 'Biggest in 117 CE, with maybe 60 million people, about one person in four on Earth.'],
      ['history', 'Its western half fell in 476 CE. Its eastern half, the Byzantine Empire, lasted until 1453.'],
      ['lang', 'Latin, which became Italian, French, Spanish, Portuguese and Romanian.']] },
    'Etrurians': { name: 'Etruscans', c: '#ecd5a8', sub: 'Cities in Italy', facts: [
      ['where', 'Central Italy, north of Rome: today’s Tuscany is named for them.'],
      ['history', 'Rome’s last kings were Etruscan. Rome took over their cities by about 260 BCE.']] },
    'Samnites': { name: 'Samnites', c: '#e2dcb0', sub: 'Peoples of the Apennines', facts: [
      ['where', 'The mountains of south-central Italy.'],
      ['history', 'Fought three wars against Rome, and lost.']] },
    'Saba': { name: 'Saba (Sheba)', short: 'Saba', c: '#ead6a0', sub: 'Kingdom in southern Arabia', alt: ['Sheba'], facts: [
      ['where', 'In what is now Yemen.'],
      ['fact', 'It grew rich trading frankincense and myrrh. It is the Sheba of the story of the Queen of Sheba.']] },
    'Empire of Alexander': { name: 'Alexander’s Empire', short: 'Alexander’s Empire', c: '#f1c39a', sub: 'Macedonian empire, 336–323 BCE', facts: [
      ['where', 'From Greece and Egypt to India: everything Persia had ruled, and more.'],
      ['history', 'Alexander never lost a battle. He founded about 20 cities named after himself; the greatest is Alexandria in Egypt.'],
      ['history', 'After he died his generals split it. One of them, Ptolemy, made Egypt his kingdom; Cleopatra was his descendant.']] },
    'Celts': { name: 'Celts', c: '#cfdcb4', sub: 'Peoples of Iron Age Europe', facts: [
      ['where', 'Across much of Europe, from Ireland and Spain to the Danube.'],
      ['gov', 'Many tribes, each with its own chiefs, never one country.'],
      ['lang', 'Irish, Scottish Gaelic, Welsh and Breton come from Celtic languages.']] },
    'Armenia': { name: 'Armenia', c: '#d6c2a4', sub: 'Kingdom', facts: [
      ['where', 'The mountains between the Black Sea and the Caspian Sea.'],
      ['history', 'In 301 CE it became the first country to make Christianity its official religion.']] },
    'Parthian Empire': { name: 'Parthian Empire', short: 'Parthia', c: '#cdb2c9', sub: 'Empire in Iran, 247 BCE–224 CE', facts: [
      ['where', 'What is now Iran and Iraq.'],
      ['history', 'Rome’s great rival in the east. Its horse archers would turn in the saddle and shoot backward.']] },
    'Axum': { name: 'Aksum', c: '#d9c08f', sub: 'Kingdom in the Horn of Africa', alt: ['Axum'], facts: [
      ['where', 'In what is now northern Ethiopia and Eritrea.'],
      ['history', 'A great trading power on the Red Sea, with its own coins and tall carved stone towers.']] },
    'Dacia': { name: 'Dacia', c: '#d7d0a0', sub: 'Kingdom', facts: [
      ['where', 'What is now Romania.'],
      ['history', 'Rome conquered it in 106 CE. Romanian, a language that comes from Latin, is the result.']] },
    'Nabatean Kingdom': { name: 'Nabataea', c: '#e9c7a5', sub: 'Kingdom in Arabia', facts: [
      ['where', 'What is now Jordan and northwest Saudi Arabia.'],
      ['fact', 'Its capital, Petra, was carved into red rock cliffs. Rome took it over in 106 CE.']] },
    'Himyarite Kingdom': { name: 'Himyar', c: '#ead6a0', sub: 'Kingdom in southern Arabia', facts: [
      ['where', 'In what is now Yemen.']] },
    'Bosporan Kingdom': { name: 'Bosporan Kingdom', c: '#b9d3d9', sub: 'Greek kingdom', facts: [
      ['where', 'Around the Strait of Kerch, in Crimea and across the water.']] },
    'Bosporian Kingdom': { name: 'Bosporan Kingdom', c: '#b9d3d9', sub: 'Greek kingdom under Rome', facts: [
      ['where', 'Around the Strait of Kerch, in Crimea and across the water.']] },
    'Scythians': { name: 'Scythians', c: '#e3dcc0', sub: 'Horse peoples of the steppe', facts: [
      ['where', 'The grasslands north of the Black Sea.'],
      ['fact', 'They rode horses and buried their kings with gold.']] },
  };
})();

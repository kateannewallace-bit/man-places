// Asia: countries, water, land and cities. The first fact, "where," is a memory hook for finding the place on the map.
// Each fact is [tag, text]. Names follow US State Department usage. Russia is taught with Europe; here it is grey land to the north.
(function () {
  const C = (a3, name, cap, facts, extra) => place('c-' + a3, Object.assign({ name, kind: 'country', sub: 'Country', cap, facts }, extra || {}));
  const p = (id, name, sub, facts, extra) => place(id, Object.assign({ name, sub, facts }, extra || {}));
  const c = (id, name, at, sub, facts, extra) => place(id, Object.assign({ name, at, kind: 'city', sub, facts }, extra || {}));

  // ---------- East Asia ----------
  C('CHN', 'China', 'Beijing', [
    ['where', 'The giant in the east, from the Himalayas to the Pacific.'],
    ['name', 'In Chinese it is Zhongguo, often translated as “Middle Kingdom.”'],
    ['people', 'About 1.4 billion people, second only to India.'],
    ['lang', 'Mandarin Chinese. Written Chinese uses thousands of characters instead of an alphabet.'],
    ['fact', 'The whole country runs on one time zone, though it is as wide as the United States.'],
    ['history', 'The Great Wall was built and rebuilt over 2,000 years to keep out raiders from the north.'],
  ]);
  C('JPN', 'Japan', 'Tokyo', [
    ['where', 'The curving chain of islands along the far eastern edge.'],
    ['name', 'Nihon, “origin of the sun,” so it is called the Land of the Rising Sun.'],
    ['nature', 'Earthquakes and volcanoes are common; Mount Fuji is a volcano.'],
    ['fact', 'Tokyo’s metro area, about 37 million people, is the biggest in the world.'],
  ]);
  C('KOR', 'South Korea', 'Seoul', [
    ['where', 'The bottom half of the Korean Peninsula.'],
    ['name', 'From Goryeo, an old Korean kingdom.'],
    ['lang', 'Korean, written in Hangul, an alphabet King Sejong had invented in 1443.'],
    ['fact', 'K-pop and Korean TV shows are watched all over the world.'],
  ], { alt: ['Korea', 'Republic of Korea'] });
  C('PRK', 'North Korea', 'Pyongyang', [
    ['where', 'The top half of the Korean Peninsula, next to China.'],
    ['name', 'North Koreans call the country Joseon, often translated as “morning calm.”'],
    ['gov', 'Ruled by the same family since 1948, and closed off from most of the world.'],
  ]);
  C('MNG', 'Mongolia', 'Ulaanbaatar', [
    ['where', 'The big landlocked one between Russia and China.'],
    ['name', '“Land of the Mongols.”'],
    ['history', 'Genghis Khan’s Mongol Empire, in the 1200s, was the largest connected land empire ever.'],
    ['people', 'The most thinly populated country in the world; many people still live in round felt tents called gers.'],
  ], { capAlt: ['Ulan Bator'] });
  C('TWN', 'Taiwan', 'Taipei', [
    ['where', 'The island off China’s southeast coast.'],
    ['belongs', 'It governs itself; China claims it.'],
    ['fact', 'It makes most of the world’s most advanced computer chips.'],
  ], { sub: 'Self-governing island, claimed by China' });

  // ---------- Southeast Asia ----------
  C('VNM', 'Vietnam', 'Hanoi', [
    ['where', 'The long S down the east side of Indochina.'],
    ['name', '“Viet of the South.”'],
    ['fact', 'The world’s second-biggest coffee grower, after Brazil.'],
    ['nature', 'Ha Long Bay has about 1,600 limestone islands rising out of the sea.'],
  ]);
  C('LAO', 'Laos', 'Vientiane', [
    ['where', 'Landlocked, between Vietnam and Thailand.'],
    ['nature', 'The Mekong River runs along much of its western border.'],
  ]);
  C('KHM', 'Cambodia', 'Phnom Penh', [
    ['where', 'Below Laos, between Thailand and Vietnam.'],
    ['name', '“Land of the sons of Kambu,” a legendary wise man.'],
    ['history', 'Angkor Wat, the largest religious monument in the world, is on its flag.'],
  ]);
  C('THA', 'Thailand', 'Bangkok', [
    ['where', 'Shaped like an elephant’s head, with its trunk hanging down the Malay Peninsula.'],
    ['name', 'Thai is traditionally said to mean “free man.”'],
    ['history', 'The only country in Southeast Asia never ruled by a European power.'],
    ['lang', 'Thai.'],
  ]);
  C('MMR', 'Burma', 'Naypyidaw', [
    ['where', 'The big one between India and Thailand, on the Bay of Bengal.'],
    ['name', 'Also called Myanmar, the name its government uses. The US government calls it Burma.'],
    ['nature', 'The Irrawaddy River runs down its middle.'],
  ], { alt: ['Myanmar'], capAlt: ['Nay Pyi Taw'] });
  C('MYS', 'Malaysia', 'Kuala Lumpur', [
    ['where', 'Two parts: the bottom of the Malay Peninsula, and the top of Borneo.'],
    ['name', '“Land of the Malays.”'],
    ['fact', 'The Petronas Towers in Kuala Lumpur were the world’s tallest buildings from 1998 to 2004.'],
  ]);
  C('SGP', 'Singapore', 'Singapore', [
    ['where', 'The dot at the very tip of the Malay Peninsula.'],
    ['name', 'From the Sanskrit for “Lion City.”'],
    ['fact', 'A city that is also a country, and one of the busiest ports in the world.'],
  ]);
  C('IDN', 'Indonesia', 'Jakarta', [
    ['where', 'The long chain of islands along the equator, from Sumatra to half of New Guinea.'],
    ['name', '“Indian islands,” from Greek.'],
    ['size', 'About 17,000 islands, the most of any country.'],
    ['people', 'Over 290 million people, the fourth most in the world.'],
    ['fact', 'It is building a new capital, Nusantara, on Borneo.'],
  ]);
  C('PHL', 'Philippines', 'Manila', [
    ['where', 'The cluster of islands north of Borneo, facing the Pacific.'],
    ['name', 'Named after King Philip II of Spain.'],
    ['size', 'About 7,600 islands.'],
    ['lang', 'Filipino and English.'],
  ]);
  C('BRN', 'Brunei', 'Bandar Seri Begawan', [
    ['where', 'Two small pieces on Borneo’s north coast, wrapped in Malaysia.'],
    ['name', 'Its full name, Brunei Darussalam, includes the Arabic for “Abode of Peace.”'],
    ['gov', 'Ruled by a sultan, rich from oil.'],
  ]);
  C('TLS', 'Timor-Leste', 'Dili', [
    ['where', 'The eastern half of the island of Timor, near the end of the Indonesian chain.'],
    ['name', 'Both words mean “east”: Timor in Malay, Leste in Portuguese.'],
    ['history', 'Independent in 2002, the first new country of the 21st century.'],
    ['lang', 'Tetum and Portuguese.'],
  ], { alt: ['East Timor'] });

  // ---------- South Asia ----------
  C('IND', 'India', 'New Delhi', [
    ['where', 'The big triangle pointing down into the Indian Ocean.'],
    ['name', 'From the Indus River, called Sindhu in Sanskrit.'],
    ['people', 'Over 1.4 billion people, the most of any country since 2023.'],
    ['lang', 'Hindi and English, plus 20 other official languages.'],
    ['fact', 'Indian mathematicians gave the world the zero and the digits we write numbers with.'],
  ]);
  C('PAK', 'Pakistan', 'Islamabad', [
    ['where', 'West of India, along the Indus River down to the Arabian Sea.'],
    ['name', '“Land of the pure”: pak is “pure” in Persian, and -stan is “land.”'],
    ['nature', 'K2, the second-highest mountain on Earth, is on its border with China.'],
    ['lang', 'Urdu and English.'],
  ]);
  C('BGD', 'Bangladesh', 'Dhaka', [
    ['where', 'Almost surrounded by India, at the top of the Bay of Bengal.'],
    ['name', '“Country of Bengal.”'],
    ['nature', 'Built on the huge delta of the Ganges and Brahmaputra rivers.'],
    ['people', 'About 170 million people in a country the size of Iowa.'],
  ]);
  C('NPL', 'Nepal', 'Kathmandu', [
    ['where', 'The long one along the Himalayas, between India and China.'],
    ['name', 'Perhaps “home at the foot of the mountain.”'],
    ['nature', 'Eight of the world’s ten highest mountains, including Mount Everest.'],
    ['fact', 'The only country whose flag is not a rectangle: two stacked triangles.'],
  ]);
  C('BTN', 'Bhutan', 'Thimphu', [
    ['where', 'The small one in the Himalayas, east of Nepal.'],
    ['name', 'Its own name, Druk Yul, means “Land of the Thunder Dragon.”'],
    ['fact', 'It measures Gross National Happiness. A dragon is on its flag.'],
  ]);
  C('LKA', 'Sri Lanka', 'Sri Jayawardenepura Kotte', [
    ['where', 'The teardrop island off India’s southern tip.'],
    ['fact', 'Famous for tea. Colombo is its biggest city.'],
  ], { capAlt: ['Kotte', 'Colombo'] });
  C('MDV', 'Maldives', 'Malé', [
    ['where', 'Tiny rings of coral islands far out in the Indian Ocean, southwest of India.'],
    ['name', 'Perhaps “garland of islands,” from Sanskrit.'],
    ['nature', 'The lowest country in the world, on average about 1.5 m (5 feet) above the sea.'],
  ], { capAlt: ['Male'] });
  C('AFG', 'Afghanistan', 'Kabul', [
    ['where', 'Landlocked, between Iran and Pakistan, with a thin finger reaching east to China.'],
    ['name', '“Land of the Afghans.” The ending -stan is Persian for “place of.”'],
    ['nature', 'The Hindu Kush mountains cover much of it.'],
  ]);

  // ---------- Central Asia ----------
  C('KAZ', 'Kazakhstan', 'Astana', [
    ['where', 'The huge one across the top, between the Caspian Sea and China.'],
    ['name', 'Kazakh probably comes from a Turkic word for “free” or “wanderer.”'],
    ['size', 'The largest landlocked country in the world.'],
    ['history', 'Yuri Gagarin, the first person in space, launched from Baikonur here in 1961.'],
  ]);
  C('UZB', 'Uzbekistan', 'Tashkent', [
    ['where', 'Below Kazakhstan, between the Amu Darya and Syr Darya rivers.'],
    ['fact', 'One of only two countries surrounded only by landlocked countries. Liechtenstein is the other.'],
    ['history', 'Samarkand and Bukhara were great cities of the Silk Road.'],
  ]);
  C('TKM', 'Turkmenistan', 'Ashgabat', [
    ['where', 'Along the Caspian Sea, above Iran.'],
    ['name', '“Land of the Turkmen.”'],
    ['nature', 'Most of it is the Karakum Desert. A gas crater there, the Door to Hell, has been burning since 1971.'],
  ]);
  C('KGZ', 'Kyrgyzstan', 'Bishkek', [
    ['where', 'Mountainous, between Kazakhstan and China.'],
    ['name', 'Kyrgyz may mean “forty tribes.”'],
    ['nature', 'Almost all mountains: the Tian Shan. Lake Issyk-Kul never freezes.'],
  ]);
  C('TJK', 'Tajikistan', 'Dushanbe', [
    ['where', 'Mountainous, below Kyrgyzstan and above Afghanistan.'],
    ['nature', 'Mostly the Pamir Mountains, the “roof of the world.”'],
  ]);

  // ---------- West Asia ----------
  C('TUR', 'Türkiye', 'Ankara', [
    ['where', 'The wide one bridging Europe and Asia, between the Black Sea and the Mediterranean.'],
    ['name', '“Land of the Turks.” Also called Turkey. It asked to be called Türkiye in 2022.'],
    ['fact', 'Istanbul, its biggest city, sits on both continents.'],
  ], { alt: ['Turkey', 'Turkiye'] });
  C('CYP', 'Cyprus', 'Nicosia', [
    ['where', 'The island at the east end of the Mediterranean, below Türkiye.'],
    ['name', 'Copper is named after Cyprus: Romans called it “metal of Cyprus.”'],
    ['history', 'Divided since 1974. The north is run by Turkish Cypriots and recognized only by Türkiye.'],
  ]);
  C('GEO', 'Georgia', 'Tbilisi', [
    ['where', 'On the Black Sea, below the Caucasus Mountains.'],
    ['name', 'Georgians call it Sakartvelo, “land of Kartvelians.”'],
    ['fact', 'People there have made wine for about 8,000 years, some of the oldest in the world.'],
    ['lang', 'Georgian, with its own curly alphabet.'],
  ], { sub: 'Country (not the US state)' });
  C('ARM', 'Armenia', 'Yerevan', [
    ['where', 'Small and landlocked, just below Georgia.'],
    ['name', 'Traditionally named after Aram, a legendary ancestor.'],
    ['history', 'In 301 it became the first country to make Christianity its official religion.'],
    ['nature', 'Mount Ararat, a symbol of Armenia, can be seen from Yerevan, across the border in Türkiye.'],
  ]);
  C('AZE', 'Azerbaijan', 'Baku', [
    ['where', 'On the Caspian Sea, east of Georgia and Armenia.'],
    ['name', 'From Atropates, who governed the area under Alexander the Great.'],
    ['name', 'Called the land of fire: gas leaking from the ground has kept a hillside burning for centuries.'],
  ]);
  C('IRN', 'Iran', 'Tehran', [
    ['where', 'The big one between the Caspian Sea and the Persian Gulf.'],
    ['name', '“Land of the Aryans,” an ancient name Iranians used for themselves. Outsiders long called it Persia.'],
    ['lang', 'Persian (Farsi).'],
  ]);
  C('IRQ', 'Iraq', 'Baghdad', [
    ['where', 'Between the Tigris and Euphrates rivers, at the top of the Persian Gulf.'],
    ['name', 'Perhaps from a Persian word for “lowlands.”'],
    ['history', 'Ancient Mesopotamia, where writing was invented about 5,000 years ago.'],
  ]);
  C('SYR', 'Syria', 'Damascus', [
    ['where', 'On the Mediterranean, just below Türkiye.'],
    ['name', 'From Assyria, the ancient empire next door.'],
    ['history', 'Damascus is one of the oldest cities in the world that people have always lived in.'],
    ['belongs', 'The Golan Heights, in its southwest corner, is part of Syria by UN rulings. Israel has held it since the 1967 war.'],
  ]);
  C('LBN', 'Lebanon', 'Beirut', [
    ['where', 'The small strip on the Mediterranean between Syria and Israel.'],
    ['name', 'From a word for “white,” after its snowy peaks.'],
    ['fact', 'A cedar tree is on its flag.'],
  ]);
  C('ISR', 'Israel', 'Jerusalem', [
    ['where', 'The narrow one at the eastern end of the Mediterranean, next to Egypt’s Sinai.'],
    ['name', 'Another name for Jacob in the Bible. It means “God persists” or “God rules.”'],
    ['gov', 'Israel calls Jerusalem its capital. The UN says the city’s status is still to be settled, so most countries keep their embassies in Tel Aviv.'],
    ['belongs', 'Since the 1967 war Israel has occupied the West Bank, East Jerusalem and the Golan Heights. The UN and the European Union count these as occupied land, not part of Israel.'],
    ['nature', 'The Dead Sea, on its border with Jordan, is the lowest land on Earth.'],
    ['lang', 'Hebrew and Arabic.'],
  ]);
  C('PSX', 'Palestine', 'East Jerusalem', [
    ['where', 'Two separate pieces: the West Bank, west of the Jordan River, and the Gaza Strip on the coast by Egypt.'],
    ['belongs', 'The State of Palestine is a UN observer state, recognized by about three-quarters of the world’s countries. The UN counts its land as occupied by Israel.'],
    ['gov', 'Palestine names East Jerusalem as its capital; its government works from Ramallah.'],
    ['fact', 'The European Union does not recognize it as a bloc, but many EU members do, including Sweden, Spain, Ireland and France.'],
  ], { sub: 'UN observer state', alt: ['State of Palestine', 'Palestinian Territories', 'West Bank and Gaza'], capAlt: ['Ramallah', 'Jerusalem'] });
  C('JOR', 'Jordan', 'Amman', [
    ['where', 'East of Israel, with a tiny bit of coast on the Red Sea’s Gulf of Aqaba.'],
    ['name', 'Named after the Jordan River, probably “flow down.”'],
    ['history', 'Petra, a city carved into rose-pink cliffs over 2,000 years ago.'],
  ]);
  C('SAU', 'Saudi Arabia', 'Riyadh', [
    ['where', 'The big one filling most of the Arabian Peninsula.'],
    ['name', 'Named after its royal family, the House of Saud.'],
    ['fact', 'Mecca, the holiest city of Islam, is here.'],
    ['nature', 'It has no rivers that flow all year.'],
  ]);
  C('YEM', 'Yemen', 'Sanaa', [
    ['where', 'The bottom corner of Arabia, at the mouth of the Red Sea.'],
    ['name', 'Probably “the south.”'],
    ['fact', 'Shibam, a walled town of mud-brick towers, is called the Manhattan of the desert.'],
  ]);
  C('OMN', 'Oman', 'Muscat', [
    ['where', 'The southeast corner of Arabia, on the Arabian Sea.'],
    ['fact', 'A separate little piece, Musandam, guards the Strait of Hormuz.'],
  ]);
  C('ARE', 'United Arab Emirates', 'Abu Dhabi', [
    ['where', 'On the Persian Gulf, between Saudi Arabia and Oman.'],
    ['name', 'Named for its seven emirates, lands each ruled by an emir.'],
    ['gov', 'Seven emirates, each ruled by its own emir.'],
    ['fact', 'Dubai’s Burj Khalifa is the tallest building in the world, 828 m (2,717 feet).'],
  ], { alt: ['UAE', 'Emirates'] });
  C('QAT', 'Qatar', 'Doha', [
    ['where', 'The thumb poking north into the Persian Gulf.'],
    ['fact', 'It hosted the 2022 soccer World Cup.'],
  ]);
  C('BHR', 'Bahrain', 'Manama', [
    ['where', 'A tiny island in the Persian Gulf beside Qatar, joined to Saudi Arabia by a long causeway.'],
    ['name', '“The two seas” in Arabic.'],
  ]);
  C('KWT', 'Kuwait', 'Kuwait City', [
    ['where', 'The small one at the very top of the Persian Gulf.'],
    ['name', '“Fortress built near water,” from Arabic.'],
  ]);

  // ---------- water ----------
  p('w-indian-ocean', 'Indian Ocean', 'Ocean', [['where', 'Below India, from Africa to Indonesia.'], ['name', 'Named after India, which juts into it.'], ['size', 'The third-largest ocean, and the warmest.']], { alt: ['Indian'] });
  p('w-pacific-as', 'Pacific Ocean', 'Ocean', [['where', 'East of Japan and the Philippines.'], ['name', '“Peaceful”: Magellan’s name for it, after calm water followed the storms off Cape Horn.'], ['size', 'The biggest ocean, bigger than all the land on Earth put together.']], { alt: ['Pacific'] });
  p('w-caspian-sea', 'Caspian Sea', 'Lake', [['where', 'The big closed sea between Europe and Asia, with Iran at the bottom.'], ['name', 'Named after the Caspi, an ancient people who lived beside it.'], ['size', 'The largest lake in the world, even though it is called a sea and is salty.']], { alt: ['Caspian'] });
  p('w-arabian-sea', 'Arabian Sea', 'Sea', [['where', 'Between Arabia and India.']]);
  p('w-bay-of-bengal', 'Bay of Bengal', 'Bay', [['where', 'The big bay on India’s east side.'], ['size', 'The largest bay in the world.']]);
  p('w-persian-gulf', 'Persian Gulf', 'Gulf', [['where', 'The gulf between Arabia and Iran.'], ['fact', 'Much of the world’s oil comes from around its shores.']], { alt: ['Arabian Gulf'] });
  p('w-gulf-of-oman', 'Gulf of Oman', 'Gulf', [['where', 'The gulf between Oman and Iran, leading to the Strait of Hormuz.']]);
  p('w-strait-of-hormuz', 'Strait of Hormuz', 'Strait', [['where', 'The narrow gate into the Persian Gulf, between Iran and Oman.'], ['fact', 'About a fifth of the world’s oil passes through it.']]);
  p('w-south-china-sea', 'South China Sea', 'Sea', [['where', 'Between Vietnam, the Philippines and Borneo.'], ['name', 'Its old Chinese name means “South Sea.”']]);
  p('w-east-china-sea', 'East China Sea', 'Sea', [['where', 'Between China, Taiwan and southern Japan.'], ['name', 'In Chinese it is simply the “East Sea.”']]);
  p('w-yellow-sea', 'Yellow Sea', 'Sea', [['where', 'Between China and Korea.'], ['name', 'Named for the yellow silt the Yellow River pours into it.']]);
  p('w-bohai-sea', 'Bohai Sea', 'Sea', [['where', 'The inner arm of the Yellow Sea, near Beijing.']]);
  p('w-sea-of-japan', 'Sea of Japan', 'Sea', [['where', 'Between Japan and Korea.'], ['name', 'Koreans call it the East Sea.']], { alt: ['East Sea'] });
  p('w-philippine-sea', 'Philippine Sea', 'Sea', [['where', 'The open sea east of the Philippines and Taiwan.'], ['nature', 'The Mariana Trench, the deepest place in the ocean, is at its eastern edge.']]);
  p('w-java-sea', 'Java Sea', 'Sea', [['where', 'Between Borneo and Java.']]);
  p('w-andaman-sea', 'Andaman Sea', 'Sea', [['where', 'East of the Bay of Bengal, along Burma and Thailand.']]);
  p('w-gulf-of-thailand', 'Gulf of Thailand', 'Gulf', [['where', 'The gulf between the elephant’s trunk of Thailand and Cambodia.'], ['name', 'It was the Gulf of Siam when Thailand was called Siam.']]);
  p('w-gulf-of-tonkin', 'Gulf of Tonkin', 'Gulf', [['where', 'Between northern Vietnam and Hainan island.'], ['name', 'Tonkin means “eastern capital,” an old name for Hanoi. Tokyo means the same.']]);
  p('w-strait-of-malacca', 'Strait of Malacca', 'Strait', [['where', 'The long channel between the Malay Peninsula and Sumatra.'], ['fact', 'One of the busiest shipping lanes in the world.']]);
  p('w-celebes-sea', 'Celebes Sea', 'Sea', [['where', 'Between the southern Philippines and Sulawesi.']]);
  p('w-sulu-sea', 'Sulu Sea', 'Sea', [['where', 'Inside the Philippines, above Borneo.']]);
  p('w-banda-sea', 'Banda Sea', 'Sea', [['where', 'In the east of Indonesia, near the Spice Islands.']]);
  p('w-taiwan-strait', 'Taiwan Strait', 'Strait', [['where', 'Between Taiwan and China.']]);
  p('w-korea-strait', 'Korea Strait', 'Strait', [['where', 'Between the bottom of Korea and Japan.']]);
  p('w-laccadive-sea', 'Laccadive Sea', 'Sea', [['where', 'Off India’s southwest coast, by the Maldives.'], ['name', 'Named for the Laccadive Islands in its northwest.']]);
  p('l-lake-baikal', 'Lake Baikal', 'Lake', [['where', 'The long crescent lake in Siberia, Russia, north of Mongolia.'], ['size', 'The deepest and oldest lake in the world. It holds about a fifth of all the fresh lake water on Earth.']], { alt: ['Baikal'] });
  p('l-lake-balkhash', 'Lake Balkhash', 'Lake', [['where', 'The long lake in eastern Kazakhstan.'], ['name', 'From a word for tussocks, or clumps of grass, in a swamp.'], ['nature', 'Fresh water at one end, salty at the other.']]);
  p('l-issyk-kul', 'Issyk-Kul', 'Lake', [['where', 'High in the mountains of Kyrgyzstan.'], ['name', '“Warm lake”: it rarely freezes, even in winter.']], { alt: ['Lake Issyk-Kul'] });
  p('l-aral-sea', 'Aral Sea', 'Lake', [['where', 'Between Kazakhstan and Uzbekistan.'], ['name', '“Sea of Islands”: over 1,100 islands once dotted it.'], ['history', 'Once the fourth-largest lake in the world, it has mostly dried up since its rivers were used to water cotton fields.']]);
  p('l-dead-sea', 'Dead Sea', 'Lake', [['where', 'Between Israel and Jordan.'], ['name', 'Named for its salt: plants and animals cannot thrive in it.'], ['nature', 'Its shore is the lowest land on Earth, and the water is so salty you float.']]);
  p('l-qinghai-lake', 'Qinghai Lake', 'Lake', [['where', 'On the Tibetan Plateau in western China.'], ['name', '“Blue Sea” or “Green Sea” in Chinese.'], ['size', 'China’s largest lake.']]);
  p('l-tonle-sap', 'Tonlé Sap', 'Lake', [['where', 'In the middle of Cambodia.'], ['name', '“Fresh River” in Khmer, though it is often translated as “Great Lake.”'], ['nature', 'In the rainy season its river flows backward, and the lake grows about five times bigger.']], { alt: ['Tonle Sap'] });
  p('l-lake-khovsgol', 'Lake Khövsgöl', 'Lake', [['where', 'In northern Mongolia.']], { alt: ['Lake Khovsgol'] });
  p('l-sea-of-galilee', 'Sea of Galilee', 'Lake', [['where', 'In northern Israel, on the Jordan River.'], ['name', 'Its Hebrew name, Kinneret, comes from an ancient city of that name.']]);
  p('l-lake-van', 'Lake Van', 'Lake', [['where', 'In eastern Türkiye.'], ['size', 'Türkiye’s largest lake, very salty and alkaline.']]);
  p('l-lake-biwa', 'Lake Biwa', 'Lake', [['where', 'In Japan, near Kyoto.'], ['name', 'Shaped like a biwa, a Japanese stringed instrument.'], ['size', 'Japan’s largest lake.']]);
  p('r-yangtze-river', 'Yangtze River', 'River', [['where', 'Across the middle of China, from Tibet to the sea at Shanghai.'], ['name', 'In Chinese it is Chang Jiang, “Long River.”'], ['size', 'The longest river in Asia, about 6,300 km (3,900 miles).']], { alt: ['Yangtze', 'Chang Jiang'] });
  p('r-yellow-river', 'Yellow River', 'River', [['where', 'The big loop across northern China to the Bohai Sea.'], ['name', 'Named for the yellow silt it picks up crossing the Loess Plateau.'], ['history', 'Chinese civilization began along it.']], { alt: ['Huang He'] });
  p('r-mekong-river', 'Mekong River', 'River', [['where', 'From Tibet down through Laos, Cambodia and Vietnam to the South China Sea.'], ['name', 'The “Khong” in its name is an old word for “river.”']], { alt: ['Mekong'] });
  p('r-ganges-river', 'Ganges River', 'River', [['where', 'Across northern India from the Himalayas to the Bay of Bengal.'], ['fact', 'Sacred to Hindus, who call it Ganga.']], { alt: ['Ganges', 'Ganga'] });
  p('r-indus-river', 'Indus River', 'River', [['where', 'From Tibet down through Pakistan to the Arabian Sea.'], ['name', 'Sindhu in Sanskrit. India is named after it.']], { alt: ['Indus'] });
  p('r-brahmaputra-river', 'Brahmaputra River', 'River', [['where', 'Across southern Tibet, around the end of the Himalayas, and down through India to Bangladesh.'], ['name', '“Son of Brahma,” a Hindu god, in Sanskrit.']], { alt: ['Brahmaputra'] });
  p('r-euphrates-river', 'Euphrates River', 'River', [['where', 'From Türkiye through Syria and Iraq to the Persian Gulf.'], ['history', 'One of the two rivers of Mesopotamia.']], { alt: ['Euphrates'] });
  p('r-tigris-river', 'Tigris River', 'River', [['where', 'The Euphrates’ eastern partner, through Baghdad.'], ['name', 'Probably from ancient words for “running water.”']], { alt: ['Tigris'] });
  p('r-shatt-al-arab', 'Shatt al-Arab', 'River', [['where', 'Where the Tigris and Euphrates join, flowing into the Persian Gulf.'], ['name', '“River of the Arabs” in Arabic. Iranians call it Arvand Rud, “Valiant River.”']], { alt: ['Shatt al Arab'] });
  p('r-irrawaddy-river', 'Irrawaddy River', 'River', [['where', 'Down the middle of Burma.']], { alt: ['Irrawaddy', 'Ayeyarwady'] });
  p('r-salween-river', 'Salween River', 'River', [['where', 'From Tibet down through eastern Burma.'], ['name', 'China calls it the Nu, after the Nu people. The word also means “angry.”']], { alt: ['Salween'] });
  p('r-amu-darya', 'Amu Darya', 'River', [['where', 'Along Afghanistan’s northern border and across Uzbekistan toward the Aral Sea.'], ['name', 'The ancient Greeks called it the Oxus.']], { alt: ['Oxus'] });
  p('r-syr-darya', 'Syr Darya', 'River', [['where', 'From the Tian Shan through Uzbekistan and Kazakhstan toward the Aral Sea.'], ['name', 'Darya means “river” in Tajik.']]);
  p('r-amur-river', 'Amur River', 'River', [['where', 'Along the border between China and Russia in the far northeast.'], ['name', 'In Chinese it is Heilongjiang, “Black Dragon River.”']], { alt: ['Amur'] });
  p('r-pearl-river', 'Pearl River', 'River', [['where', 'Across southern China to the sea between Hong Kong and Macau.'], ['name', 'Named for the pearl-colored shells on its bed at Guangzhou.']], { alt: ['Zhujiang'] });
  p('r-jordan-river', 'Jordan River', 'River', [['where', 'Down from the Sea of Galilee to the Dead Sea.'], ['name', 'Probably from a word for “flow down.”']], { alt: ['Jordan'] });
  p('r-red-river-vietnam', 'Red River', 'River', [['where', 'From China through Hanoi to the Gulf of Tonkin.'], ['name', 'Its water is reddish-brown with silt.']], { alt: ['Red River (Vietnam)'] });
  p('r-irtysh-river', 'Irtysh River', 'River', [['where', 'From China across Kazakhstan into Russia.']], { alt: ['Irtysh'] });
  p('r-godavari-river', 'Godavari River', 'River', [['where', 'Across the middle of India to the Bay of Bengal.']], { alt: ['Godavari'] });
  p('r-krishna-river', 'Krishna River', 'River', [['where', 'Across southern India to the Bay of Bengal.']], { alt: ['Krishna'] });
  p('r-narmada-river', 'Narmada River', 'River', [['where', 'Westward across central India to the Arabian Sea.'], ['name', '“The giver of pleasure” in Sanskrit.']], { alt: ['Narmada'] });
  p('r-yamuna-river', 'Yamuna River', 'River', [['where', 'Through Delhi and past the Taj Mahal, into the Ganges.'], ['name', 'Probably from the Sanskrit for “twin”: it runs beside the Ganges.']], { alt: ['Yamuna'] });
  p('r-helmand-river', 'Helmand River', 'River', [['where', 'Across southern Afghanistan.'], ['name', 'From an ancient Iranian word for “having a dam.”']], { alt: ['Helmand'] });
  p('r-tarim-river', 'Tarim River', 'River', [['where', 'Around the edge of the Taklamakan Desert in western China.'], ['name', 'One old Chinese history says it means “horse without reins,” because it keeps changing course.']], { alt: ['Tarim'] });

  // ---------- land ----------
  p('g-himalayas', 'Himalayas', 'Mountain range', [['where', 'The great curve of mountains between India and Tibet.'], ['size', 'The highest mountains on Earth, still rising as India pushes into Asia.'], ['name', 'Sanskrit for “home of snow.”']]);
  p('g-tibetan-plateau', 'Tibetan Plateau', 'Plateau', [['where', 'The huge high land north of the Himalayas, in western China.'], ['size', 'The highest and biggest plateau in the world, called the roof of the world.']], { alt: ['Plateau of Tibet', 'Tibet'] });
  p('g-gobi-desert', 'Gobi Desert', 'Desert', [['where', 'Across southern Mongolia and northern China.'], ['name', 'Gobi means “desert” in Mongolian.'], ['history', 'Fossil dinosaur eggs, some of the first ever found, were dug up there in the 1920s.']], { alt: ['Gobi'] });
  p('g-taklamakan-desert', 'Taklamakan Desert', 'Desert', [['where', 'The oval desert in far western China, ringed by mountains.']], { alt: ['Taklamakan'] });
  p('g-karakoram', 'Karakoram', 'Mountain range', [['where', 'The mountains where Pakistan, India and China meet.'], ['name', '“Black gravel” in Turkic.'], ['fact', 'Home of K2 and some of the longest glaciers outside the poles.']]);
  p('g-hindu-kush', 'Hindu Kush', 'Mountain range', [['where', 'The range across Afghanistan into Pakistan.']]);
  p('g-pamir-mountains', 'Pamir Mountains', 'Mountain range', [['where', 'The knot of mountains in Tajikistan where the great ranges of Asia meet.']], { alt: ['Pamirs'] });
  p('g-tian-shan', 'Tian Shan', 'Mountain range', [['where', 'Across Kyrgyzstan into western China.'], ['name', 'Chinese for “heavenly mountains.”']]);
  p('g-altai-mountains', 'Altai Mountains', 'Mountain range', [['where', 'Where Russia, China, Mongolia and Kazakhstan meet.'], ['name', 'From an old word for “gold.”']]);
  p('g-kunlun-mountains', 'Kunlun Mountains', 'Mountain range', [['where', 'Along the northern edge of the Tibetan Plateau.']]);
  p('g-zagros-mountains', 'Zagros Mountains', 'Mountain range', [['where', 'Down western Iran, along the border with Iraq.']]);
  p('g-alborz-mountains', 'Alborz Mountains', 'Mountain range', [['where', 'Along Iran’s Caspian Sea coast, above Tehran.'], ['name', 'Named after Hara Barazaiti, a legendary mountain whose name means “mountain rampart.”']]);
  p('g-arabian-peninsula', 'Arabian Peninsula', 'Peninsula', [['where', 'The big boot-shaped peninsula between the Red Sea and the Persian Gulf.'], ['size', 'The largest peninsula in the world.']], { alt: ['Arabia'] });
  p('g-empty-quarter', 'Empty Quarter', 'Desert', [['where', 'The southern part of the Arabian Peninsula.'], ['name', 'A translation of its Arabic name, Rub’ al Khali.'], ['size', 'The biggest sea of sand in the world. In Arabic, Rub’ al Khali.']], { alt: ['Rub al Khali'] });
  p('g-syrian-desert', 'Syrian Desert', 'Desert', [['where', 'Between Syria, Jordan and Iraq.']]);
  p('g-mesopotamia', 'Mesopotamia', 'Region', [['where', 'The land between the Tigris and Euphrates, mostly in Iraq.'], ['name', 'Greek for “between the rivers.” Writing, the wheel and cities first appeared here.']]);
  p('g-anatolia', 'Anatolia', 'Peninsula', [['where', 'The Asian part of Türkiye, between the Black Sea and the Mediterranean.'], ['name', 'Greek for “the East.” Also called Asia Minor.']], { alt: ['Asia Minor'] });
  p('g-deccan-plateau', 'Deccan Plateau', 'Plateau', [['where', 'Most of southern India, between the two Ghats.'], ['name', 'From the Sanskrit for “south.”']], { alt: ['Deccan'] });
  p('g-western-ghats', 'Western Ghats', 'Mountain range', [['where', 'The mountains along India’s west coast.'], ['name', 'Also called Sahyadri, the “benevolent mountain.”'], ['nature', 'They catch the monsoon rains; tigers and elephants live in their forests.']]);
  p('g-eastern-ghats', 'Eastern Ghats', 'Mountain range', [['where', 'The broken line of hills along India’s east coast.']]);
  p('g-thar-desert', 'Thar Desert', 'Desert', [['where', 'On the border of India and Pakistan.'], ['name', 'Also called the Great Indian Desert.']]);
  p('g-ganges-plain', 'Ganges Plain', 'Plain', [['where', 'The flat land across northern India below the Himalayas.'], ['name', 'Also called the Indo-Gangetic Plain, after the Indus and the Ganges.'], ['people', 'One of the most crowded places on Earth.']], { alt: ['Indo-Gangetic Plain'] });
  p('g-ganges-delta', 'Ganges Delta', 'Delta', [['where', 'Where the Ganges and Brahmaputra meet the sea, in Bangladesh and India.'], ['size', 'The biggest delta in the world. Its Sundarbans mangroves are home to Bengal tigers.']]);
  p('g-indochina', 'Indochina', 'Peninsula', [['where', 'The peninsula of Burma, Thailand, Laos, Cambodia and Vietnam.'], ['name', 'Between India and China.']]);
  p('g-malay-peninsula', 'Malay Peninsula', 'Peninsula', [['where', 'The long thin finger pointing south toward Sumatra, ending at Singapore.'], ['name', 'In Malay it is Tanah Melayu, “Malay land.”']]);
  p('g-korean-peninsula', 'Korean Peninsula', 'Peninsula', [['where', 'The peninsula between China and Japan: North and South Korea.']]);
  p('g-borneo', 'Borneo', 'Island', [['where', 'The big round island in the middle of Indonesia’s chain.'], ['name', 'From Brunei: early European visitors used that name for the whole island.'], ['size', 'The third-largest island in the world, shared by three countries.'], ['nature', 'Home of orangutans.']]);
  p('g-sumatra', 'Sumatra', 'Island', [['where', 'The long island at the western end of Indonesia.']]);
  p('g-java', 'Java', 'Island', [['where', 'The long island below Borneo, with Jakarta at its western end.'], ['people', 'The most populous island in the world.']]);
  p('g-sulawesi', 'Sulawesi', 'Island', [['where', 'The spidery island east of Borneo.']]);
  p('g-new-guinea', 'New Guinea', 'Island', [['where', 'The big island at the far eastern end of Indonesia, shared with Papua New Guinea.'], ['size', 'The second-largest island in the world.'], ['history', 'The western half, once called Irian Jaya, belongs to Indonesia. Since 2022 it has been split into six provinces, most with Papua in their names. Many of its people want independence.']]);
  p('g-maluku-islands', 'Maluku Islands', 'Islands', [['where', 'Islands between Sulawesi and New Guinea.'], ['history', 'The Spice Islands: the only place cloves and nutmeg grew, sought by Europe’s explorers.']], { alt: ['Moluccas', 'Spice Islands'] });
  p('g-honshu', 'Honshu', 'Island', [['where', 'Japan’s biggest island, in the middle of the chain.'], ['name', '“Main province” in Japanese.'], ['fact', 'Tokyo and Mount Fuji are on it.']]);
  p('g-hokkaido', 'Hokkaido', 'Island', [['where', 'Japan’s northern island.'], ['name', '“Northern sea route” in Japanese.']]);
  p('g-kyushu', 'Kyushu', 'Island', [['where', 'Japan’s southern island.'], ['name', '“Nine provinces” in Japanese.']]);
  p('g-shikoku', 'Shikoku', 'Island', [['where', 'The smallest of Japan’s four main islands, below Honshu.'], ['name', '“Four provinces” in Japanese.']]);
  p('g-luzon', 'Luzon', 'Island', [['where', 'The big island at the top of the Philippines, with Manila.'], ['name', 'Probably from lusong, a big wooden mortar for husking rice.']]);
  p('g-mindanao', 'Mindanao', 'Island', [['where', 'The big island at the bottom of the Philippines.'], ['name', 'From danao, “lake”: a land of lakes.']]);
  p('g-hainan', 'Hainan', 'Island', [['where', 'The island off China’s southern tip.'], ['name', '“South of the Sea” in Chinese.']]);
  p('g-kazakh-steppe', 'Kazakh Steppe', 'Grassland', [['where', 'The wide grasslands across northern Kazakhstan.']]);
  p('g-karakum-desert', 'Karakum Desert', 'Desert', [['where', 'Most of Turkmenistan.'], ['name', '“Black sand.”']]);
  p('g-kyzylkum-desert', 'Kyzylkum Desert', 'Desert', [['where', 'Between the Amu Darya and Syr Darya, in Uzbekistan and Kazakhstan.'], ['name', '“Red sand.”']]);
  p('g-tarim-basin', 'Tarim Basin', 'Basin', [['where', 'The low bowl in western China, holding the Taklamakan Desert.'], ['name', 'Its old Uyghur name, Altishahr, means “six cities.”']]);
  p('g-sichuan-basin', 'Sichuan Basin', 'Basin', [['where', 'The ring of mountains around a fertile bowl in south-central China.'], ['nature', 'Giant pandas live in the mountains around it.']]);
  p('g-north-china-plain', 'North China Plain', 'Plain', [['where', 'The flat land around Beijing and the lower Yellow River.']]);
  p('g-mekong-delta', 'Mekong Delta', 'Delta', [['where', 'Southern Vietnam, where the Mekong meets the sea.'], ['fact', 'Called Vietnam’s rice bowl.']]);
  p('g-fergana-valley', 'Fergana Valley', 'Valley', [['where', 'The green valley shared by Uzbekistan, Kyrgyzstan and Tajikistan.']]);
  p('g-loess-plateau', 'Loess Plateau', 'Plateau', [['where', 'In northern China, inside the Yellow River’s big loop.'], ['nature', 'Its fine yellow dust, washing into the river, makes the Yellow River yellow.']]);
  p('g-lut-desert', 'Lut Desert', 'Desert', [['where', 'In eastern Iran.'], ['name', 'Dasht-e Lut is Persian for “Plain of Emptiness.”'], ['nature', 'Satellites have measured the hottest ground on Earth there, about 70 °C (158 °F).']], { alt: ['Dasht-e Lut'] });
  p('g-angkor-wat', 'Angkor Wat', 'Monument', [['where', 'In northwest Cambodia, near the Tonlé Sap.'], ['name', '“City of Temples” in Khmer.'], ['history', 'Built in the 1100s, the largest religious monument in the world.']]);
  p('g-taj-mahal', 'Taj Mahal', 'Monument', [['where', 'In Agra, northern India, on the Yamuna River.'], ['name', '“Crown palace.”'], ['history', 'A white marble tomb an emperor built for his wife, finished around 1653.']]);
  p('g-great-wall', 'Great Wall of China', 'Monument', [['where', 'Across northern China; this famous stretch is just north of Beijing.'], ['name', 'In Chinese it is Changcheng, “Long Wall.”'], ['size', 'With all its branches, over 20,000 km (13,000 miles) long.']], { alt: ['Great Wall'] });
  p('g-ha-long-bay', 'Ha Long Bay', 'Bay', [['where', 'In northern Vietnam, on the Gulf of Tonkin.'], ['name', '“Descending dragon” bay.']], { alt: ['Halong Bay'] });
  p('g-petra', 'Petra', 'Monument', [['where', 'In southern Jordan.'], ['name', 'Greek for “rock.” It is cut into sandstone cliffs.'], ['history', 'A city carved into rose-colored cliffs by the Nabataeans over 2,000 years ago.']]);
  p('m-mount-everest', 'Mount Everest', 'Mountain', [['where', 'In the Himalayas, on the border of Nepal and Tibet.'], ['name', 'Named after a British surveyor, George Everest. In Tibetan it is Qomolangma, “holy mother.”'], ['size', 'The highest mountain on Earth, 8,849 m (29,032 feet).'], ['history', 'First climbed by Tenzing Norgay and Edmund Hillary in 1953.']], { alt: ['Everest', 'Sagarmatha', 'Chomolungma'] });
  p('m-k2', 'K2', 'Mountain', [['where', 'In the Karakoram, on the border of Pakistan and China.'], ['size', 'The second-highest mountain on Earth, and one of the hardest to climb.']]);
  p('m-kangchenjunga', 'Kangchenjunga', 'Mountain', [['where', 'In the Himalayas, on the border of Nepal and India.'], ['name', '“Five treasures of the high snow” in Tibetan.'], ['size', 'The third-highest mountain on Earth.']]);
  p('m-nanga-parbat', 'Nanga Parbat', 'Mountain', [['where', 'At the western end of the Himalayas, in Pakistan.'], ['name', '“Naked mountain.”']]);
  p('m-mount-fuji', 'Mount Fuji', 'Volcano', [['where', 'On Honshu, southwest of Tokyo.'], ['size', 'Japan’s highest mountain. It last erupted in 1707.']], { alt: ['Fuji'] });
  p('m-mount-damavand', 'Mount Damavand', 'Volcano', [['where', 'In Iran’s Alborz Mountains, near Tehran.'], ['size', 'The highest volcano in Asia.']], { alt: ['Damavand'] });
  p('m-mount-ararat', 'Mount Ararat', 'Volcano', [['where', 'In eastern Türkiye, near Armenia and Iran.'], ['name', 'Its Turkish name, Ağrı, is usually translated as “mountain of pain.”'], ['fact', 'In the Bible, Noah’s ark came to rest on the mountains of Ararat.']], { alt: ['Ararat'] });
  p('m-ismoil-somoni-peak', 'Ismoil Somoni Peak', 'Mountain', [['where', 'In the Pamirs of Tajikistan.'], ['name', 'Named after a ruler of the Samanid Empire.'], ['fact', 'Tajikistan’s highest; it used to be called Communism Peak.']]);
  p('m-mount-kinabalu', 'Mount Kinabalu', 'Mountain', [['where', 'In northern Borneo, in Malaysia.']], { alt: ['Kinabalu'] });
  p('m-puncak-jaya', 'Puncak Jaya', 'Mountain', [['where', 'On New Guinea, in Indonesia.'], ['name', '“Victorious peak” in Indonesian.'], ['fact', 'The highest island mountain in the world.']]);
  p('m-krakatoa', 'Krakatoa', 'Volcano', [['where', 'Between Java and Sumatra.'], ['history', 'Its eruption in 1883 was heard nearly 5,000 km (3,000 miles) away, the loudest sound in recorded history.']], { alt: ['Krakatau'] });
  p('m-mount-pinatubo', 'Mount Pinatubo', 'Volcano', [['where', 'On Luzon, in the Philippines.'], ['name', 'Its name may mean “made to grow.”'], ['history', 'Its 1991 eruption cooled the whole Earth by about half a degree Celsius for a year.']], { alt: ['Pinatubo'] });
  p('m-hallasan', 'Hallasan', 'Volcano', [['where', 'On Jeju Island, south of Korea.'], ['size', 'South Korea’s highest mountain.']], { alt: ['Mount Halla'] });
  p('m-paektu-mountain', 'Paektu Mountain', 'Volcano', [['where', 'On the border of North Korea and China.'], ['name', '“White-head mountain” in Korean.'], ['fact', 'A lake fills its crater.']], { alt: ['Mount Paektu', 'Baekdu'] });
  p('m-mount-kailash', 'Mount Kailash', 'Mountain', [['where', 'In western Tibet, north of the Himalayas.'], ['name', 'Its Tibetan name, Gang Rinpoche, means “snow jewel mountain.”'], ['fact', 'Sacred to several religions, so climbing it is not allowed.']], { alt: ['Kailash'] });
  p('m-yushan', 'Yushan', 'Mountain', [['where', 'In the middle of Taiwan.'], ['name', '“Jade Mountain.”']], { alt: ['Jade Mountain'] });
  p('m-fansipan', 'Fansipan', 'Mountain', [['where', 'In northern Vietnam.'], ['size', 'The highest mountain in Indochina.']]);
  p('m-mount-tambora', 'Mount Tambora', 'Volcano', [['where', 'On Sumbawa, in Indonesia’s chain east of Java.'], ['history', 'Its 1815 eruption, the biggest in recorded history, made 1816 the “year without a summer.”']], { alt: ['Tambora'] });

  // ---------- cities ----------
  c('city-tokyo', 'Tokyo', ['Tokyo', 'JPN'], 'Capital of Japan', [['where', 'On Honshu’s Pacific coast, in the middle of Japan.'], ['name', '“Eastern capital.” It was called Edo, “estuary,” until it became the capital.'], ['people', 'The biggest metro area in the world, about 37 million people.']], { rank: 1 });
  c('city-delhi', 'Delhi', ['New Delhi', 'IND'], 'Capital of India', [['where', 'In northern India, on the Yamuna River.'], ['people', 'Delhi’s metro area has over 30 million people. New Delhi, inside it, is the capital.']], { alt: ['New Delhi'], rank: 1 });
  c('city-shanghai', 'Shanghai', ['Shanghai', 'CHN'], 'City · China', [['where', 'At the mouth of the Yangtze, on China’s east coast.'], ['name', '“On the Sea” in Chinese.'], ['fact', 'The busiest container port in the world.']], { rank: 1 });
  c('city-beijing', 'Beijing', ['Beijing', 'CHN'], 'Capital of China', [['where', 'In northern China, near the Great Wall.'], ['name', '“Northern Capital” in Chinese.'], ['history', 'The Forbidden City was the emperors’ palace for 500 years.']], { alt: ['Peking'], rank: 1 });
  c('city-mumbai', 'Mumbai', ['Mumbai', 'IND'], 'City · India', [['where', 'On India’s west coast.'], ['name', 'Named after the goddess Mumbadevi. It used to be called Bombay.'], ['fact', 'Home of Bollywood, which makes more films than any other place.']], { alt: ['Bombay'], rank: 1 });
  c('city-dhaka', 'Dhaka', ['Dhaka', 'BGD'], 'Capital of Bangladesh', [['where', 'In the middle of Bangladesh, on the delta.']], { rank: 1 });
  c('city-karachi', 'Karachi', ['Karachi', 'PAK'], 'City · Pakistan', [['where', 'On the Arabian Sea, near the mouth of the Indus.'], ['name', 'Said to be named after Mai Kolachi, a woman whose son killed a man-eating crocodile.']], { rank: 1 });
  c('city-istanbul', 'Istanbul', ['Istanbul', 'TUR'], 'City · Türkiye', [['where', 'On the Bosporus, with one foot in Europe and one in Asia.'], ['name', 'From Greek words meaning “to the city.”'], ['history', 'Once called Byzantium, then Constantinople, capital of the Roman and Ottoman Empires.']], { rank: 1 });
  c('city-manila', 'Manila', ['Manila', 'PHL'], 'Capital of the Philippines', [['where', 'On Luzon, on Manila Bay.'], ['name', '“Where indigo plants grow,” or, some say, “where nilad plants grow.”']], { rank: 1 });
  c('city-jakarta', 'Jakarta', ['Jakarta', 'IDN'], 'Capital of Indonesia', [['where', 'At the western end of Java.'], ['name', 'From the Sanskrit for “victory.”'], ['nature', 'Parts of it are sinking several inches a year.']], { rank: 1 });
  c('city-seoul', 'Seoul', ['Seoul', 'KOR'], 'Capital of South Korea', [['where', 'In the northwest of South Korea, near North Korea.'], ['name', '“Capital city” in Korean.']], { rank: 1 });
  c('city-bangkok', 'Bangkok', ['Bangkok', 'THA'], 'Capital of Thailand', [['where', 'At the top of the Gulf of Thailand.'], ['name', 'Its full Thai name is one of the longest place names in the world.']], { rank: 1 });
  c('city-tehran', 'Tehran', ['Tehran', 'IRN'], 'Capital of Iran', [['where', 'In northern Iran, below the Alborz Mountains.'], ['name', 'Perhaps “the bottom of the slope”: it sits at the foot of the mountains.']], { rank: 1 });
  c('city-osaka', 'Osaka', ['Ōsaka', 'JPN'], 'City · Japan', [['where', 'On Honshu, west of Tokyo, near Kyoto.'], ['name', '“Large hill” in Japanese.']], { rank: 1 });
  c('city-ho-chi-minh-city', 'Ho Chi Minh City', ['Ho Chi Minh City', 'VNM'], 'City · Vietnam', [['where', 'In southern Vietnam, near the Mekong Delta.'], ['name', 'Called Saigon until 1976; many still call it that.']], { alt: ['Saigon'], rank: 2 });
  c('city-kolkata', 'Kolkata', ['Kolkata', 'IND'], 'City · India', [['where', 'In eastern India, near the Bay of Bengal.']], { alt: ['Calcutta'], rank: 2 });
  c('city-singapore', 'Singapore', ['Singapore', 'SGP'], 'City-state', [['where', 'At the tip of the Malay Peninsula.'], ['name', 'From the Sanskrit for “Lion City.”']], { rank: 2 });
  c('city-riyadh', 'Riyadh', ['Riyadh', 'SAU'], 'Capital of Saudi Arabia', [['where', 'In the middle of the Arabian Peninsula.'], ['name', '“Gardens” in Arabic, after the oasis towns once here.']], { rank: 2 });
  c('city-baghdad', 'Baghdad', ['Baghdad', 'IRQ'], 'Capital of Iraq', [['where', 'On the Tigris, in the middle of Iraq.'], ['history', 'Over 1,000 years ago it was the biggest city in the world and a center of science.']], { rank: 2 });
  c('city-dubai', 'Dubai', ['Dubai', 'ARE'], 'City · United Arab Emirates', [['where', 'On the Persian Gulf coast of the Emirates.'], ['fact', 'Home of the Burj Khalifa, the world’s tallest building.']], { rank: 2 });
  c('city-jerusalem', 'Jerusalem', ['Jerusalem', 'ISR'], 'City · Israel', [['where', 'Inland between the Mediterranean and the Dead Sea.'], ['name', 'Probably “foundation of Shalem,” a Canaanite god. Some explain it as “City of Peace.”'], ['fact', 'Holy to Jews, Christians and Muslims.']], { rank: 2 });
  c('city-mecca', 'Mecca', ['Makkah', 'SAU'], 'City · Saudi Arabia', [['where', 'In western Saudi Arabia, inland from the Red Sea.'], ['fact', 'The holiest city of Islam; Muslims around the world face it to pray.']], { alt: ['Makkah'], rank: 2 });
  c('city-kathmandu', 'Kathmandu', ['Kathmandu', 'NPL'], 'Capital of Nepal', [['where', 'In a valley in the middle of Nepal.'], ['name', 'Its old name, Kantipur, means “City of Light.”']], { rank: 2 });
  c('city-kyoto', 'Kyoto', ['Kyoto', 'JPN'], 'City · Japan', [['where', 'On Honshu, near Osaka.'], ['name', '“Capital city” in Japanese. Emperors lived here before Tokyo.'], ['history', 'Japan’s capital for over 1,000 years, full of temples.']], { rank: 2 });
  c('city-ulaanbaatar', 'Ulaanbaatar', ['Ulaanbaatar', 'MNG'], 'Capital of Mongolia', [['where', 'In the north of Mongolia.'], ['name', '“Red Hero” in Mongolian.'], ['fact', 'The coldest capital city in the world.']], { alt: ['Ulan Bator'], rank: 2 });
  c('city-hanoi', 'Hanoi', ['Hanoi', 'VNM'], 'Capital of Vietnam', [['where', 'In northern Vietnam, on the Red River.'], ['name', 'Once called Thăng Long, “ascending dragon.” It has been Hanoi since 1831.']], { rank: 2 });
  c('city-kuala-lumpur', 'Kuala Lumpur', ['Kuala Lumpur', 'MYS'], 'Capital of Malaysia', [['where', 'On the west side of the Malay Peninsula.'], ['name', '“Muddy confluence” in Malay: two rivers meet here.']], { rank: 2 });
  c('city-lhasa', 'Lhasa', ['Lhasa', 'CHN'], 'City · China (Tibet)', [['where', 'High on the Tibetan Plateau, north of the Himalayas.'], ['name', '“Place of gods” in Tibetan.'], ['fact', 'Its Potala Palace was the Dalai Lama’s home.']], { rank: 3 });

  // ---------- topics ----------
  window.TOPICS.push(
    { id: 'as-countries', region: 'as', name: 'Countries', children: [
      { id: 'as-east', name: 'East Asia', items: ['c-CHN', 'c-JPN', 'c-KOR', 'c-PRK', 'c-MNG', 'c-TWN'] },
      { id: 'as-southeast', name: 'Southeast Asia', items: ['c-VNM', 'c-LAO', 'c-KHM', 'c-THA', 'c-MMR', 'c-MYS', 'c-SGP', 'c-IDN', 'c-PHL', 'c-BRN', 'c-TLS'] },
      { id: 'as-south', name: 'South Asia', items: ['c-IND', 'c-PAK', 'c-BGD', 'c-NPL', 'c-BTN', 'c-LKA', 'c-MDV', 'c-AFG'] },
      { id: 'as-central', name: 'Central Asia & the Caucasus', items: ['c-KAZ', 'c-UZB', 'c-TKM', 'c-KGZ', 'c-TJK', 'c-GEO', 'c-ARM', 'c-AZE'] },
      { id: 'as-west', name: 'The Middle East', items: ['c-TUR', 'c-CYP', 'c-IRN', 'c-IRQ', 'c-SYR', 'c-LBN', 'c-ISR', 'c-PSX', 'c-JOR', 'c-SAU', 'c-YEM', 'c-OMN', 'c-ARE', 'c-QAT', 'c-BHR', 'c-KWT'] },
    ] },
    { id: 'as-water', region: 'as', name: 'Seas & lakes', children: [
      { id: 'as-seas', name: 'Oceans & seas', items: ['w-indian-ocean', 'w-pacific-as', 'w-arabian-sea', 'w-bay-of-bengal', 'w-south-china-sea', 'w-east-china-sea', 'w-yellow-sea', 'w-sea-of-japan', 'w-philippine-sea', 'w-java-sea', 'w-andaman-sea', 'w-caspian-sea', 'w-persian-gulf', 'w-gulf-of-thailand'] },
      { id: 'as-straits', name: 'More seas, gulfs & straits', items: ['w-gulf-of-oman', 'w-strait-of-hormuz', 'w-bohai-sea', 'w-gulf-of-tonkin', 'w-strait-of-malacca', 'w-celebes-sea', 'w-sulu-sea', 'w-banda-sea', 'w-taiwan-strait', 'w-korea-strait', 'w-laccadive-sea'] },
      { id: 'as-lakes', name: 'Lakes', items: ['l-lake-baikal', 'l-lake-balkhash', 'l-issyk-kul', 'l-aral-sea', 'l-dead-sea', 'l-qinghai-lake', 'l-tonle-sap', 'l-lake-khovsgol', 'l-sea-of-galilee', 'l-lake-van', 'l-lake-biwa'] },
    ] },
    { id: 'as-rivers', region: 'as', name: 'Rivers', children: [
      { id: 'as-big-rivers', name: 'Great rivers', items: ['r-yangtze-river', 'r-yellow-river', 'r-mekong-river', 'r-ganges-river', 'r-indus-river', 'r-brahmaputra-river', 'r-euphrates-river', 'r-tigris-river', 'r-irrawaddy-river', 'r-amur-river'] },
      { id: 'as-more-rivers', name: 'More rivers', items: ['r-salween-river', 'r-amu-darya', 'r-syr-darya', 'r-pearl-river', 'r-jordan-river', 'r-red-river-vietnam', 'r-shatt-al-arab', 'r-irtysh-river', 'r-godavari-river', 'r-krishna-river', 'r-narmada-river', 'r-yamuna-river', 'r-helmand-river', 'r-tarim-river'] },
    ] },
    { id: 'as-land', region: 'as', name: 'Mountains & land', children: [
      { id: 'as-ranges', name: 'Mountain ranges', items: ['g-himalayas', 'g-karakoram', 'g-hindu-kush', 'g-pamir-mountains', 'g-tian-shan', 'g-altai-mountains', 'g-kunlun-mountains', 'g-zagros-mountains', 'g-alborz-mountains', 'g-western-ghats', 'g-eastern-ghats'] },
      { id: 'as-deserts', name: 'Deserts, plateaus & plains', items: ['g-tibetan-plateau', 'g-gobi-desert', 'g-taklamakan-desert', 'g-empty-quarter', 'g-syrian-desert', 'g-thar-desert', 'g-karakum-desert', 'g-kyzylkum-desert', 'g-lut-desert', 'g-deccan-plateau', 'g-ganges-plain', 'g-kazakh-steppe', 'g-tarim-basin', 'g-sichuan-basin', 'g-north-china-plain', 'g-loess-plateau', 'g-mesopotamia', 'g-fergana-valley'] },
      { id: 'as-islands', name: 'Peninsulas & islands', items: ['g-arabian-peninsula', 'g-anatolia', 'g-indochina', 'g-malay-peninsula', 'g-korean-peninsula', 'g-borneo', 'g-sumatra', 'g-java', 'g-sulawesi', 'g-new-guinea', 'g-maluku-islands', 'g-honshu', 'g-hokkaido', 'g-kyushu', 'g-shikoku', 'g-luzon', 'g-mindanao', 'g-hainan'] },
      { id: 'as-wonders', name: 'Deltas & wonders', items: ['g-ganges-delta', 'g-mekong-delta', 'g-angkor-wat', 'g-taj-mahal', 'g-great-wall', 'g-ha-long-bay', 'g-petra'] },
      { id: 'as-peaks', name: 'Mountains & volcanoes', items: ['m-mount-everest', 'm-k2', 'm-kangchenjunga', 'm-nanga-parbat', 'm-mount-fuji', 'm-mount-damavand', 'm-mount-ararat', 'm-ismoil-somoni-peak', 'm-mount-kinabalu', 'm-puncak-jaya', 'm-krakatoa', 'm-mount-pinatubo', 'm-hallasan', 'm-paektu-mountain', 'm-mount-kailash', 'm-yushan', 'm-fansipan', 'm-mount-tambora'] },
    ] },
    { id: 'as-cities', region: 'as', name: 'Cities', children: [
      { id: 'as-cities-big', name: 'The biggest cities', items: ['city-tokyo', 'city-delhi', 'city-shanghai', 'city-beijing', 'city-mumbai', 'city-dhaka', 'city-karachi', 'city-istanbul', 'city-manila', 'city-jakarta', 'city-seoul', 'city-bangkok', 'city-tehran', 'city-osaka'] },
      { id: 'as-cities-more', name: 'More capitals & famous cities', items: ['city-ho-chi-minh-city', 'city-kolkata', 'city-singapore', 'city-riyadh', 'city-baghdad', 'city-dubai', 'city-jerusalem', 'city-mecca', 'city-kathmandu', 'city-kyoto', 'city-ulaanbaatar', 'city-hanoi', 'city-kuala-lumpur', 'city-lhasa'] },
    ] },
  );
  window.PATH.push('as-east', 'as-south', 'as-seas', 'as-southeast', 'as-big-rivers', 'as-ranges', 'as-west', 'as-cities-big', 'as-central',
    'as-peaks', 'as-islands', 'as-lakes', 'as-deserts', 'as-straits', 'as-cities-more', 'as-more-rivers', 'as-wonders');
})();

// Provinces, states and prefectures of Asia's big countries: China, India and Japan. Hard topics only.
// The first fact, "where," is a memory hook for finding the place on the map. Other facts are checked against
// English Wikipedia (sources in data/place-sources.js). Taiwan is taught as its own place in as.js.
(function () {
  const s = (id, name, cap, sub, facts, extra) => place('s-' + id, Object.assign({ name, kind: 'state', cap, sub, facts }, extra || {}));

  // ---------- China: 22 provinces, 5 autonomous regions, 4 cities, Hong Kong and Macau ----------
  const cp = 'Province of China', ca = 'Autonomous region of China', cm = 'City of China (a municipality)', cs = 'Special administrative region of China';
  s('CN-XJ', 'Xinjiang', 'Ürümqi', ca, [['where', 'The huge far northwest, against Kazakhstan and the other “-stans.”'], ['fact', 'The biggest of China’s regions, about a sixth of the country. It is home to the Uyghur people.']], { capAlt: ['Urumqi'] });
  s('CN-XZ', 'Tibet', 'Lhasa', ca, [['where', 'The high southwest, behind the Himalayas from Nepal and India.'], ['fact', 'Lhasa’s Potala Palace was the home of the Dalai Lamas from 1649 to 1959.']], { alt: ['Xizang', 'Tibet Autonomous Region'] });
  s('CN-QH', 'Qinghai', 'Xining', cp, [['where', 'North of Tibet, on the high plateau.'], ['nature', 'The Yellow, Yangtze and Mekong rivers all begin here.']]);
  s('CN-GS', 'Gansu', 'Lanzhou', cp, [['where', 'The long thin one that runs northwest from the middle toward Xinjiang.'], ['history', 'The Silk Road ran along it. The caves at Dunhuang are full of old Buddhist paintings.']]);
  s('CN-NM', 'Inner Mongolia', 'Hohhot', ca, [['where', 'The long curve across the north, along Mongolia.'], ['nature', 'Grasslands and part of the Gobi Desert.']], { alt: ['Nei Mongol'] });
  s('CN-NX', 'Ningxia', 'Yinchuan', ca, [['where', 'The small one in the north, on the Yellow River between Gansu and Inner Mongolia.'], ['people', 'A homeland of the Hui, a Muslim people of China.']]);
  s('CN-SN', 'Shaanxi', 'Xi’an', cp, [['where', 'In the middle, the tall one west of the Yellow River’s big bend.'], ['history', 'Farmers near Xi’an found the Terracotta Army in 1974: thousands of clay soldiers made for China’s first emperor.']], { capAlt: ['Xian', "Xi'an"] });
  s('CN-SX', 'Shanxi', 'Taiyuan', cp, [['where', 'East of Shaanxi, across the Yellow River.'], ['fact', 'A big coal-mining province.']]);
  s('CN-HE', 'Hebei', 'Shijiazhuang', cp, [['where', 'Wrapped around Beijing and Tianjin, on the sea.'], ['history', 'The Great Wall crosses it and meets the sea at Shanhai Pass.']]);
  s('CN-BJ', 'Beijing', 'Beijing', cm, [['where', 'The little one inside Hebei, in the northeast.'], ['fact', 'China’s capital. The Forbidden City was the emperors’ palace.']], { alt: ['Peking'] });
  s('CN-TJ', 'Tianjin', 'Tianjin', cm, [['where', 'The little one on the coast, southeast of Beijing.'], ['fact', 'A big seaport, long the gateway to Beijing from the sea.']]);
  s('CN-HL', 'Heilongjiang', 'Harbin', cp, [['where', 'The far northeast tip, against Russia.'], ['name', '“Black Dragon River,” the Chinese name for the Amur River on its border.']]);
  s('CN-JL', 'Jilin', 'Changchun', cp, [['where', 'The northeast, below Heilongjiang, against North Korea.'], ['nature', 'The Changbai Mountains run along its southeast.']]);
  s('CN-LN', 'Liaoning', 'Shenyang', cp, [['where', 'The northeast, on the sea, beside North Korea.'], ['fact', 'The northernmost of China’s coastal provinces.']]);
  s('CN-SD', 'Shandong', 'Jinan', cp, [['where', 'The peninsula sticking out into the Yellow Sea.'], ['history', 'Confucius was born here.']]);
  s('CN-HA', 'Henan', 'Zhengzhou', cp, [['where', 'In the middle, on the Yellow River.'], ['fact', 'The Shaolin Temple, famous for kung fu, is here.']]);
  s('CN-HB', 'Hubei', 'Wuhan', cp, [['where', 'In the middle, on the Yangtze River.'], ['fact', 'The Three Gorges Dam on the Yangtze is here.']]);
  s('CN-AH', 'Anhui', 'Hefei', cp, [['where', 'East-middle, inland from Jiangsu.'], ['nature', 'Huangshan, the Yellow Mountains, is famous for its granite peaks, pine trees and views over the clouds.']]);
  s('CN-JS', 'Jiangsu', 'Nanjing', cp, [['where', 'On the coast, north of Shanghai.'], ['fact', 'Suzhou is famous for its classical gardens.']]);
  s('CN-SH', 'Shanghai', 'Shanghai', cm, [['where', 'The little one at the mouth of the Yangtze.'], ['fact', 'China’s biggest city. Its port is the busiest container port in the world.']]);
  s('CN-ZJ', 'Zhejiang', 'Hangzhou', cp, [['where', 'On the coast, just south of Shanghai.'], ['nature', 'Hangzhou’s West Lake is one of its best-known sights.']]);
  s('CN-FJ', 'Fujian', 'Fuzhou', cp, [['where', 'On the coast, across the strait from Taiwan.'], ['fact', 'The Hakka people built huge earth houses called tulou here, many of them round.']]);
  s('CN-JX', 'Jiangxi', 'Nanchang', cp, [['where', 'Inland, between Hunan and Fujian.'], ['fact', 'Jingdezhen is called China’s porcelain capital.']]);
  s('CN-HN', 'Hunan', 'Changsha', cp, [['where', 'Inland in the south, below Hubei.'], ['history', 'Mao Zedong was born here.']]);
  s('CN-GD', 'Guangdong', 'Guangzhou', cp, [['where', 'The south coast, around Hong Kong and Macau.'], ['people', 'The most people of any province. Cantonese is spoken here.']], { alt: ['Canton'] });
  s('CN-GX', 'Guangxi', 'Nanning', ca, [['where', 'The south, against Vietnam.'], ['nature', 'Steep karst hills and big caves cover more than a third of it.']]);
  s('CN-HI', 'Hainan', 'Haikou', cp, [['where', 'The big island in the far south.'], ['fact', 'China’s southernmost province, an island with a mostly tropical climate.']]);
  s('CN-HK', 'Hong Kong', null, cs, [['where', 'The tiny one on the south coast, east of the Pearl River’s mouth.'], ['history', 'A British colony until 1997, when it was handed back to China.']]);
  s('CN-MO', 'Macau', null, cs, [['where', 'The tiniest one, west of the Pearl River’s mouth, across from Hong Kong.'], ['history', 'Portugal ran it until 1999, when it was handed back to China.']], { alt: ['Macao'] });
  s('CN-SC', 'Sichuan', 'Chengdu', cp, [['where', 'The big one in the southwest, below Gansu, east of Tibet.'], ['nature', 'Most wild giant pandas live in its mountains.']]);
  s('CN-CQ', 'Chongqing', 'Chongqing', cm, [['where', 'East of Sichuan, on the Yangtze.'], ['history', 'China’s wartime capital during its war with Japan, from 1937.']]);
  s('CN-GZ', 'Guizhou', 'Guiyang', cp, [['where', 'The southwest, between Yunnan and Hunan.'], ['nature', 'Huangguoshu Waterfall is the largest waterfall in China.']]);
  s('CN-YN', 'Yunnan', 'Kunming', cp, [['where', 'The southwest corner, against Myanmar, Laos and Vietnam.'], ['people', 'One of China’s most ethnically diverse provinces.']]);

  // ---------- India: 28 states and 8 union territories ----------
  const is = 'State of India', iu = 'Union territory of India';
  s('IN-JK', 'Jammu and Kashmir', 'Srinagar', iu, [['where', 'The top of India, against Pakistan.'], ['belongs', 'Part of Kashmir, a region India and Pakistan have disputed since 1947.']], { capAlt: ['Jammu'] });
  s('IN-LA', 'Ladakh', 'Leh', iu, [['where', 'The high northern tip, east of Jammu and Kashmir.'], ['nature', 'It stretches from the Siachen Glacier in the Karakoram down to the Great Himalayas.']]);
  s('IN-HP', 'Himachal Pradesh', 'Shimla', is, [['where', 'The north, in the Himalayas, below Ladakh.'], ['fact', 'Shimla is its summer capital and Dharamshala its winter capital.']]);
  s('IN-PB', 'Punjab', 'Chandigarh', is, [['where', 'The northwest, against Pakistan.'], ['fact', 'The Golden Temple, the great Sikh shrine in Amritsar, draws more visitors than the Taj Mahal.']]);
  s('IN-CH', 'Chandigarh', 'Chandigarh', iu, [['where', 'A tiny city between Punjab and Haryana.'], ['fact', 'A planned city, designed by Le Corbusier. It is the capital of both Punjab and Haryana.']]);
  s('IN-HR', 'Haryana', 'Chandigarh', is, [['where', 'The north, wrapped around Delhi on three sides.'], ['fact', 'Gurgaon is one of India’s big technology and car-making hubs.']]);
  s('IN-DL', 'Delhi', 'New Delhi', iu, [['where', 'The tiny one between Haryana and Uttar Pradesh.'], ['fact', 'India’s capital, New Delhi, is here. So is the Red Fort.']]);
  s('IN-UT', 'Uttarakhand', 'Dehradun', is, [['where', 'The north, in the Himalayas, against Nepal and Tibet.'], ['nature', 'The Ganges River begins at a glacier here.']]);
  s('IN-UP', 'Uttar Pradesh', 'Lucknow', is, [['where', 'The big one in the north, along Nepal.'], ['people', 'The most people of any state.'], ['fact', 'The Taj Mahal is in Agra.']]);
  s('IN-RJ', 'Rajasthan', 'Jaipur', is, [['where', 'The big northwest one, against Pakistan, with the Thar Desert.'], ['fact', 'The largest state. Most of the Thar Desert is here.']]);
  s('IN-BR', 'Bihar', 'Patna', is, [['where', 'The east, along Nepal, on the Ganges.'], ['history', 'The Buddha found enlightenment at Bodh Gaya.']]);
  s('IN-JH', 'Jharkhand', 'Ranchi', is, [['where', 'The east, below Bihar.'], ['fact', 'Split off from Bihar in 2000. It is rich in coal, iron and other minerals.']]);
  s('IN-WB', 'West Bengal', 'Kolkata', is, [['where', 'The east, against Bangladesh, from the mountains to the Bay of Bengal.'], ['nature', 'The Sundarbans, part of the world’s biggest mangrove forest, are in its south.']], { capAlt: ['Calcutta'] });
  s('IN-SK', 'Sikkim', 'Gangtok', is, [['where', 'The tiny one in the Himalayas between Nepal and Bhutan.'], ['nature', 'Kangchenjunga, the third-highest mountain on Earth, is on its border.']]);
  s('IN-AS', 'Assam', 'Dispur', is, [['where', 'The northeast, along the Brahmaputra River.'], ['fact', 'Famous for its tea, and for one-horned rhinos at Kaziranga.']]);
  s('IN-AR', 'Arunachal Pradesh', 'Itanagar', is, [['where', 'The far northeast, against Tibet and Bhutan.'], ['belongs', 'India governs it; China claims it.']]);
  s('IN-NL', 'Nagaland', 'Kohima', is, [['where', 'The northeast, against Myanmar, between Assam and Manipur.'], ['history', 'In 1944, in World War II, Japan’s army tried to invade India through Kohima.']]);
  s('IN-MN', 'Manipur', 'Imphal', is, [['where', 'The northeast, against Myanmar, below Nagaland.'], ['nature', 'Loktak Lake has floating islands, and the world’s only floating national park.']]);
  s('IN-MZ', 'Mizoram', 'Aizawl', is, [['where', 'The far northeast, a finger between Bangladesh and Myanmar.'], ['name', '“Land of the Mizos.” It became a state in 1987.']]);
  s('IN-TR', 'Tripura', 'Agartala', is, [['where', 'The small one almost surrounded by Bangladesh.'], ['history', 'For centuries it was the Tripuri Kingdom, ruled by the Manikya kings.']]);
  s('IN-ML', 'Meghalaya', 'Shillong', is, [['where', 'The northeast, just above Bangladesh.'], ['nature', 'The wettest part of India: some places get about 12,000 mm (470 in) of rain a year.']]);
  s('IN-GJ', 'Gujarat', 'Gandhinagar', is, [['where', 'The west coast, against Pakistan.'], ['nature', 'Gir National Park has the only wild Asiatic lions in the world.']]);
  s('IN-DH', 'Dadra and Nagar Haveli and Daman and Diu', 'Daman', iu, [['where', 'Little bits on the west coast, near Gujarat.'], ['history', 'Ruled by Portugal until 1961.']]);
  s('IN-MP', 'Madhya Pradesh', 'Bhopal', is, [['where', 'The big one in the middle.'], ['name', '“Central Province”: it is in the middle of India.']]);
  s('IN-CT', 'Chhattisgarh', 'Raipur', is, [['where', 'The middle-east, below Uttar Pradesh.'], ['fact', 'Split off from Madhya Pradesh in 2000.']]);
  s('IN-OR', 'Odisha', 'Bhubaneswar', is, [['where', 'The east coast, on the Bay of Bengal.'], ['fact', 'The Sun Temple at Konark is carved like a giant chariot.']], { alt: ['Orissa'] });
  s('IN-MH', 'Maharashtra', 'Mumbai', is, [['where', 'The big one on the west coast, below Gujarat.'], ['fact', 'Mumbai is India’s biggest city, where Bollywood movies are made.']], { capAlt: ['Bombay'] });
  s('IN-GA', 'Goa', 'Panaji', is, [['where', 'The tiny one on the west coast, below Maharashtra.'], ['history', 'Ruled by Portugal until 1961. The smallest state.']]);
  s('IN-TG', 'Telangana', 'Hyderabad', is, [['where', 'In the middle of the south, inland.'], ['fact', 'Split off from Andhra Pradesh in 2014.']]);
  s('IN-AP', 'Andhra Pradesh', 'Amaravati', is, [['where', 'The southeast coast, on the Bay of Bengal.'], ['history', 'The Amaravati style of art, born here, spread across South and Southeast Asia.']]);
  s('IN-KA', 'Karnataka', 'Bengaluru', is, [['where', 'The southwest, below Goa and Maharashtra.'], ['fact', 'Bengaluru is called the Silicon Valley of India.']], { capAlt: ['Bangalore'] });
  s('IN-KL', 'Kerala', 'Thiruvananthapuram', is, [['where', 'The thin strip on the southwest coast.'], ['nature', 'Famous for its backwaters, lagoons and canals along the coast.']]);
  s('IN-TN', 'Tamil Nadu', 'Chennai', is, [['where', 'The southeast tip, across from Sri Lanka.'], ['lang', 'Tamil is one of the oldest languages in the world.']], { capAlt: ['Madras'] });
  s('IN-PY', 'Puducherry', 'Puducherry', iu, [['where', 'Little bits on the south coasts, mostly inside Tamil Nadu.'], ['history', 'Four bits of old French India, handed over to India in 1954.']], { alt: ['Pondicherry'] });
  s('IN-LD', 'Lakshadweep', 'Kavaratti', iu, [['where', 'The tiny coral islands west of Kerala, in the Arabian Sea.'], ['fact', '36 islands with only about 33 km² (13 square miles) of land.']]);
  s('IN-AN', 'Andaman and Nicobar Islands', 'Sri Vijaya Puram', iu, [['where', 'The long chain of islands far out in the Bay of Bengal.'], ['nature', 'Barren Island has India’s only active volcano.']], { capAlt: ['Port Blair'], alt: ['Andaman and Nicobar'] });

  // ---------- Japan: 47 prefectures ----------
  const jp = 'Prefecture of Japan';
  const j = (n, name, cap, facts, extra) => s('JP-' + n, name, cap, jp, facts, extra);
  j('01', 'Hokkaido', 'Sapporo', [['where', 'The big northern island.'], ['fact', 'The largest prefecture. It was mainly the land of the Ainu people before Japanese settlers took it over.']], { alt: ['Hokkaidō'] });
  j('02', 'Aomori', 'Aomori', [['where', 'The northern tip of the main island, Honshu.'], ['fact', 'Japan’s biggest apple grower for more than 100 years.']]);
  j('03', 'Iwate', 'Morioka', [['where', 'The northeast, on the Pacific, below Aomori.'], ['fact', 'The second-biggest prefecture, after Hokkaido.']]);
  j('04', 'Miyagi', 'Sendai', [['where', 'The northeast, on the Pacific, below Iwate.'], ['nature', 'Matsushima Bay, dotted with pine-covered islands, is one of the Three Views of Japan.']]);
  j('05', 'Akita', 'Akita', [['where', 'The northwest, on the Sea of Japan, below Aomori.'], ['fact', 'The Akita dog breed is named after it.']]);
  j('06', 'Yamagata', 'Yamagata', [['where', 'The northwest, on the Sea of Japan, below Akita.'], ['fact', 'Japan’s biggest grower of cherries and pears.']]);
  j('07', 'Fukushima', 'Fukushima', [['where', 'The bottom of the northeast, on the Pacific.'], ['history', 'In 2011 an earthquake and tsunami caused a meltdown at the Fukushima Daiichi nuclear power plant.']]);
  j('08', 'Ibaraki', 'Mito', [['where', 'On the Pacific, northeast of Tokyo.'], ['nature', 'Lake Kasumigaura, Japan’s second-largest lake, is here.']]);
  j('09', 'Tochigi', 'Utsunomiya', [['where', 'Inland, north of Tokyo.'], ['fact', 'Nikkō’s old shrines and temples are a World Heritage Site.']]);
  j('10', 'Gunma', 'Maebashi', [['where', 'Inland, northwest of Tokyo.'], ['nature', 'Famous for hot springs, like Kusatsu.']]);
  j('11', 'Saitama', 'Saitama', [['where', 'Just north of Tokyo.'], ['people', 'More than 7 million people live here.']]);
  j('12', 'Chiba', 'Chiba', [['where', 'The peninsula east of Tokyo Bay.'], ['fact', 'Narita Airport and the Tokyo Disney Resort are here.']]);
  j('13', 'Tokyo', 'Shinjuku', [['where', 'On Tokyo Bay, between Saitama and Kanagawa.'], ['fact', 'Japan’s capital and biggest city.']], { capAlt: ['Tokyo'] });
  j('14', 'Kanagawa', 'Yokohama', [['where', 'Just southwest of Tokyo, on the bay.'], ['history', 'Kamakura was Japan’s seat of power from 1185 to 1333.']]);
  j('15', 'Niigata', 'Niigata', [['where', 'The long one on the Sea of Japan coast, in the middle of Honshu.'], ['fact', 'Japan’s top rice grower, also known for its sake.']]);
  j('16', 'Toyama', 'Toyama', [['where', 'On the Sea of Japan, around a bay, west of Niigata.'], ['fact', 'The Kurobe Dam, on the Kurobe River, makes electricity here.']]);
  j('17', 'Ishikawa', 'Kanazawa', [['where', 'The one with the long Noto Peninsula poking into the Sea of Japan.'], ['fact', 'Kanazawa’s Kenroku-en is one of Japan’s three great gardens.']]);
  j('18', 'Fukui', 'Fukui', [['where', 'On the Sea of Japan, curving around a bay, below Ishikawa.'], ['fact', 'Many dinosaur fossils have been dug up here, like those of Fukuiraptor.']]);
  j('19', 'Yamanashi', 'Kōfu', [['where', 'Inland, west of Tokyo, on the north side of Mount Fuji.'], ['nature', 'The Fuji Five Lakes lie at the foot of Mount Fuji.']], { capAlt: ['Kofu'] });
  j('20', 'Nagano', 'Nagano', [['where', 'The big mountain one in the middle of Honshu.'], ['fact', 'Hosted the 1998 Winter Olympics.']]);
  j('21', 'Gifu', 'Gifu', [['where', 'Inland in the middle, north of Nagoya.'], ['fact', 'Shirakawa’s old villages are a World Heritage Site.']]);
  j('22', 'Shizuoka', 'Shizuoka', [['where', 'On the Pacific, on the south side of Mount Fuji.'], ['fact', 'Japan’s green tea heartland.']]);
  j('23', 'Aichi', 'Nagoya', [['where', 'On the Pacific, around Nagoya, between Shizuoka and Mie.'], ['fact', 'The Toyota car company is based here.']]);
  j('24', 'Mie', 'Tsu', [['where', 'The long one on the Pacific, south of Nagoya.'], ['fact', 'The Ise Grand Shrine, one of Shinto’s oldest and holiest places, is here.']]);
  j('25', 'Shiga', 'Ōtsu', [['where', 'Inland, the one filled by a big lake, next to Kyoto.'], ['nature', 'Lake Biwa is Japan’s biggest lake.']], { capAlt: ['Otsu'] });
  j('26', 'Kyoto', 'Kyoto', [['where', 'From the Sea of Japan down to the old capital, north of Osaka.'], ['history', 'For most of its history, Kyoto was Japan’s imperial capital.']]);
  j('27', 'Osaka', 'Osaka', [['where', 'The small, crowded one on Osaka Bay.'], ['fact', 'The second-smallest prefecture, but one of the most crowded.']]);
  j('28', 'Hyogo', 'Kobe', [['where', 'From the Sea of Japan down to Kobe, west of Osaka.'], ['fact', 'Himeji Castle is a World Heritage Site.']], { alt: ['Hyōgo'] });
  j('29', 'Nara', 'Nara', [['where', 'Inland, south of Kyoto.'], ['history', 'Nara was one of Japan’s first capitals, from 710 to 784.']]);
  j('30', 'Wakayama', 'Wakayama', [['where', 'The southern tip of the Kii Peninsula.'], ['fact', 'Pilgrims visit Mount Kōya’s old temples and the Kumano Shrines.']]);
  j('31', 'Tottori', 'Tottori', [['where', 'On the Sea of Japan, west of Hyogo.'], ['nature', 'The Tottori Sand Dunes are the biggest in Japan.'], ['people', 'The fewest people of any prefecture.']]);
  j('32', 'Shimane', 'Matsue', [['where', 'The long one on the Sea of Japan, west of Tottori.'], ['fact', 'Izumo Taisha is one of Japan’s oldest shrines.']]);
  j('33', 'Okayama', 'Okayama', [['where', 'On the Inland Sea, below Tottori.'], ['fact', 'Kurashiki, an old canal town, is here.']]);
  j('34', 'Hiroshima', 'Hiroshima', [['where', 'On the Inland Sea, west of Okayama.'], ['history', 'Hiroshima was hit by an atomic bomb in 1945. The Atomic Dome, one of the few buildings left from before, is a World Heritage Site.']]);
  j('35', 'Yamaguchi', 'Yamaguchi', [['where', 'The western tip of Honshu.'], ['history', 'Its old rulers copied Kyoto’s city plan, so Yamaguchi was called the “Kyoto of the West.”']]);
  j('36', 'Tokushima', 'Tokushima', [['where', 'The east end of Shikoku island.'], ['fact', 'The Ōnaruto Bridge crosses the Naruto Strait to Awaji Island.']]);
  j('37', 'Kagawa', 'Takamatsu', [['where', 'The north side of Shikoku, on the Inland Sea.'], ['fact', 'The smallest prefecture, famous for udon noodles.']]);
  j('38', 'Ehime', 'Matsuyama', [['where', 'The northwest side of Shikoku.'], ['fact', 'Dōgo Onsen in Matsuyama is the oldest hot spring still in use in Japan.']]);
  j('39', 'Kochi', 'Kōchi', [['where', 'The long south side of Shikoku, on the Pacific.'], ['history', 'Sakamoto Ryōma, a leader of the Meiji Restoration, was born in Kōchi.']], { alt: ['Kōchi'], capAlt: ['Kochi'] });
  j('40', 'Fukuoka', 'Fukuoka', [['where', 'The north of Kyushu island.'], ['fact', 'Fukuoka is the biggest city on Kyushu.']]);
  j('41', 'Saga', 'Saga', [['where', 'The small one in northwest Kyushu.'], ['fact', 'Arita, Imari and Karatsu are known for their porcelain and pottery.']]);
  j('42', 'Nagasaki', 'Nagasaki', [['where', 'The ragged west end of Kyushu, with many islands.'], ['history', 'When Japan closed itself off, foreign trade was allowed only with Chinese and Dutch traders at Dejima, in Nagasaki.']]);
  j('43', 'Kumamoto', 'Kumamoto', [['where', 'The middle-west of Kyushu.'], ['nature', 'Mount Aso is the largest active volcano in Japan.']]);
  j('44', 'Oita', 'Ōita', [['where', 'The northeast of Kyushu.'], ['nature', 'More hot springs than any other prefecture, many at Beppu.']], { alt: ['Ōita'], capAlt: ['Oita'] });
  j('45', 'Miyazaki', 'Miyazaki', [['where', 'The southeast of Kyushu, on the Pacific.'], ['history', 'It was once Hyūga Province.']]);
  j('46', 'Kagoshima', 'Kagoshima', [['where', 'The south end of Kyushu, and islands below it.'], ['nature', 'Sakurajima, one of Japan’s most active volcanoes, rises from the bay opposite Kagoshima city.']]);
  j('47', 'Okinawa', 'Naha', [['where', 'The chain of small islands far to the southwest.'], ['history', 'Once the center of the Ryukyu Kingdom, a trading hub with its own kings.']]);

  window.TOPICS.push(
    { id: 'cn-provinces', hard: true, region: 'as', name: 'China', children: [
      { id: 'cn-north', name: 'The north & west', items: ['s-CN-XJ', 's-CN-XZ', 's-CN-QH', 's-CN-GS', 's-CN-NM', 's-CN-NX', 's-CN-SN', 's-CN-SX', 's-CN-HE', 's-CN-BJ', 's-CN-TJ', 's-CN-HL', 's-CN-JL', 's-CN-LN'] },
      { id: 'cn-south', name: 'The middle, south & coast', items: ['s-CN-SD', 's-CN-HA', 's-CN-HB', 's-CN-AH', 's-CN-JS', 's-CN-SH', 's-CN-ZJ', 's-CN-FJ', 's-CN-JX', 's-CN-HN', 's-CN-GD', 's-CN-GX', 's-CN-HI', 's-CN-HK', 's-CN-MO', 's-CN-SC', 's-CN-CQ', 's-CN-GZ', 's-CN-YN'] },
    ] },
    { id: 'in-states', hard: true, region: 'as', name: 'India', children: [
      { id: 'in-north', name: 'The north & northeast', items: ['s-IN-JK', 's-IN-LA', 's-IN-HP', 's-IN-PB', 's-IN-CH', 's-IN-HR', 's-IN-DL', 's-IN-UT', 's-IN-UP', 's-IN-RJ', 's-IN-BR', 's-IN-JH', 's-IN-WB', 's-IN-SK', 's-IN-AS', 's-IN-AR', 's-IN-NL', 's-IN-MN', 's-IN-MZ', 's-IN-TR', 's-IN-ML'] },
      { id: 'in-south', name: 'The middle & south', items: ['s-IN-GJ', 's-IN-DH', 's-IN-MP', 's-IN-CT', 's-IN-OR', 's-IN-MH', 's-IN-GA', 's-IN-TG', 's-IN-AP', 's-IN-KA', 's-IN-KL', 's-IN-TN', 's-IN-PY', 's-IN-LD', 's-IN-AN'] },
    ] },
    { id: 'jp-prefectures', hard: true, region: 'as', name: 'Japan', children: [
      { id: 'jp-east', name: 'Hokkaido, the northeast & Tokyo', items: ['s-JP-01', 's-JP-02', 's-JP-03', 's-JP-04', 's-JP-05', 's-JP-06', 's-JP-07', 's-JP-08', 's-JP-09', 's-JP-10', 's-JP-11', 's-JP-12', 's-JP-13', 's-JP-14'] },
      { id: 'jp-middle', name: 'The middle: Chubu & Kansai', items: ['s-JP-15', 's-JP-16', 's-JP-17', 's-JP-18', 's-JP-19', 's-JP-20', 's-JP-21', 's-JP-22', 's-JP-23', 's-JP-24', 's-JP-25', 's-JP-26', 's-JP-27', 's-JP-28', 's-JP-29', 's-JP-30'] },
      { id: 'jp-west', name: 'The west, Shikoku, Kyushu & Okinawa', items: ['s-JP-31', 's-JP-32', 's-JP-33', 's-JP-34', 's-JP-35', 's-JP-36', 's-JP-37', 's-JP-38', 's-JP-39', 's-JP-40', 's-JP-41', 's-JP-42', 's-JP-43', 's-JP-44', 's-JP-45', 's-JP-46', 's-JP-47'] },
    ] },
  );
  window.PATH.push('jp-east', 'jp-middle', 'jp-west', 'cn-north', 'cn-south', 'in-north', 'in-south');
})();

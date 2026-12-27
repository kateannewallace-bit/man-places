// Africa: countries, water, land and cities. The first fact, "where," is a memory hook for finding the place on the map.
// Each fact is [tag, text]. Names follow US State Department usage.
(function () {
  const C = (a3, name, cap, facts, extra) => place('c-' + a3, Object.assign({ name, kind: 'country', sub: 'Country', cap, facts }, extra || {}));
  const p = (id, name, sub, facts, extra) => place(id, Object.assign({ name, sub, facts }, extra || {}));
  const c = (id, name, at, sub, facts, extra) => place(id, Object.assign({ name, at, kind: 'city', sub, facts }, extra || {}));

  // ---------- North Africa ----------
  C('MAR', 'Morocco', 'Rabat', [
    ['where', 'The northwest corner, just across the Strait of Gibraltar from Spain.'],
    ['lang', 'Arabic and Berber (Tamazight). French is widely spoken.'],
    ['nature', 'The Atlas Mountains run through it; in winter there is snow, and even skiing.'],
    ['fact', 'Casablanca, Marrakesh and Fez are its famous cities. Rabat is the capital.'],
    ['name', 'The English name comes from Marrakesh, the capital of its old Berber dynasties.'],
    ['history', 'Under the Almoravids and Almohads, Morocco ruled much of Spain as well as northwest Africa.'],
  ]);
  C('DZA', 'Algeria', 'Algiers', [
    ['where', 'The biggest one, filling the top middle. Most of it is the Sahara.'],
    ['size', 'The largest country in Africa.'],
    ['lang', 'Arabic and Berber. French is widely spoken.'],
    ['history', 'Here the Berber king Masinissa united the kingdom of Numidia about 200 BC, with Rome’s help.'],
    ['history', 'A French colony from the 1800s; independent in 1962.'],
  ]);
  C('TUN', 'Tunisia', 'Tunis', [
    ['where', 'The small one at the top, poking up toward Sicily.'],
    ['history', 'Carthage, Rome’s great rival, stood near Tunis. Its general Hannibal took war elephants across the Alps.'],
    ['lang', 'Arabic.'],
    ['history', 'Kairouan, inland, was the first Islamic city in northwest Africa.'],
    ['history', 'The Arab Spring of 2011 began with Tunisia’s revolution.'],
  ]);
  C('LBY', 'Libya', 'Tripoli', [
    ['where', 'The big square one on the Mediterranean, between Egypt and Algeria.'],
    ['nature', 'About nine tenths of it is desert.'],
    ['lang', 'Arabic.'],
    ['history', 'Greeks founded the city of Cyrene on its eastern coast in 630 BC.'],
    ['history', 'Later an Italian colony, it became independent as a kingdom in 1951.'],
  ]);
  C('EGY', 'Egypt', 'Cairo', [
    ['where', 'The square one in the northeast corner, with the Nile running up through it to the Mediterranean.'],
    ['history', 'The Great Pyramid of Giza, built about 4,500 years ago, was the tallest building in the world for nearly 4,000 years.'],
    ['people', 'Almost everyone lives within a few miles of the Nile; the rest is desert.'],
    ['fact', 'Its Sinai Peninsula reaches across the Suez Canal into Asia.'],
  ]);
  C('SDN', 'Sudan', 'Khartoum', [
    ['where', 'Below Egypt, on the Red Sea. The Blue Nile and White Nile meet at Khartoum.'],
    ['history', 'It has more pyramids than Egypt, built by the ancient kingdom of Kush.'],
    ['lang', 'Arabic and English.'],
    ['history', 'The kingdom of Kerma grew up here on the Nile about 2500 BC, before Kush.'],
  ]);
  C('SDS', 'South Sudan', 'Juba', [
    ['where', 'Landlocked, just below Sudan.'],
    ['history', 'The world’s newest country, independent from Sudan in 2011.'],
    ['nature', 'The Sudd, one of the world’s biggest swamps, spreads along its Nile.'],
    ['people', 'The Dinka are its largest people and the Nuer the second largest.'],
  ]);
  C('SAH', 'Western Sahara', 'Laayoune', [
    ['where', 'The strip of Atlantic coast below Morocco.'],
    ['belongs', 'A disputed territory. Morocco controls most of it; the Polisario Front wants independence. The United States recognized Morocco’s claim in 2020.'],
    ['history', 'It was a Spanish colony, the Spanish Sahara, until 1975–1976.'],
  ], { sub: 'Territory, mostly controlled by Morocco', capAlt: ['El Aaiún'] });
  C('MRT', 'Mauritania', 'Nouakchott', [
    ['where', 'The big one on the Atlantic, below Western Sahara.'],
    ['nature', 'The Eye of the Sahara, a ring of rock about 40 km (25 miles) across, is so big astronauts use it as a landmark.'],
    ['lang', 'Arabic.'],
    ['history', 'In the 11th century desert Berbers here joined to form the Almoravid movement, which went on to rule Morocco.'],
    ['name', 'Arab geographers knew it as “the land of Chinguetti,” after its old desert town.'],
  ]);

  // ---------- West Africa ----------
  C('SEN', 'Senegal', 'Dakar', [
    ['where', 'The westernmost point of mainland Africa, wrapped around the Gambia.'],
    ['lang', 'French and Wolof.'],
    ['history', 'Gorée Island, off Dakar, is a memorial to the Atlantic slave trade. Its House of Slaves and Door of No Return remember the people taken from Africa.'],
  ]);
  C('GMB', 'Gambia', 'Banjul', [
    ['where', 'The thin finger poking into Senegal along the Gambia River.'],
    ['history', 'Kunta Kinteh Island, in the Gambia River, was a base for the West African slave trade. It is now a World Heritage Site.'],
    ['size', 'The smallest country on the African mainland.'],
    ['lang', 'English.'],
  ], { alt: ['The Gambia'] });
  C('GNB', 'Guinea-Bissau', 'Bissau', [
    ['where', 'Below Senegal, with a scatter of islands off its coast.'],
    ['lang', 'Portuguese.'],
    ['history', 'It was once part of the Mali Empire and of the kingdom of Kaabu.'],
    ['history', 'It declared independence from Portugal in 1973. Bissau, the capital, was added to its name so it wouldn’t be confused with Guinea next door.'],
  ]);
  C('GIN', 'Guinea', 'Conakry', [
    ['where', 'The curved one below Guinea-Bissau.'],
    ['nature', 'The Niger, Senegal and Gambia rivers all start in its highlands.'],
    ['lang', 'French.'],
    ['history', 'It was French Guinea until it became independent in 1958.'],
  ]);
  C('SLE', 'Sierra Leone', 'Freetown', [
    ['where', 'The round one on the coast, below Guinea.'],
    ['name', 'From the Portuguese for “lion mountains.”'],
    ['history', 'Freetown was founded in 1792 as a home for people freed from slavery.'],
    ['history', 'It became independent from the United Kingdom in 1961.'],
  ]);
  C('LBR', 'Liberia', 'Monrovia', [
    ['where', 'On the coast below Sierra Leone, where the coast turns east.'],
    ['history', 'Founded by freed Black Americans; independent in 1847. Monrovia is named after President James Monroe.'],
    ['lang', 'English.'],
  ]);
  C('CIV', 'Côte d’Ivoire', 'Yamoussoukro', [
    ['where', 'The square one on the south coast, between Liberia and Ghana.'],
    ['name', 'French for “Ivory Coast.”'],
    ['fact', 'The world’s biggest grower of cocoa, the beans chocolate is made from. Abidjan is its biggest city.'],
    ['history', 'The Kong Empire was one of several states here before French rule. Independent in 1960.'],
  ], { alt: ['Ivory Coast', "Cote d'Ivoire", "Côte d'Ivoire"] });
  C('GHA', 'Ghana', 'Accra', [
    ['where', 'On the Gulf of Guinea coast, between Côte d’Ivoire and Togo.'],
    ['history', 'European traders built about forty forts on this coast, then called the Gold Coast. Elmina Castle (1482) and Cape Coast Castle held captives for the Atlantic slave trade; they are now World Heritage Sites.'],
    ['name', 'After an old West African empire, further north.'],
    ['history', 'In 1957 it became the first colony south of the Sahara to win independence.'],
    ['lang', 'English.'],
    ['history', 'The Asante Empire grew up in its south, where the Akan kingdoms traded gold.'],
  ]);
  C('TGO', 'Togo', 'Lomé', [
    ['where', 'A thin strip between Ghana and Benin.'],
    ['lang', 'French.'],
    ['name', 'From Ewe words for “by the water.”'],
    ['history', 'Germany took it over in 1884 and called it Togoland.'],
  ], { capAlt: ['Lome'] });
  C('BEN', 'Benin', 'Porto-Novo', [
    ['where', 'Another thin strip, between Togo and Nigeria.'],
    ['history', 'Ouidah, on the coast, was one of the busiest slave ports in Africa. The kingdom of Dahomey captured people in wars and sold them to European slave traders.'],
    ['history', 'The kingdom of Dahomey was here; its women soldiers were famous.'],
    ['lang', 'French. The government works mostly from Cotonou.'],
  ]);
  C('BFA', 'Burkina Faso', 'Ouagadougou', [
    ['where', 'Landlocked, above Ghana.'],
    ['name', '“Land of upright people.”'],
    ['people', 'The Mossi are its largest people. They settled here between the 11th and 13th centuries.'],
    ['history', 'It was called Upper Volta, after the Volta River, when it became independent in 1960.'],
  ]);
  C('MLI', 'Mali', 'Bamako', [
    ['where', 'The big bow-tie-shaped one reaching up into the Sahara.'],
    ['history', 'Mansa Musa, its emperor in the 1300s, was so rich his trip to Mecca made gold lose value in Cairo. Timbuktu was a famous city of books and scholars.'],
    ['lang', 'Bambara is the most spoken language.'],
    ['history', 'Three empires in a row ruled here and controlled trade across the Sahara: Ghana, Mali and Songhai.'],
  ]);
  C('NER', 'Niger', 'Niamey', [
    ['where', 'The big landlocked one east of Mali, mostly desert.'],
    ['name', 'From the Niger River, which crosses its southwest corner.'],
    ['history', 'Large parts of it belonged to the Songhai Empire and the Sultanate of Agadez.'],
    ['trade', 'It exports uranium ore.'],
  ]);
  C('NGA', 'Nigeria', 'Abuja', [
    ['where', 'The big one at the inner corner of the Gulf of Guinea.'],
    ['history', 'Badagry, near Lagos, was a port of the Atlantic slave trade. A memorial there is called the Point of No Return.'],
    ['people', 'About 230 million people, the most in Africa.'],
    ['fact', 'Its film industry, Nollywood, makes more movies a year than Hollywood.'],
    ['lang', 'English, plus Hausa, Yoruba, Igbo and hundreds more.'],
    ['history', 'The Nok people made life-sized clay figures here, some of the earliest known sculptures in Africa.'],
  ]);
  C('CPV', 'Cabo Verde', 'Praia', [
    ['where', 'Islands far out in the Atlantic, west of Senegal.'],
    ['history', 'Its old capital, Ribeira Grande, was an important port for the slave trade from West Africa to the Americas.'],
    ['name', 'Portuguese for “green cape,” after the cape at Dakar.'],
    ['lang', 'Portuguese.'],
    ['history', 'Nobody lived here until Portuguese settlers came in the 15th century. Independent in 1975.'],
  ], { alt: ['Cape Verde'] });

  // ---------- Central Africa ----------
  C('TCD', 'Chad', 'N’Djamena', [
    ['where', 'The big landlocked one in the top middle, with Lake Chad on its western edge.'],
    ['nature', 'Lake Chad has shrunk by about nine tenths since the 1960s.'],
    ['lang', 'French and Arabic.'],
    ['history', 'The Kanem Empire, the longest-lasting of Chad’s old empires, took over from the Sao people by about the year 1000.'],
  ], { capAlt: ["N'Djamena", 'Ndjamena'] });
  C('CMR', 'Cameroon', 'Yaoundé', [
    ['where', 'In the bend of the Gulf of Guinea: a triangle with a long point reaching up to Lake Chad.'],
    ['fact', 'Called “Africa in miniature” for its deserts, rainforests, mountains and beaches.'],
    ['lang', 'French and English.'],
    ['name', 'From the Portuguese for “river of shrimps,” their name for the Wouri River.'],
    ['history', 'It became a German colony, Kamerun, in 1884.'],
  ], { capAlt: ['Yaounde'] });
  C('CAF', 'Central African Republic', 'Bangui', [
    ['where', 'Landlocked, right in the middle of Africa.'],
    ['lang', 'French and Sango.'],
    ['name', 'As a French colony it was Ubangi-Shari, after its two big rivers.'],
    ['history', 'Independent from France in 1960. From 1976 to 1979 its ruler, Bokassa, called it an empire and himself emperor.'],
  ], { alt: ['CAR'] });
  C('GNQ', 'Equatorial Guinea', 'Malabo', [
    ['where', 'A small square on the coast below Cameroon, plus Bioko island, where the capital is.'],
    ['lang', 'Spanish, the only African country where it is official.'],
    ['history', 'It was the colony of Spanish Guinea until it became independent in 1968.'],
  ]);
  C('GAB', 'Gabon', 'Libreville', [
    ['where', 'On the equator, on the coast below Equatorial Guinea.'],
    ['nature', 'Almost nine tenths rainforest, home to forest elephants and gorillas.'],
    ['lang', 'French.'],
    ['history', 'It was part of French Equatorial Africa from 1910. Independent in 1960.'],
  ]);
  C('COG', 'Republic of the Congo', 'Brazzaville', [
    ['where', 'The smaller Congo, west of the big one, across the Congo River.'],
    ['fact', 'Brazzaville and Kinshasa face each other across the river, the closest pair of capitals in the world after Rome and Vatican City.'],
    ['lang', 'French.'],
    ['name', 'Brazzaville is named after its founder, the explorer Pierre Savorgnan de Brazza.'],
    ['history', 'The Kongo, Tio and Loango kingdoms built trade links from here into the Congo Basin.'],
  ], { alt: ['Congo-Brazzaville', 'Congo Republic'] });
  C('COD', 'Democratic Republic of the Congo', 'Kinshasa', [
    ['where', 'The huge one in the middle, with only a sliver of coast.'],
    ['history', 'The Kingdom of Kongo, on the coast here and in northern Angola, sold war captives to Portuguese slave traders from the 1500s.'],
    ['size', 'The second-largest country in Africa.'],
    ['nature', 'The Congo River is the deepest river in the world, over 220 m (720 feet) deep in places.'],
    ['lang', 'French, plus Lingala, Swahili and others.'],
  ], { alt: ['DRC', 'DR Congo', 'Congo-Kinshasa'] });
  C('STP', 'São Tomé and Príncipe', 'São Tomé', [
    ['where', 'Two small islands in the Gulf of Guinea, right by the equator.'],
    ['history', 'In the 1500s the Portuguese brought enslaved Africans here to grow sugar, and the islands became Africa’s biggest sugar exporter.'],
    ['lang', 'Portuguese.'],
  ], { alt: ['Sao Tome and Principe'], capAlt: ['Sao Tome'] });

  // ---------- East Africa ----------
  C('ETH', 'Ethiopia', 'Addis Ababa', [
    ['where', 'In the Horn of Africa, high in the mountains, with no coast.'],
    ['history', 'Never made a colony (Italy occupied it from 1936 to 1941). Coffee was first grown here.'],
    ['fact', 'Its calendar runs about seven to eight years behind ours.'],
    ['people', 'About 130 million people, second in Africa after Nigeria.'],
  ]);
  C('ERI', 'Eritrea', 'Asmara', [
    ['where', 'Along the Red Sea, above Ethiopia.'],
    ['history', 'Independent from Ethiopia in 1993.'],
    ['history', 'The kingdom of Aksum, one of the great powers of the ancient world, was centered here and in northern Ethiopia.'],
    ['history', 'Italy’s colony here, set up in 1889, gave the country the borders it has today.'],
  ]);
  C('DJI', 'Djibouti', 'Djibouti', [
    ['where', 'Small, at the mouth of the Red Sea.'],
    ['nature', 'Lake Assal, 155 m (509 feet) below sea level, is the lowest point in Africa.'],
    ['history', 'It was part of the Land of Punt, which traded with ancient Egypt.'],
    ['history', 'Once French Somaliland, it grew as the port for Ethiopia, joined to it by a railroad.'],
  ]);
  C('SOM', 'Somalia', 'Mogadishu', [
    ['where', 'The 7-shaped one wrapping around the tip of the Horn of Africa.'],
    ['nature', 'The longest coastline on mainland Africa.'],
    ['lang', 'Somali and Arabic.'],
    ['history', 'In the Middle Ages the Ajuran and other Somali sultanates ran the region’s sea trade.'],
    ['history', 'Two territories, one British and one Italian, joined to form it in 1960.'],
  ]);
  C('KEN', 'Kenya', 'Nairobi', [
    ['where', 'On the Indian Ocean, with the equator running through its middle.'],
    ['nature', 'Every year huge herds of wildebeest cross into its Maasai Mara from Tanzania.'],
    ['lang', 'Swahili and English.'],
    ['history', 'Near Lake Turkana, fossil hunters found the “Turkana Boy,” a human ancestor 1.6 million years old.'],
    ['history', 'Independent from the United Kingdom in 1963.'],
  ]);
  C('UGA', 'Uganda', 'Kampala', [
    ['where', 'Landlocked, on the north shore of Lake Victoria.'],
    ['nature', 'About half the world’s mountain gorillas live in its Bwindi forest.'],
    ['name', 'After Buganda, the old kingdom in its south, around Kampala.'],
    ['history', 'In the 1860s British explorers came here looking for the source of the Nile. Independent in 1962.'],
  ]);
  C('RWA', 'Rwanda', 'Kigali', [
    ['where', 'Tiny and hilly, just south of Uganda.'],
    ['name', 'Called the land of a thousand hills.'],
    ['history', 'The Kingdom of Rwanda began in the 15th century. Germany took it in 1897, then Belgium in 1916.'],
    ['nature', 'About a third of the world’s mountain gorillas live in its Volcanoes National Park.'],
  ]);
  C('BDI', 'Burundi', 'Gitega', [
    ['where', 'Tiny, just south of Rwanda, on Lake Tanganyika.'],
    ['fact', 'Its capital moved from Bujumbura to Gitega in 2019.'],
    ['history', 'It was an independent kingdom for more than 200 years before German and then Belgian rule.'],
    ['water', 'One of the sources of the Nile rises in its hills.'],
  ]);
  C('TZA', 'Tanzania', 'Dodoma', [
    ['where', 'Below Kenya, on the Indian Ocean.'],
    ['history', 'In the 1800s Stone Town, on Zanzibar, was a center of the Indian Ocean slave trade. A cathedral now stands where its biggest slave market was.'],
    ['nature', 'Kilimanjaro, Africa’s highest mountain, and the Serengeti are both here.'],
    ['fact', 'The name joins Tanganyika and Zanzibar, which united in 1964. Dar es Salaam is its biggest city.'],
    ['history', 'Kilwa, a trading city on its coast, grew rich from gold and struck its own coins.'],
  ]);
  C('MWI', 'Malawi', 'Lilongwe', [
    ['where', 'The long thin one along Lake Malawi.'],
    ['nature', 'Lake Malawi holds more kinds of fish than any other lake.'],
    ['history', 'The Maravi kingdom flourished here from the 16th century.'],
    ['name', 'It was Nyasaland under the British, and became Malawi at independence in 1964.'],
  ]);
  C('MOZ', 'Mozambique', 'Maputo', [
    ['where', 'The long one down the southeast coast, across from Madagascar.'],
    ['history', 'The Island of Mozambique was a Portuguese trading post for slaves, spices and gold.'],
    ['lang', 'Portuguese.'],
    ['history', 'Vasco da Gama arrived in 1498. After over four centuries of Portuguese rule, it became independent in 1975.'],
  ]);
  C('MDG', 'Madagascar', 'Antananarivo', [
    ['where', 'The huge island off the southeast coast.'],
    ['nature', 'Most of its animals and plants live nowhere else. Lemurs are found in the wild only here and on the Comoros.'],
    ['lang', 'Malagasy and French. Malagasy is related to languages of Indonesia, across the ocean.'],
    ['history', 'Its first settlers came by outrigger canoe from what is now Indonesia, about 500 to 700 CE.'],
  ]);
  C('COM', 'Comoros', 'Moroni', [
    ['where', 'Small islands between the top of Madagascar and Mozambique.'],
    ['lang', 'Comorian, Arabic and French.'],
    ['history', 'From 1500 the Sultanate of Anjouan was the strongest of the islands. Independent from France in 1975.'],
    ['nature', 'The islands are volcanic.'],
  ]);
  C('SYC', 'Seychelles', 'Victoria', [
    ['where', 'Islands scattered far out in the Indian Ocean, northeast of Madagascar.'],
    ['people', 'Africa’s smallest country by people, about 100,000.'],
    ['nature', 'Home of the coco de mer, a palm with the biggest seed in the world.'],
    ['history', 'Nobody lived here before outsiders came. France and Britain both wanted it; Britain won in the early 1800s. Independent in 1976.'],
  ]);
  C('MUS', 'Mauritius', 'Port Louis', [
    ['where', 'A small island east of Madagascar.'],
    ['history', 'The dodo lived only here. The last widely accepted sighting was in 1662.'],
    ['name', 'The Dutch named it in 1598 after their prince, Maurice of Orange.'],
    ['history', 'The French called it “Isle de France” from 1715. Britain seized it in 1810.'],
  ]);

  // ---------- southern Africa ----------
  C('AGO', 'Angola', 'Luanda', [
    ['where', 'The big one on the Atlantic, below the two Congos.'],
    ['history', 'Luanda, the capital, was for centuries the center of the slave trade to Brazil.'],
    ['fact', 'A small piece, Cabinda, sits apart, north of the Congo River.'],
    ['lang', 'Portuguese.'],
    ['history', 'The Kingdom of Kongo was the strongest here from the 14th century. Ndongo and Matamba lay to its south.'],
  ]);
  C('ZMB', 'Zambia', 'Lusaka', [
    ['where', 'Landlocked, in the middle of the south, shaped a bit like a butterfly.'],
    ['nature', 'Victoria Falls is on its border with Zimbabwe.'],
    ['history', 'It was Northern Rhodesia under the British, and became Zambia at independence in 1964.'],
  ]);
  C('ZWE', 'Zimbabwe', 'Harare', [
    ['where', 'Landlocked, between the Zambezi and Limpopo rivers.'],
    ['name', '“Houses of stone,” after Great Zimbabwe, a ruined stone city built about 800 years ago.'],
    ['history', 'Great Zimbabwe, built by the Shona people, was one of Africa’s major trade centers by the 13th century.'],
  ]);
  C('BWA', 'Botswana', 'Gaborone', [
    ['where', 'Landlocked, above South Africa. Most of it is the Kalahari.'],
    ['nature', 'More elephants than any other country.'],
    ['history', 'It was a British protectorate, Bechuanaland, from 1885 to 1966.'],
    ['trade', 'It produces more diamonds than any country but Russia.'],
  ]);
  C('NAM', 'Namibia', 'Windhoek', [
    ['where', 'On the Atlantic above South Africa, with a thin strip poking east.'],
    ['nature', 'The Namib, along its coast, is often called the oldest desert in the world.'],
    ['history', 'It became a German colony, South West Africa, in 1884. South African forces took it in 1915.'],
    ['history', 'Germany’s campaign against the Herero and Nama peoples, from 1904 to 1908, is called the first genocide of the 20th century.'],
  ]);
  C('ZAF', 'South Africa', 'Pretoria', [
    ['where', 'The bottom of Africa.'],
    ['gov', 'It has three capitals: Pretoria for the government, Cape Town for parliament and Bloemfontein for the courts.'],
    ['history', 'Nelson Mandela became its first Black president in 1994, when apartheid ended.'],
    ['lang', 'Twelve official languages, including Zulu, Xhosa, Afrikaans and English.'],
    ['history', 'The Kingdom of Mapungubwe, by the Limpopo, began in the 13th century.'],
    ['history', 'The Dutch started the first European settlement in 1652, at Table Bay, where Cape Town is.'],
  ], { capAlt: ['Cape Town', 'Bloemfontein'] });
  C('LSO', 'Lesotho', 'Maseru', [
    ['where', 'The round country completely surrounded by South Africa.'],
    ['fact', 'The only country entirely higher than 1,000 m (3,281 feet).'],
    ['history', 'King Moshoeshoe I formed it in 1824. It became independent in 1966.'],
  ]);
  C('SWZ', 'Eswatini', 'Mbabane', [
    ['where', 'The small one tucked between South Africa and Mozambique.'],
    ['name', 'Called Swaziland until 2018.'],
    ['gov', 'One of the few countries where the king still holds full power.'],
    ['history', 'It is named after Mswati II, the 19th-century king who made the country bigger and united it.'],
  ], { alt: ['Swaziland'] });

  // ---------- water ----------
  p('w-atlantic-af', 'Atlantic Ocean', 'Ocean', [['where', 'All along Africa’s western side.'], ['fact', 'Africa’s bulge and South America’s fit together like puzzle pieces: they were joined until about 130 million years ago.']], { alt: ['Atlantic'] });
  p('w-indian-af', 'Indian Ocean', 'Ocean', [['where', 'Along Africa’s eastern side.'], ['fact', 'For centuries, sailing ships rode its monsoon winds between East Africa, Arabia and India.']], { alt: ['Indian'] });
  p('w-mediterranean-af', 'Mediterranean Sea', 'Sea', [['where', 'Along Africa’s top edge, between it and Europe.'], ['history', 'The Roman Empire is the only state ever to control all of its coasts. Romans called it “Our Sea.”']], { alt: ['Mediterranean'] });
  p('w-red-sea', 'Red Sea', 'Sea', [['where', 'The long thin sea between northeast Africa and Arabia.'], ['nature', 'It is slowly widening as Africa and Arabia pull apart.'], ['name', 'Europeans once called it the Erythraean Sea.']]);
  p('w-gulf-of-guinea', 'Gulf of Guinea', 'Gulf', [['where', 'The big inner curve of Africa’s west coast.'], ['fact', 'The equator and the line of 0° longitude cross in it.'], ['history', 'The Portuguese built a fort, today’s Elmina, on the Gold Coast here.']]);
  p('w-mozambique-channel', 'Mozambique Channel', 'Channel', [['where', 'Between Mozambique and Madagascar.'], ['size', 'About 419 km (260 miles) across at its narrowest.'], ['water', 'A warm current runs south through it and feeds the Agulhas Current.']]);
  p('w-gulf-of-aden', 'Gulf of Aden', 'Gulf', [['where', 'Between Somalia and Yemen, leading into the Red Sea.'], ['trade', 'Part of the shipping route through the Suez Canal. About 21,000 ships cross it a year.']]);
  p('w-gulf-of-sidra', 'Gulf of Sidra', 'Gulf', [['where', 'The big bite out of Libya’s coast.'], ['history', 'Ancient sailors called it the Great Syrtis and kept away from its notorious sandbanks.']]);
  p('w-bab-el-mandeb', 'Bab-el-Mandeb', 'Strait', [['where', 'The narrow strait at the bottom of the Red Sea, between Djibouti and Yemen.'], ['name', 'Arabic for “gate of grief,” for its dangerous waters.'], ['size', 'Only 26 km (16 miles) wide at its narrowest.'], ['history', 'Early humans probably crossed here on their way out of Africa.']], { alt: ['Bab el Mandeb'] });
  p('w-bight-of-benin', 'Bight of Benin', 'Bay', [['where', 'The western part of the Gulf of Guinea, off Togo, Benin and Nigeria.'], ['history', 'It was known as the Slave Coast, after the Atlantic slave trade.']]);
  p('w-bight-of-biafra', 'Bight of Biafra', 'Bay', [['where', 'The innermost corner of the Gulf of Guinea, by Cameroon.'], ['name', 'Also called the Bight of Bonny.']]);
  p('l-lake-victoria', 'Lake Victoria', 'Lake', [['where', 'The big round lake where Uganda, Kenya and Tanzania meet.'], ['size', 'The largest lake in Africa and the biggest tropical lake in the world. The White Nile flows out of it.'], ['name', 'The explorer John Hanning Speke named it after Queen Victoria in 1858. In Luganda it is Nnalubaale.']]);
  p('l-lake-tanganyika', 'Lake Tanganyika', 'Lake', [['where', 'The long thin lake down the western Rift Valley.'], ['size', 'The longest freshwater lake in the world, and the second deepest.'], ['history', 'Traders from Zanzibar had a caravan route to Ujiji, on its shore, in the 1800s.']]);
  p('l-lake-malawi', 'Lake Malawi', 'Lake', [['where', 'The long lake at the south end of the Rift Valley, along Malawi.'], ['nature', 'Home to hundreds of kinds of colorful cichlid fish.'], ['name', 'Nicknamed the Lake of Stars: David Livingstone saw the lanterns of fishing boats on it at night.']], { alt: ['Lake Nyasa'] });
  p('l-lake-chad', 'Lake Chad', 'Lake', [['where', 'Where Chad, Niger, Nigeria and Cameroon meet.'], ['nature', 'Shallow and shrinking: it is a fraction of its size in the 1960s.'], ['history', 'The Kanem Empire began on its northeast side around 900 CE.']]);
  p('l-lake-turkana', 'Lake Turkana', 'Lake', [['where', 'The long lake in northern Kenya.'], ['size', 'The largest desert lake in the world.'], ['history', 'Many fossils of early humans have been found around it.'], ['name', 'It used to be called Lake Rudolf, after an Austrian prince.']]);
  p('l-lake-albert', 'Lake Albert', 'Lake', [['where', 'On the border of Uganda and the Congo.'], ['name', 'Named in 1864 after Queen Victoria’s husband, Prince Albert, who had died not long before.'], ['water', 'Part of the upper Nile: the White Nile flows in from Lake Victoria.']]);
  p('l-lake-tana', 'Lake Tana', 'Lake', [['where', 'In the highlands of Ethiopia.'], ['fact', 'The Blue Nile starts here.'], ['history', 'Many of its islands have old monasteries or churches.']]);
  p('l-lake-volta', 'Lake Volta', 'Lake', [['where', 'The tree-shaped lake inside Ghana.'], ['size', 'One of the largest lakes made by a dam, by area.'], ['history', 'Made by the Akosombo Dam. About 78,000 people had to move, from 740 villages.']]);
  p('l-lake-kariba', 'Lake Kariba', 'Lake', [['where', 'The long lake on the Zambezi between Zambia and Zimbabwe.'], ['size', 'The largest lake made by a dam, by volume.'], ['history', 'The Zambezi filled it between 1958 and 1963, after the Kariba Dam was built.']]);
  p('l-lake-nasser', 'Lake Nasser', 'Lake', [['where', 'The long lake on the Nile in southern Egypt.'], ['history', 'Made by the Aswan High Dam in the 1960s. Ancient temples were moved to higher ground to save them.'], ['history', 'It covers part of Nubia, home of the ancient kingdom of Kush.']]);
  p('l-lake-mweru', 'Lake Mweru', 'Lake', [['where', 'On the border of Zambia and the Congo.'], ['water', 'The Congo River system runs through it: the Luapula flows in and the Luvua flows out.'], ['history', 'Arab and Swahili traders used an island in it as a base. The Kazembe kingdom was on its southern shore.']]);
  p('l-lake-kivu', 'Lake Kivu', 'Lake', [['where', 'Between Rwanda and the Congo.'], ['water', 'It empties south into Lake Tanganyika, down the Ruzizi River.'], ['nature', 'Its deep water holds a huge amount of methane gas.']]);
  p('r-nile-river', 'Nile River', 'River', [['where', 'From Lake Victoria north through Sudan and Egypt to the Mediterranean.'], ['size', 'Usually called the longest river in the world, about 6,650 km (4,130 miles).'], ['history', 'Its yearly flood spread rich silt along its banks, good for farming. Kush lay upstream of Egypt.']], { alt: ['Nile', 'White Nile'] });
  p('r-blue-nile', 'Blue Nile', 'River', [['where', 'From Lake Tana in Ethiopia to meet the White Nile at Khartoum.'], ['fact', 'It brings most of the Nile’s water.'], ['name', 'Its great waterfall is called Tis Abay, “great smoke.”'], ['today', 'Ethiopia began building the Grand Ethiopian Renaissance Dam on it in 2012.']]);
  p('r-congo-river', 'Congo River', 'River', [['where', 'The great arc through the Congo rainforest, crossing the equator twice, to the Atlantic.'], ['size', 'Africa’s second-longest river, and the deepest river in the world.'], ['name', 'After the Kingdom of Kongo, which was on its south bank.']], { alt: ['Congo'] });
  p('r-niger-river', 'Niger River', 'River', [['where', 'The boomerang-shaped river from Guinea up past Timbuktu and down through Nigeria to the sea.'], ['history', 'Timbuktu, near its northern bend, was the southern end of a great trade route across the Sahara.']], { alt: ['Niger'] });
  p('r-zambezi-river', 'Zambezi River', 'River', [['where', 'Across southern Africa from Zambia to the Indian Ocean in Mozambique.'], ['fact', 'It pours over Victoria Falls.'], ['today', 'Two big dams, Kariba and Cahora Bassa, make electricity from it.']], { alt: ['Zambezi'] });
  p('r-orange-river', 'Orange River', 'River', [['where', 'Across South Africa to the Atlantic, on the border with Namibia.'], ['name', 'Not for its color: it was named in 1779 for the Dutch royal family, the House of Orange.'], ['water', 'It starts in the Drakensberg mountains, in Lesotho.']], { alt: ['Orange'] });
  p('r-limpopo-river', 'Limpopo River', 'River', [['where', 'Along South Africa’s northern border to the Indian Ocean.'], ['fact', 'Kipling called it “great grey-green, greasy” in Just So Stories.'], ['history', 'Vasco da Gama anchored off its mouth in 1498.']], { alt: ['Limpopo'] });
  p('r-senegal-river', 'Senegal River', 'River', [['where', 'Along the border of Senegal and Mauritania to the Atlantic.'], ['history', 'Hanno, a sailor from Carthage, is said to have visited it around 450 BC.']], { alt: ['Senegal'] });
  p('r-volta-river', 'Volta River', 'River', [['where', 'Through Ghana to the Gulf of Guinea.'], ['name', 'Named by Portuguese gold traders.'], ['water', 'The Akosombo Dam holds it back to make Lake Volta.']], { alt: ['Volta'] });
  p('r-ubangi-river', 'Ubangi River', 'River', [['where', 'Along the southern border of the Central African Republic into the Congo.'], ['water', 'The Congo’s largest tributary from the north. Bangui, a capital city, is on it.']], { alt: ['Ubangi'] });
  p('r-kasai-river', 'Kasai River', 'River', [['where', 'From Angola into the southern Congo.'], ['trade', 'Diamonds are found in it.']], { alt: ['Kasai'] });
  p('r-benue-river', 'Benue River', 'River', [['where', 'From Cameroon into Nigeria, where it joins the Niger.'], ['water', 'Boats can use almost all of its 1,400 km (870 miles) in the summer months.']], { alt: ['Benue'] });
  p('r-okavango-river', 'Okavango River', 'River', [['where', 'From Angola into Botswana, where it spreads out and disappears.'], ['nature', 'It never reaches the sea: it soaks into the Kalahari.'], ['name', 'It is the Cubango in Angola and the Kavango in Namibia.']], { alt: ['Okavango'] });
  p('r-suez-canal', 'Suez Canal', 'Canal', [['where', 'In Egypt, between the Mediterranean and the Red Sea.'], ['history', 'Opened in 1869, it lets ships skip the long trip around Africa.'], ['history', 'Egypt’s president Nasser took it over from its European owners in 1956, which led to the Suez Crisis.'], ['history', 'An ancient canal was completed here by the Persian king Darius I, about 2,500 years ago.']]);
  p('r-chari-river', 'Chari River', 'River', [['where', 'Through Chad into Lake Chad.'], ['fact', 'It brings most of Lake Chad’s water.'], ['people', 'Much of Chad’s population lives near it, including in the capital, N’Djamena.']], { alt: ['Chari'] });
  p('r-jubba-river', 'Jubba River', 'River', [['where', 'From Ethiopia through southern Somalia to the Indian Ocean.'], ['history', 'The Ajuran Sultanate’s farms filled its valley.']], { alt: ['Jubba', 'Juba River'] });
  p('r-vaal-river', 'Vaal River', 'River', [['where', 'In South Africa, flowing into the Orange River.'], ['water', 'The longest river entirely inside South Africa, and the Orange’s largest tributary.']], { alt: ['Vaal'] });
  p('r-atbara-river', 'Atbara River', 'River', [['where', 'From Ethiopia into the Nile in Sudan.'], ['fact', 'The last river to join the Nile before the sea.'], ['water', 'It rises about 5 m (18 feet) in the rainy season.']], { alt: ['Atbara'] });

  // ---------- land ----------
  p('g-sahara', 'Sahara', 'Desert', [['where', 'Almost the whole top third of Africa.'], ['size', 'The largest hot desert in the world, about 9.2 million km² (3.6 million square miles).'], ['name', 'Arabic for “desert.”'], ['history', 'It keeps changing between desert and grassland, over a cycle of about 20,000 years.']], { alt: ['Sahara Desert'] });
  p('g-sahel', 'Sahel', 'Region', [['where', 'The band of dry grassland along the southern edge of the Sahara.'], ['name', 'Arabic for “shore,” the shore of the desert.'], ['history', 'Kingdoms grew here from about 750 CE, with cities such as Timbuktu, Gao and Djenné.'], ['today', 'Countries here are planting trees, the Great Green Wall, to hold back the desert.']]);
  p('g-kalahari-desert', 'Kalahari Desert', 'Desert', [['where', 'In the middle of southern Africa, mostly Botswana.'], ['nature', 'More a dry savanna than sand dunes; lions, meerkats and gemsbok live there.'], ['name', 'From a Tswana word for “the great thirst.”'], ['people', 'The San people have lived here for 20,000 years.']], { alt: ['Kalahari'] });
  p('g-namib-desert', 'Namib Desert', 'Desert', [['where', 'Along the Atlantic coast of Namibia.'], ['nature', 'Its red dunes are some of the tallest in the world; fog from the sea gives beetles their water.'], ['history', 'Fog here is dangerous to ships: more than a thousand wrecks lie along its Skeleton Coast.']], { alt: ['Namib'] });
  p('g-atlas-mountains', 'Atlas Mountains', 'Mountain range', [['where', 'Across Morocco, Algeria and Tunisia in the northwest.'], ['name', 'After Atlas, the giant of Greek myth who held up the sky.'], ['people', 'Mostly Berbers live here.']]);
  p('g-ethiopian-highlands', 'Ethiopian Highlands', 'Highlands', [['where', 'The high land covering most of Ethiopia.'], ['nature', 'Called the roof of Africa. Their summer rains flood the Nile.'], ['history', 'Coffee plants came from the old Kingdom of Kaffa, in the south.']]);
  p('g-great-rift-valley', 'Great Rift Valley', 'Valley', [['where', 'The long cracks running down East Africa, from Ethiopia to Mozambique, lined with lakes.'], ['nature', 'Africa is slowly splitting apart along it.']], { alt: ['Rift Valley'] });
  p('g-congo-basin', 'Congo Basin', 'Rainforest', [['where', 'The middle of Africa, around the Congo River.'], ['size', 'The second-largest rainforest in the world, after the Amazon.'], ['history', 'Bantu peoples moved in and founded the Kingdom of Kongo. By the late 1800s Belgium, France and Portugal ruled all of it.']]);
  p('g-drakensberg', 'Drakensberg', 'Mountain range', [['where', 'The wall of mountains in eastern South Africa and around Lesotho.'], ['name', 'Afrikaans for “dragon mountains.”'], ['history', 'San people painted on the walls of its caves.'], ['water', 'The Orange River starts here.']]);
  p('g-tibesti-mountains', 'Tibesti Mountains', 'Mountain range', [['where', 'Volcanic mountains in the Sahara, in northern Chad.'], ['people', 'Home of the Toubou, who used the mountains as a natural fortress.']]);
  p('g-ahaggar-mountains', 'Ahaggar Mountains', 'Mountain range', [['where', 'Volcanic mountains in the Sahara, in southern Algeria.'], ['people', 'Homeland of the Tuareg, desert people known for indigo-blue veils.'], ['nature', 'A few rare cheetahs still live here.']], { alt: ['Hoggar Mountains'] });
  p('g-horn-of-africa', 'Horn of Africa', 'Peninsula', [['where', 'The pointed tip of East Africa, sticking out like a rhino’s horn.'], ['history', 'Probably the land the ancient Egyptians called Punt. The kingdom of Aksum rose here later.']], { alt: ['Somali Peninsula'] });
  p('g-nile-delta', 'Nile Delta', 'Delta', [['where', 'The green fan where the Nile meets the Mediterranean.'], ['fact', 'It gave the word “delta” its meaning: the Greeks thought it looked like their letter Δ.'], ['size', 'About 240 km (150 miles) of coast, from Alexandria to Port Said.']]);
  p('g-niger-delta', 'Niger Delta', 'Delta', [['where', 'Where the Niger meets the sea, in southern Nigeria.'], ['history', 'It was once called the Oil Rivers, for its palm oil.']]);
  p('g-sudd', 'Sudd', 'Swamp', [['where', 'In South Sudan, along the Nile.'], ['name', 'Arabic for “barrier”: its floating plants blocked boats.'], ['history', 'Roman soldiers sent by the emperor Nero in 61 CE could not get past it.']]);
  p('g-libyan-desert', 'Libyan Desert', 'Desert', [['where', 'The eastern Sahara, across Libya, Egypt and Sudan.'], ['nature', 'Its Great Sand Sea stretches across the border between Libya and Egypt.']]);
  p('g-nubian-desert', 'Nubian Desert', 'Desert', [['where', 'In northeastern Sudan, east of the Nile.'], ['history', 'Traders from ancient Egypt crossed it to buy gold and cloth in Nubia.']]);
  p('g-canary-islands', 'Canary Islands', 'Islands', [['where', 'Islands off Morocco’s Atlantic coast. They belong to Spain.'], ['name', 'From the Latin for “dog islands”; canaries are named after the islands, not the other way around.'], ['history', 'Spanish ships stopped here on the way to the Americas to catch the trade winds.']], { alt: ['Canaries'], mapLabel: true });
  p('g-tenere', 'Ténéré', 'Desert', [['where', 'In the Sahara, in northeast Niger.'], ['name', 'Tuareg for “desert.” A lone tree there, the Tree of Ténéré, was the most isolated tree on Earth until a truck hit it in 1973.'], ['history', 'Salt caravans cross it between rows of dunes. It was greener once: hunters left rock pictures here about 10,000 years ago.']], { alt: ['Tenere'] });
  p('g-victoria-falls', 'Victoria Falls', 'Waterfall', [['where', 'On the Zambezi, between Zambia and Zimbabwe.'], ['name', 'Locally Mosi-oa-Tunya, “the smoke that thunders.”'], ['history', 'David Livingstone named them after Queen Victoria in 1855.']]);
  p('g-zanzibar', 'Zanzibar', 'Island', [['where', 'The island off Tanzania’s coast.'], ['fact', 'Famous for spices, especially cloves.'], ['history', 'A central Swahili trading town by the end of the 10th century; later ruled by Oman.']]);
  p('g-cape-of-good-hope', 'Cape of Good Hope', 'Cape', [['where', 'Near Cape Town, at the southwest tip of Africa.'], ['history', 'Bartolomeu Dias sailed around it in 1488.'], ['name', 'Dias called it the Cape of Storms.']]);
  p('g-okavango-delta', 'Okavango Delta', 'Delta', [['where', 'In northern Botswana, where the Okavango River spreads into the Kalahari.'], ['nature', 'A green oasis full of elephants, hippos and lions.'], ['history', 'Long ago this was part of a giant lake, Makgadikgadi.']]);
  p('g-serengeti', 'Serengeti', 'Plain', [['where', 'In northern Tanzania, east of Lake Victoria.'], ['nature', 'Over a million wildebeest migrate across it each year.'], ['name', 'Often said to come from a Maasai word meaning “endless plains.”'], ['people', 'Maasai herders came here in the early 1800s.']]);
  p('g-pyramids-of-giza', 'Pyramids of Giza', 'Monument', [['where', 'Just outside Cairo, at the start of the Nile Delta.'], ['history', 'The only one of the Seven Wonders of the Ancient World still standing.'], ['history', 'The three big ones belong to the kings Khufu, Khafre and Menkaure.']], { alt: ['Pyramids'] });
  p('m-kilimanjaro', 'Kilimanjaro', 'Mountain', [['where', 'In northern Tanzania, near Kenya.'], ['size', 'The highest mountain in Africa, 5,895 m (19,341 feet), and the highest mountain in the world that stands alone.'], ['people', 'Its southern and eastern slopes were home to the Chagga kingdoms.'], ['history', 'Hans Meyer reached the top in 1889.']], { alt: ['Mount Kilimanjaro'] });
  p('m-mount-kenya', 'Mount Kenya', 'Mountain', [['where', 'In the middle of Kenya, right by the equator.'], ['size', 'Africa’s second-highest mountain. Kenya is named after it.'], ['people', 'Kikuyu, Meru, Embu and Maasai people live around it.']]);
  p('m-mount-stanley', 'Mount Stanley', 'Mountain', [['where', 'In the Rwenzori Mountains, between Uganda and the Congo.'], ['fact', 'Africa’s third-highest peak, with glaciers almost on the equator.'], ['name', 'After the explorer Henry Morton Stanley. It is also called Mount Ngaliema.']]);
  p('m-ras-dashen', 'Ras Dashen', 'Mountain', [['where', 'In the mountains of northern Ethiopia.'], ['size', 'The highest mountain in Ethiopia.'], ['nature', 'It snows here at night, and the snow is mostly gone by midday.']], { alt: ['Ras Dejen'] });
  p('m-toubkal', 'Toubkal', 'Mountain', [['where', 'In Morocco’s High Atlas, near Marrakesh.'], ['size', 'The highest mountain in North Africa.'], ['size', 'It is 4,167 m (13,671 feet) high.']], { alt: ['Jebel Toubkal'] });
  p('m-mount-cameroon', 'Mount Cameroon', 'Volcano', [['where', 'On Cameroon’s coast, by the Gulf of Guinea.'], ['nature', 'An active volcano and one of the rainiest places on Earth.'], ['name', 'Its local name, Mongo ma Ndemi, means “Mountain of Greatness.”']]);
  p('m-emi-koussi', 'Emi Koussi', 'Volcano', [['where', 'In the Tibesti Mountains of northern Chad.'], ['size', 'The highest point in the Sahara.'], ['size', 'It is 3,447 m (11,309 feet) high, with a salt lake on the floor of a crater.']]);
  p('m-thabana-ntlenyana', 'Thabana Ntlenyana', 'Mountain', [['where', 'In eastern Lesotho.'], ['size', 'The highest mountain in southern Africa.'], ['name', '“Beautiful little mountain.”'], ['water', 'The Orange River starts near it.']]);
  p('m-mount-teide', 'Mount Teide', 'Volcano', [['where', 'On Tenerife, in the Canary Islands.'], ['size', 'The highest mountain in Spain.'], ['history', 'The Guanches, who lived here before the Spanish, believed a powerful being lived inside it.']], { alt: ['Teide'] });

  // ---------- cities ----------
  c('city-cairo', 'Cairo', ['Cairo', 'EGY'], 'Capital of Egypt', [['where', 'On the Nile, just where it fans out into the delta.'], ['history', 'Founded in 969, it became the capital of the Fatimid Caliphate in 973.']], { rank: 1 });
  c('city-lagos', 'Lagos', ['Lagos', 'NGA'], 'City · Nigeria', [['where', 'On Nigeria’s coast, near Benin.'], ['people', 'Africa’s biggest city by some counts, and Nigeria’s capital until 1991.'], ['name', 'Portuguese for “lakes.” In Yoruba it is Èkó.']], { rank: 1 });
  c('city-kinshasa', 'Kinshasa', ['Kinshasa', 'COD'], 'Capital of the Democratic Republic of the Congo', [['where', 'On the Congo River, across from Brazzaville.'], ['fact', 'The biggest French-speaking city in the world.'], ['history', 'It was called Léopoldville until 1966, after the king of Belgium.']], { rank: 1 });
  c('city-johannesburg', 'Johannesburg', ['Johannesburg', 'ZAF'], 'City · South Africa', [['where', 'In the northeast of South Africa, inland.'], ['history', 'Founded in 1886 after gold was found there.']], { rank: 1 });
  c('city-luanda', 'Luanda', ['Luanda', 'AGO'], 'Capital of Angola', [['where', 'On Angola’s Atlantic coast.'], ['history', 'Founded by the Portuguese in 1576.']], { rank: 1 });
  c('city-nairobi', 'Nairobi', ['Nairobi', 'KEN'], 'Capital of Kenya', [['where', 'In southern Kenya, inland.'], ['nature', 'It has a national park with lions and giraffes inside the city limits.'], ['name', 'From a Maasai phrase for “place of cool waters.”']], { rank: 1 });
  c('city-addis-ababa', 'Addis Ababa', ['Addis Ababa', 'ETH'], 'Capital of Ethiopia', [['where', 'In the middle of Ethiopia, high in the mountains.'], ['name', '“New flower.” The African Union meets here.'], ['history', 'Founded in 1886 by Menelik II.']], { rank: 1 });
  c('city-khartoum', 'Khartoum', ['Khartoum', 'SDN'], 'Capital of Sudan', [['where', 'Where the Blue Nile meets the White Nile.'], ['history', 'Founded in 1821, when Egypt’s ruler Muhammad Ali had just taken over Sudan.']], { rank: 1 });
  c('city-dar-es-salaam', 'Dar es Salaam', ['Dar es Salaam', 'TZA'], 'City · Tanzania', [['where', 'On Tanzania’s coast, across from Zanzibar.'], ['name', 'Arabic for “house of peace.”'], ['history', 'A sultan of Zanzibar began building it in the 1860s, next to a fishing village.']], { rank: 1 });
  c('city-abidjan', 'Abidjan', ['Abidjan', 'CIV'], 'City · Côte d’Ivoire', [['where', 'On a lagoon on Côte d’Ivoire’s coast.'], ['history', 'It became a big port when a canal was cut to the sea in 1951.']], { rank: 1 });
  c('city-casablanca', 'Casablanca', ['Casablanca', 'MAR'], 'City · Morocco', [['where', 'On Morocco’s Atlantic coast.'], ['name', 'Spanish for “white house.”'], ['history', 'Its old name was Anfa. An earthquake destroyed it in 1755, and it was rebuilt.']], { rank: 1 });
  c('city-alexandria', 'Alexandria', ['Alexandria', 'EGY'], 'City · Egypt', [['where', 'On Egypt’s Mediterranean coast, at the west edge of the delta.'], ['history', 'Founded by Alexander the Great. Its lighthouse was one of the Seven Wonders of the Ancient World.']], { rank: 2 });
  c('city-accra', 'Accra', ['Accra', 'GHA'], 'Capital of Ghana', [['where', 'On Ghana’s coast.'], ['name', 'From the Akan word for “ants.”'], ['history', 'It grew from settlements around three forts: one British, one Dutch and one Danish.']], { rank: 2 });
  c('city-algiers', 'Algiers', ['Algiers', 'DZA'], 'Capital of Algeria', [['where', 'On Algeria’s Mediterranean coast.'], ['name', 'Nicknamed “the white” for its whitewashed buildings.'], ['history', 'Capital of the Ottoman Regency of Algiers from 1516 until the French invaded in 1830.']], { rank: 2 });
  c('city-cape-town', 'Cape Town', ['Cape Town', 'ZAF'], 'City · South Africa', [['where', 'Near the southwest tip of Africa.'], ['nature', 'Flat-topped Table Mountain rises right behind it.'], ['history', 'The Dutch settled here in 1652. Khoikhoi people already lived here.']], { rank: 2 });
  c('city-dakar', 'Dakar', ['Dakar', 'SEN'], 'Capital of Senegal', [['where', 'At the westernmost tip of mainland Africa.'], ['history', 'The Lebu people settled here by the 15th century. It became the capital of French West Africa in 1902.']], { rank: 2 });
  c('city-kampala', 'Kampala', ['Kampala', 'UGA'], 'Capital of Uganda', [['where', 'Near the north shore of Lake Victoria.'], ['name', '“Hill of the impala.” The king of Buganda hunted here.']], { rank: 2 });
  c('city-tunis', 'Tunis', ['Tunis', 'TUN'], 'Capital of Tunisia', [['where', 'On Tunisia’s north coast, near the ruins of Carthage.'], ['history', 'Travelers may have named it for being “the last stop before Carthage.”']], { rank: 2 });
  c('city-marrakesh', 'Marrakesh', ['Marrakesh', 'MAR'], 'City · Morocco', [['where', 'Inland in Morocco, below the Atlas Mountains.'], ['fact', 'Famous for its huge market square, Jemaa el-Fnaa, full of storytellers and snake charmers.'], ['history', 'Founded about 1070 as the capital of the Almoravids. Its red walls give it the nickname “Red City.”']], { alt: ['Marrakech'], rank: 2 });

  // ---------- topics ----------
  window.TOPICS.push(
    { id: 'af-countries', region: 'af', name: 'Countries', children: [
      { id: 'af-north', name: 'North Africa', items: ['c-MAR', 'c-DZA', 'c-TUN', 'c-LBY', 'c-EGY', 'c-SDN', 'c-SDS', 'c-SAH', 'c-MRT'] },
      { id: 'af-west', name: 'West Africa', items: ['c-SEN', 'c-GMB', 'c-GNB', 'c-GIN', 'c-SLE', 'c-LBR', 'c-CIV', 'c-GHA', 'c-TGO', 'c-BEN', 'c-BFA', 'c-MLI', 'c-NER', 'c-NGA', 'c-CPV'] },
      { id: 'af-central', name: 'Central Africa', items: ['c-TCD', 'c-CMR', 'c-CAF', 'c-GNQ', 'c-GAB', 'c-COG', 'c-COD', 'c-STP'] },
      { id: 'af-east', name: 'East Africa & the islands', items: ['c-ETH', 'c-ERI', 'c-DJI', 'c-SOM', 'c-KEN', 'c-UGA', 'c-RWA', 'c-BDI', 'c-TZA', 'c-MWI', 'c-MOZ', 'c-MDG', 'c-COM', 'c-SYC', 'c-MUS'] },
      { id: 'af-south', name: 'Southern Africa', items: ['c-AGO', 'c-ZMB', 'c-ZWE', 'c-BWA', 'c-NAM', 'c-ZAF', 'c-LSO', 'c-SWZ'] },
    ] },
    { id: 'af-water', region: 'af', name: 'Seas, lakes & rivers', children: [
      { id: 'af-seas', name: 'Oceans & seas', items: ['w-atlantic-af', 'w-indian-af', 'w-mediterranean-af', 'w-red-sea', 'w-gulf-of-guinea', 'w-mozambique-channel', 'w-gulf-of-aden', 'w-gulf-of-sidra', 'w-bab-el-mandeb', 'w-bight-of-benin', 'w-bight-of-biafra'] },
      { id: 'af-lakes', name: 'Lakes', items: ['l-lake-victoria', 'l-lake-tanganyika', 'l-lake-malawi', 'l-lake-chad', 'l-lake-turkana', 'l-lake-albert', 'l-lake-tana', 'l-lake-volta', 'l-lake-kariba', 'l-lake-nasser', 'l-lake-mweru', 'l-lake-kivu'] },
      { id: 'af-big-rivers', name: 'Great rivers', items: ['r-nile-river', 'r-blue-nile', 'r-congo-river', 'r-niger-river', 'r-zambezi-river', 'r-orange-river', 'r-limpopo-river', 'r-senegal-river', 'r-suez-canal'] },
      { id: 'af-more-rivers', name: 'More rivers', items: ['r-volta-river', 'r-ubangi-river', 'r-kasai-river', 'r-benue-river', 'r-okavango-river', 'r-chari-river', 'r-jubba-river', 'r-vaal-river', 'r-atbara-river'] },
    ] },
    { id: 'af-land', region: 'af', name: 'Mountains & land', children: [
      { id: 'af-regions', name: 'Deserts, mountains & plains', items: ['g-sahara', 'g-sahel', 'g-kalahari-desert', 'g-namib-desert', 'g-atlas-mountains', 'g-ethiopian-highlands', 'g-great-rift-valley', 'g-congo-basin', 'g-drakensberg', 'g-tibesti-mountains', 'g-ahaggar-mountains', 'g-libyan-desert', 'g-nubian-desert', 'g-tenere', 'g-sudd'] },
      { id: 'af-wonders', name: 'Capes, islands & wonders', items: ['g-horn-of-africa', 'g-nile-delta', 'g-niger-delta', 'g-canary-islands', 'g-zanzibar', 'g-cape-of-good-hope', 'g-victoria-falls', 'g-okavango-delta', 'g-serengeti', 'g-pyramids-of-giza'] },
      { id: 'af-peaks', name: 'Mountains & volcanoes', items: ['m-kilimanjaro', 'm-mount-kenya', 'm-mount-stanley', 'm-ras-dashen', 'm-toubkal', 'm-mount-cameroon', 'm-emi-koussi', 'm-thabana-ntlenyana', 'm-mount-teide'] },
    ] },
    { id: 'af-cities', region: 'af', name: 'Cities', items: ['city-cairo', 'city-lagos', 'city-kinshasa', 'city-johannesburg', 'city-luanda', 'city-nairobi', 'city-addis-ababa', 'city-khartoum', 'city-dar-es-salaam', 'city-abidjan', 'city-casablanca', 'city-alexandria', 'city-accra', 'city-algiers', 'city-cape-town', 'city-dakar', 'city-kampala', 'city-tunis', 'city-marrakesh'] },
  );
  window.PATH.push('af-north', 'af-seas', 'af-south', 'af-big-rivers', 'af-east', 'af-regions', 'af-west', 'af-lakes', 'af-cities', 'af-central',
    'af-peaks', 'af-wonders', 'af-more-rivers');
})();

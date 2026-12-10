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
  ]);
  C('DZA', 'Algeria', 'Algiers', [
    ['where', 'The biggest one, filling the top middle. Most of it is the Sahara.'],
    ['size', 'The largest country in Africa.'],
    ['lang', 'Arabic and Berber. French is widely spoken.'],
  ]);
  C('TUN', 'Tunisia', 'Tunis', [
    ['where', 'The small one at the top, poking up toward Sicily.'],
    ['history', 'Carthage, Rome’s great rival, stood near Tunis. Its general Hannibal took war elephants across the Alps.'],
    ['lang', 'Arabic.'],
  ]);
  C('LBY', 'Libya', 'Tripoli', [
    ['where', 'The big square one on the Mediterranean, between Egypt and Algeria.'],
    ['nature', 'About nine tenths of it is desert.'],
    ['lang', 'Arabic.'],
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
  ]);
  C('SDS', 'South Sudan', 'Juba', [
    ['where', 'Landlocked, just below Sudan.'],
    ['history', 'The world’s newest country, independent from Sudan in 2011.'],
    ['nature', 'The Sudd, one of the world’s biggest swamps, spreads along its Nile.'],
  ]);
  C('SAH', 'Western Sahara', 'Laayoune', [
    ['where', 'The strip of Atlantic coast below Morocco.'],
    ['belongs', 'A disputed territory. Morocco controls most of it; the Polisario Front wants independence. The United States recognized Morocco’s claim in 2020.'],
  ], { sub: 'Territory, mostly controlled by Morocco', capAlt: ['El Aaiún'] });
  C('MRT', 'Mauritania', 'Nouakchott', [
    ['where', 'The big one on the Atlantic, below Western Sahara.'],
    ['nature', 'The Eye of the Sahara, a ring of rock about 40 km (25 miles) across, is so big astronauts use it as a landmark.'],
    ['lang', 'Arabic.'],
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
  ]);
  C('GIN', 'Guinea', 'Conakry', [
    ['where', 'The curved one below Guinea-Bissau.'],
    ['nature', 'The Niger, Senegal and Gambia rivers all start in its highlands.'],
    ['lang', 'French.'],
  ]);
  C('SLE', 'Sierra Leone', 'Freetown', [
    ['where', 'The round one on the coast, below Guinea.'],
    ['name', 'From the Portuguese for “lion mountains.”'],
    ['history', 'Freetown was founded in 1792 as a home for people freed from slavery.'],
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
  ], { alt: ['Ivory Coast', "Cote d'Ivoire", "Côte d'Ivoire"] });
  C('GHA', 'Ghana', 'Accra', [
    ['where', 'On the Gulf of Guinea coast, between Côte d’Ivoire and Togo.'],
    ['history', 'European traders built about forty forts on this coast, then called the Gold Coast. Elmina Castle (1482) and Cape Coast Castle held captives for the Atlantic slave trade; they are now World Heritage Sites.'],
    ['name', 'After an old West African empire, further north.'],
    ['history', 'In 1957 it became the first colony south of the Sahara to win independence.'],
    ['lang', 'English.'],
  ]);
  C('TGO', 'Togo', 'Lomé', [
    ['where', 'A thin strip between Ghana and Benin.'],
    ['lang', 'French.'],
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
  ]);
  C('MLI', 'Mali', 'Bamako', [
    ['where', 'The big bow-tie-shaped one reaching up into the Sahara.'],
    ['history', 'Mansa Musa, its emperor in the 1300s, was so rich his trip to Mecca made gold lose value in Cairo. Timbuktu was a famous city of books and scholars.'],
    ['lang', 'Bambara is the most spoken language.'],
  ]);
  C('NER', 'Niger', 'Niamey', [
    ['where', 'The big landlocked one east of Mali, mostly desert.'],
    ['name', 'From the Niger River, which crosses its southwest corner.'],
  ]);
  C('NGA', 'Nigeria', 'Abuja', [
    ['where', 'The big one at the inner corner of the Gulf of Guinea.'],
    ['history', 'Badagry, near Lagos, was a port of the Atlantic slave trade. A memorial there is called the Point of No Return.'],
    ['people', 'About 230 million people, the most in Africa.'],
    ['fact', 'Its film industry, Nollywood, makes more movies a year than Hollywood.'],
    ['lang', 'English, plus Hausa, Yoruba, Igbo and hundreds more.'],
  ]);
  C('CPV', 'Cabo Verde', 'Praia', [
    ['where', 'Islands far out in the Atlantic, west of Senegal.'],
    ['history', 'Its old capital, Ribeira Grande, was an important port for the slave trade from West Africa to the Americas.'],
    ['name', 'Portuguese for “green cape,” after the cape at Dakar.'],
    ['lang', 'Portuguese.'],
  ], { alt: ['Cape Verde'] });

  // ---------- Central Africa ----------
  C('TCD', 'Chad', 'N’Djamena', [
    ['where', 'The big landlocked one in the top middle, with Lake Chad on its western edge.'],
    ['nature', 'Lake Chad has shrunk by about nine tenths since the 1960s.'],
    ['lang', 'French and Arabic.'],
  ], { capAlt: ["N'Djamena", 'Ndjamena'] });
  C('CMR', 'Cameroon', 'Yaoundé', [
    ['where', 'In the bend of the Gulf of Guinea: a triangle with a long point reaching up to Lake Chad.'],
    ['fact', 'Called “Africa in miniature” for its deserts, rainforests, mountains and beaches.'],
    ['lang', 'French and English.'],
  ], { capAlt: ['Yaounde'] });
  C('CAF', 'Central African Republic', 'Bangui', [
    ['where', 'Landlocked, right in the middle of Africa.'],
    ['lang', 'French and Sango.'],
  ], { alt: ['CAR'] });
  C('GNQ', 'Equatorial Guinea', 'Malabo', [
    ['where', 'A small square on the coast below Cameroon, plus Bioko island, where the capital is.'],
    ['lang', 'Spanish, the only African country where it is official.'],
  ]);
  C('GAB', 'Gabon', 'Libreville', [
    ['where', 'On the equator, on the coast below Equatorial Guinea.'],
    ['nature', 'Almost nine tenths rainforest, home to forest elephants and gorillas.'],
    ['lang', 'French.'],
  ]);
  C('COG', 'Republic of the Congo', 'Brazzaville', [
    ['where', 'The smaller Congo, west of the big one, across the Congo River.'],
    ['fact', 'Brazzaville and Kinshasa face each other across the river, the closest pair of capitals in the world after Rome and Vatican City.'],
    ['lang', 'French.'],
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
  ]);
  C('DJI', 'Djibouti', 'Djibouti', [
    ['where', 'Small, at the mouth of the Red Sea.'],
    ['nature', 'Lake Assal, 155 m (509 feet) below sea level, is the lowest point in Africa.'],
  ]);
  C('SOM', 'Somalia', 'Mogadishu', [
    ['where', 'The 7-shaped one wrapping around the tip of the Horn of Africa.'],
    ['nature', 'The longest coastline on mainland Africa.'],
    ['lang', 'Somali and Arabic.'],
  ]);
  C('KEN', 'Kenya', 'Nairobi', [
    ['where', 'On the Indian Ocean, with the equator running through its middle.'],
    ['nature', 'Every year huge herds of wildebeest cross into its Maasai Mara from Tanzania.'],
    ['lang', 'Swahili and English.'],
  ]);
  C('UGA', 'Uganda', 'Kampala', [
    ['where', 'Landlocked, on the north shore of Lake Victoria.'],
    ['nature', 'About half the world’s mountain gorillas live in its Bwindi forest.'],
  ]);
  C('RWA', 'Rwanda', 'Kigali', [
    ['where', 'Tiny and hilly, just south of Uganda.'],
    ['name', 'Called the land of a thousand hills.'],
  ]);
  C('BDI', 'Burundi', 'Gitega', [
    ['where', 'Tiny, just south of Rwanda, on Lake Tanganyika.'],
    ['fact', 'Its capital moved from Bujumbura to Gitega in 2019.'],
  ]);
  C('TZA', 'Tanzania', 'Dodoma', [
    ['where', 'Below Kenya, on the Indian Ocean.'],
    ['history', 'In the 1800s Stone Town, on Zanzibar, was a center of the Indian Ocean slave trade. A cathedral now stands where its biggest slave market was.'],
    ['nature', 'Kilimanjaro, Africa’s highest mountain, and the Serengeti are both here.'],
    ['fact', 'The name joins Tanganyika and Zanzibar, which united in 1964. Dar es Salaam is its biggest city.'],
  ]);
  C('MWI', 'Malawi', 'Lilongwe', [
    ['where', 'The long thin one along Lake Malawi.'],
    ['nature', 'Lake Malawi holds more kinds of fish than any other lake.'],
  ]);
  C('MOZ', 'Mozambique', 'Maputo', [
    ['where', 'The long one down the southeast coast, across from Madagascar.'],
    ['history', 'The Island of Mozambique was a Portuguese trading post for slaves, spices and gold.'],
    ['lang', 'Portuguese.'],
  ]);
  C('MDG', 'Madagascar', 'Antananarivo', [
    ['where', 'The huge island off the southeast coast.'],
    ['nature', 'Most of its animals and plants live nowhere else. Lemurs are found in the wild only here and on the Comoros.'],
    ['lang', 'Malagasy and French. Malagasy is related to languages of Indonesia, across the ocean.'],
  ]);
  C('COM', 'Comoros', 'Moroni', [
    ['where', 'Small islands between the top of Madagascar and Mozambique.'],
    ['lang', 'Comorian, Arabic and French.'],
  ]);
  C('SYC', 'Seychelles', 'Victoria', [
    ['where', 'Islands scattered far out in the Indian Ocean, northeast of Madagascar.'],
    ['people', 'Africa’s smallest country by people, about 100,000.'],
    ['nature', 'Home of the coco de mer, a palm with the biggest seed in the world.'],
  ]);
  C('MUS', 'Mauritius', 'Port Louis', [
    ['where', 'A small island east of Madagascar.'],
    ['history', 'The dodo lived only here. The last widely accepted sighting was in 1662.'],
  ]);

  // ---------- southern Africa ----------
  C('AGO', 'Angola', 'Luanda', [
    ['where', 'The big one on the Atlantic, below the two Congos.'],
    ['history', 'Luanda, the capital, was for centuries the center of the slave trade to Brazil.'],
    ['fact', 'A small piece, Cabinda, sits apart, north of the Congo River.'],
    ['lang', 'Portuguese.'],
  ]);
  C('ZMB', 'Zambia', 'Lusaka', [
    ['where', 'Landlocked, in the middle of the south, shaped a bit like a butterfly.'],
    ['nature', 'Victoria Falls is on its border with Zimbabwe.'],
  ]);
  C('ZWE', 'Zimbabwe', 'Harare', [
    ['where', 'Landlocked, between the Zambezi and Limpopo rivers.'],
    ['name', '“Houses of stone,” after Great Zimbabwe, a ruined stone city built about 800 years ago.'],
  ]);
  C('BWA', 'Botswana', 'Gaborone', [
    ['where', 'Landlocked, above South Africa. Most of it is the Kalahari.'],
    ['nature', 'More elephants than any other country.'],
  ]);
  C('NAM', 'Namibia', 'Windhoek', [
    ['where', 'On the Atlantic above South Africa, with a thin strip poking east.'],
    ['nature', 'The Namib, along its coast, is often called the oldest desert in the world.'],
  ]);
  C('ZAF', 'South Africa', 'Pretoria', [
    ['where', 'The bottom of Africa.'],
    ['gov', 'It has three capitals: Pretoria for the government, Cape Town for parliament and Bloemfontein for the courts.'],
    ['history', 'Nelson Mandela became its first Black president in 1994, when apartheid ended.'],
    ['lang', 'Twelve official languages, including Zulu, Xhosa, Afrikaans and English.'],
  ], { capAlt: ['Cape Town', 'Bloemfontein'] });
  C('LSO', 'Lesotho', 'Maseru', [
    ['where', 'The round country completely surrounded by South Africa.'],
    ['fact', 'The only country entirely higher than 1,000 m (3,281 feet).'],
  ]);
  C('SWZ', 'Eswatini', 'Mbabane', [
    ['where', 'The small one tucked between South Africa and Mozambique.'],
    ['name', 'Called Swaziland until 2018.'],
    ['gov', 'One of the few countries where the king still holds full power.'],
  ], { alt: ['Swaziland'] });

  // ---------- water ----------
  p('w-atlantic-af', 'Atlantic Ocean', 'Ocean', [['where', 'All along Africa’s western side.'], ['fact', 'Africa’s bulge and South America’s fit together like puzzle pieces: they were joined until about 130 million years ago.']], { alt: ['Atlantic'] });
  p('w-indian-af', 'Indian Ocean', 'Ocean', [['where', 'Along Africa’s eastern side.'], ['fact', 'For centuries, sailing ships rode its monsoon winds between East Africa, Arabia and India.']], { alt: ['Indian'] });
  p('w-mediterranean-af', 'Mediterranean Sea', 'Sea', [['where', 'Along Africa’s top edge, between it and Europe.']], { alt: ['Mediterranean'] });
  p('w-red-sea', 'Red Sea', 'Sea', [['where', 'The long thin sea between northeast Africa and Arabia.'], ['nature', 'It is slowly widening as Africa and Arabia pull apart.']]);
  p('w-gulf-of-guinea', 'Gulf of Guinea', 'Gulf', [['where', 'The big inner curve of Africa’s west coast.'], ['fact', 'The equator and the line of 0° longitude cross in it.']]);
  p('w-mozambique-channel', 'Mozambique Channel', 'Channel', [['where', 'Between Mozambique and Madagascar.']]);
  p('w-gulf-of-aden', 'Gulf of Aden', 'Gulf', [['where', 'Between Somalia and Yemen, leading into the Red Sea.']]);
  p('w-gulf-of-sidra', 'Gulf of Sidra', 'Gulf', [['where', 'The big bite out of Libya’s coast.']]);
  p('w-bab-el-mandeb', 'Bab-el-Mandeb', 'Strait', [['where', 'The narrow strait at the bottom of the Red Sea, between Djibouti and Yemen.'], ['name', 'Arabic for “gate of grief,” for its dangerous waters.']], { alt: ['Bab el Mandeb'] });
  p('w-bight-of-benin', 'Bight of Benin', 'Bay', [['where', 'The western part of the Gulf of Guinea, off Togo, Benin and Nigeria.']]);
  p('w-bight-of-biafra', 'Bight of Biafra', 'Bay', [['where', 'The innermost corner of the Gulf of Guinea, by Cameroon.'], ['name', 'Also called the Bight of Bonny.']]);
  p('l-lake-victoria', 'Lake Victoria', 'Lake', [['where', 'The big round lake where Uganda, Kenya and Tanzania meet.'], ['size', 'The largest lake in Africa and the biggest tropical lake in the world. The White Nile flows out of it.']]);
  p('l-lake-tanganyika', 'Lake Tanganyika', 'Lake', [['where', 'The long thin lake down the western Rift Valley.'], ['size', 'The longest freshwater lake in the world, and the second deepest.']]);
  p('l-lake-malawi', 'Lake Malawi', 'Lake', [['where', 'The long lake at the south end of the Rift Valley, along Malawi.'], ['nature', 'Home to hundreds of kinds of colorful cichlid fish.']], { alt: ['Lake Nyasa'] });
  p('l-lake-chad', 'Lake Chad', 'Lake', [['where', 'Where Chad, Niger, Nigeria and Cameroon meet.'], ['nature', 'Shallow and shrinking: it is a fraction of its size in the 1960s.']]);
  p('l-lake-turkana', 'Lake Turkana', 'Lake', [['where', 'The long lake in northern Kenya.'], ['size', 'The largest desert lake in the world.']]);
  p('l-lake-albert', 'Lake Albert', 'Lake', [['where', 'On the border of Uganda and the Congo.']]);
  p('l-lake-tana', 'Lake Tana', 'Lake', [['where', 'In the highlands of Ethiopia.'], ['fact', 'The Blue Nile starts here.']]);
  p('l-lake-volta', 'Lake Volta', 'Lake', [['where', 'The tree-shaped lake inside Ghana.'], ['size', 'One of the largest lakes made by a dam, by area.']]);
  p('l-lake-kariba', 'Lake Kariba', 'Lake', [['where', 'The long lake on the Zambezi between Zambia and Zimbabwe.'], ['size', 'The largest lake made by a dam, by volume.']]);
  p('l-lake-nasser', 'Lake Nasser', 'Lake', [['where', 'The long lake on the Nile in southern Egypt.'], ['history', 'Made by the Aswan High Dam in the 1960s. Ancient temples were moved to higher ground to save them.']]);
  p('l-lake-mweru', 'Lake Mweru', 'Lake', [['where', 'On the border of Zambia and the Congo.']]);
  p('l-lake-kivu', 'Lake Kivu', 'Lake', [['where', 'Between Rwanda and the Congo.']]);
  p('r-nile-river', 'Nile River', 'River', [['where', 'From Lake Victoria north through Sudan and Egypt to the Mediterranean.'], ['size', 'Usually called the longest river in the world, about 6,650 km (4,130 miles).']], { alt: ['Nile', 'White Nile'] });
  p('r-blue-nile', 'Blue Nile', 'River', [['where', 'From Lake Tana in Ethiopia to meet the White Nile at Khartoum.'], ['fact', 'It brings most of the Nile’s water.']]);
  p('r-congo-river', 'Congo River', 'River', [['where', 'The great arc through the Congo rainforest, crossing the equator twice, to the Atlantic.'], ['size', 'Africa’s second-longest river, and the deepest river in the world.']], { alt: ['Congo'] });
  p('r-niger-river', 'Niger River', 'River', [['where', 'The boomerang-shaped river from Guinea up past Timbuktu and down through Nigeria to the sea.']], { alt: ['Niger'] });
  p('r-zambezi-river', 'Zambezi River', 'River', [['where', 'Across southern Africa from Zambia to the Indian Ocean in Mozambique.'], ['fact', 'It pours over Victoria Falls.']], { alt: ['Zambezi'] });
  p('r-orange-river', 'Orange River', 'River', [['where', 'Across South Africa to the Atlantic, on the border with Namibia.']], { alt: ['Orange'] });
  p('r-limpopo-river', 'Limpopo River', 'River', [['where', 'Along South Africa’s northern border to the Indian Ocean.'], ['fact', 'Kipling called it “great grey-green, greasy” in Just So Stories.']], { alt: ['Limpopo'] });
  p('r-senegal-river', 'Senegal River', 'River', [['where', 'Along the border of Senegal and Mauritania to the Atlantic.']], { alt: ['Senegal'] });
  p('r-volta-river', 'Volta River', 'River', [['where', 'Through Ghana to the Gulf of Guinea.']], { alt: ['Volta'] });
  p('r-ubangi-river', 'Ubangi River', 'River', [['where', 'Along the southern border of the Central African Republic into the Congo.']], { alt: ['Ubangi'] });
  p('r-kasai-river', 'Kasai River', 'River', [['where', 'From Angola into the southern Congo.']], { alt: ['Kasai'] });
  p('r-benue-river', 'Benue River', 'River', [['where', 'From Cameroon into Nigeria, where it joins the Niger.']], { alt: ['Benue'] });
  p('r-okavango-river', 'Okavango River', 'River', [['where', 'From Angola into Botswana, where it spreads out and disappears.'], ['nature', 'It never reaches the sea: it soaks into the Kalahari.']], { alt: ['Okavango'] });
  p('r-suez-canal', 'Suez Canal', 'Canal', [['where', 'In Egypt, between the Mediterranean and the Red Sea.'], ['history', 'Opened in 1869, it lets ships skip the long trip around Africa.']]);
  p('r-chari-river', 'Chari River', 'River', [['where', 'Through Chad into Lake Chad.'], ['fact', 'It brings most of Lake Chad’s water.']], { alt: ['Chari'] });
  p('r-jubba-river', 'Jubba River', 'River', [['where', 'From Ethiopia through southern Somalia to the Indian Ocean.']], { alt: ['Jubba', 'Juba River'] });
  p('r-vaal-river', 'Vaal River', 'River', [['where', 'In South Africa, flowing into the Orange River.']], { alt: ['Vaal'] });
  p('r-atbara-river', 'Atbara River', 'River', [['where', 'From Ethiopia into the Nile in Sudan.'], ['fact', 'The last river to join the Nile before the sea.']], { alt: ['Atbara'] });

  // ---------- land ----------
  p('g-sahara', 'Sahara', 'Desert', [['where', 'Almost the whole top third of Africa.'], ['size', 'The largest hot desert in the world, about 9.2 million km² (3.6 million square miles).'], ['name', 'Arabic for “desert.”']], { alt: ['Sahara Desert'] });
  p('g-sahel', 'Sahel', 'Region', [['where', 'The band of dry grassland along the southern edge of the Sahara.'], ['name', 'Arabic for “shore,” the shore of the desert.']]);
  p('g-kalahari-desert', 'Kalahari Desert', 'Desert', [['where', 'In the middle of southern Africa, mostly Botswana.'], ['nature', 'More a dry savanna than sand dunes; lions, meerkats and gemsbok live there.']], { alt: ['Kalahari'] });
  p('g-namib-desert', 'Namib Desert', 'Desert', [['where', 'Along the Atlantic coast of Namibia.'], ['nature', 'Its red dunes are some of the tallest in the world; fog from the sea gives beetles their water.']], { alt: ['Namib'] });
  p('g-atlas-mountains', 'Atlas Mountains', 'Mountain range', [['where', 'Across Morocco, Algeria and Tunisia in the northwest.'], ['name', 'After Atlas, the giant of Greek myth who held up the sky.']]);
  p('g-ethiopian-highlands', 'Ethiopian Highlands', 'Highlands', [['where', 'The high land covering most of Ethiopia.'], ['nature', 'Called the roof of Africa. Their summer rains flood the Nile.']]);
  p('g-great-rift-valley', 'Great Rift Valley', 'Valley', [['where', 'The long cracks running down East Africa, from Ethiopia to Mozambique, lined with lakes.'], ['nature', 'Africa is slowly splitting apart along it.']], { alt: ['Rift Valley'] });
  p('g-congo-basin', 'Congo Basin', 'Rainforest', [['where', 'The middle of Africa, around the Congo River.'], ['size', 'The second-largest rainforest in the world, after the Amazon.']]);
  p('g-drakensberg', 'Drakensberg', 'Mountain range', [['where', 'The wall of mountains in eastern South Africa and around Lesotho.'], ['name', 'Afrikaans for “dragon mountains.”']]);
  p('g-tibesti-mountains', 'Tibesti Mountains', 'Mountain range', [['where', 'Volcanic mountains in the Sahara, in northern Chad.']]);
  p('g-ahaggar-mountains', 'Ahaggar Mountains', 'Mountain range', [['where', 'Volcanic mountains in the Sahara, in southern Algeria.'], ['people', 'Homeland of the Tuareg, desert people known for indigo-blue veils.']], { alt: ['Hoggar Mountains'] });
  p('g-horn-of-africa', 'Horn of Africa', 'Peninsula', [['where', 'The pointed tip of East Africa, sticking out like a rhino’s horn.']], { alt: ['Somali Peninsula'] });
  p('g-nile-delta', 'Nile Delta', 'Delta', [['where', 'The green fan where the Nile meets the Mediterranean.'], ['fact', 'It gave the word “delta” its meaning: the Greeks thought it looked like their letter Δ.']]);
  p('g-niger-delta', 'Niger Delta', 'Delta', [['where', 'Where the Niger meets the sea, in southern Nigeria.']]);
  p('g-sudd', 'Sudd', 'Swamp', [['where', 'In South Sudan, along the Nile.'], ['name', 'Arabic for “barrier”: its floating plants blocked boats.']]);
  p('g-libyan-desert', 'Libyan Desert', 'Desert', [['where', 'The eastern Sahara, across Libya, Egypt and Sudan.']]);
  p('g-nubian-desert', 'Nubian Desert', 'Desert', [['where', 'In northeastern Sudan, east of the Nile.']]);
  p('g-canary-islands', 'Canary Islands', 'Islands', [['where', 'Islands off Morocco’s Atlantic coast. They belong to Spain.'], ['name', 'From the Latin for “dog islands”; canaries are named after the islands, not the other way around.']], { alt: ['Canaries'], mapLabel: true });
  p('g-tenere', 'Ténéré', 'Desert', [['where', 'In the Sahara, in northeast Niger.'], ['name', 'Tuareg for “desert.” A lone tree there, the Tree of Ténéré, was the most isolated tree on Earth until a truck hit it in 1973.']], { alt: ['Tenere'] });
  p('g-victoria-falls', 'Victoria Falls', 'Waterfall', [['where', 'On the Zambezi, between Zambia and Zimbabwe.'], ['name', 'Locally Mosi-oa-Tunya, “the smoke that thunders.”']]);
  p('g-zanzibar', 'Zanzibar', 'Island', [['where', 'The island off Tanzania’s coast.'], ['fact', 'Famous for spices, especially cloves.']]);
  p('g-cape-of-good-hope', 'Cape of Good Hope', 'Cape', [['where', 'Near Cape Town, at the southwest tip of Africa.'], ['history', 'Bartolomeu Dias sailed around it in 1488.']]);
  p('g-okavango-delta', 'Okavango Delta', 'Delta', [['where', 'In northern Botswana, where the Okavango River spreads into the Kalahari.'], ['nature', 'A green oasis full of elephants, hippos and lions.']]);
  p('g-serengeti', 'Serengeti', 'Plain', [['where', 'In northern Tanzania, east of Lake Victoria.'], ['nature', 'Over a million wildebeest migrate across it each year.']]);
  p('g-pyramids-of-giza', 'Pyramids of Giza', 'Monument', [['where', 'Just outside Cairo, at the start of the Nile Delta.'], ['history', 'The only one of the Seven Wonders of the Ancient World still standing.']], { alt: ['Pyramids'] });
  p('m-kilimanjaro', 'Kilimanjaro', 'Mountain', [['where', 'In northern Tanzania, near Kenya.'], ['size', 'The highest mountain in Africa, 5,895 m (19,341 feet), and the highest mountain in the world that stands alone.']], { alt: ['Mount Kilimanjaro'] });
  p('m-mount-kenya', 'Mount Kenya', 'Mountain', [['where', 'In the middle of Kenya, right by the equator.'], ['size', 'Africa’s second-highest mountain. Kenya is named after it.']]);
  p('m-mount-stanley', 'Mount Stanley', 'Mountain', [['where', 'In the Rwenzori Mountains, between Uganda and the Congo.'], ['fact', 'Africa’s third-highest peak, with glaciers almost on the equator.']]);
  p('m-ras-dashen', 'Ras Dashen', 'Mountain', [['where', 'In the mountains of northern Ethiopia.'], ['size', 'The highest mountain in Ethiopia.']], { alt: ['Ras Dejen'] });
  p('m-toubkal', 'Toubkal', 'Mountain', [['where', 'In Morocco’s High Atlas, near Marrakesh.'], ['size', 'The highest mountain in North Africa.']], { alt: ['Jebel Toubkal'] });
  p('m-mount-cameroon', 'Mount Cameroon', 'Volcano', [['where', 'On Cameroon’s coast, by the Gulf of Guinea.'], ['nature', 'An active volcano and one of the rainiest places on Earth.']]);
  p('m-emi-koussi', 'Emi Koussi', 'Volcano', [['where', 'In the Tibesti Mountains of northern Chad.'], ['size', 'The highest point in the Sahara.']]);
  p('m-thabana-ntlenyana', 'Thabana Ntlenyana', 'Mountain', [['where', 'In eastern Lesotho.'], ['size', 'The highest mountain in southern Africa.'], ['name', '“Beautiful little mountain.”']]);
  p('m-mount-teide', 'Mount Teide', 'Volcano', [['where', 'On Tenerife, in the Canary Islands.'], ['size', 'The highest mountain in Spain.']], { alt: ['Teide'] });

  // ---------- cities ----------
  c('city-cairo', 'Cairo', ['Cairo', 'EGY'], 'Capital of Egypt', [['where', 'On the Nile, just where it fans out into the delta.'], ['people', 'One of the biggest cities in Africa, over 20 million people.']], { rank: 1 });
  c('city-lagos', 'Lagos', ['Lagos', 'NGA'], 'City · Nigeria', [['where', 'On Nigeria’s coast, near Benin.'], ['people', 'Africa’s biggest city by some counts, and Nigeria’s capital until 1991.']], { rank: 1 });
  c('city-kinshasa', 'Kinshasa', ['Kinshasa', 'COD'], 'Capital of the Democratic Republic of the Congo', [['where', 'On the Congo River, across from Brazzaville.'], ['fact', 'The biggest French-speaking city in the world.']], { rank: 1 });
  c('city-johannesburg', 'Johannesburg', ['Johannesburg', 'ZAF'], 'City · South Africa', [['where', 'In the northeast of South Africa, inland.'], ['history', 'Founded in 1886 after gold was found there.']], { rank: 1 });
  c('city-luanda', 'Luanda', ['Luanda', 'AGO'], 'Capital of Angola', [['where', 'On Angola’s Atlantic coast.']], { rank: 1 });
  c('city-nairobi', 'Nairobi', ['Nairobi', 'KEN'], 'Capital of Kenya', [['where', 'In southern Kenya, inland.'], ['nature', 'It has a national park with lions and giraffes inside the city limits.']], { rank: 1 });
  c('city-addis-ababa', 'Addis Ababa', ['Addis Ababa', 'ETH'], 'Capital of Ethiopia', [['where', 'In the middle of Ethiopia, high in the mountains.'], ['name', '“New flower.” The African Union meets here.']], { rank: 1 });
  c('city-khartoum', 'Khartoum', ['Khartoum', 'SDN'], 'Capital of Sudan', [['where', 'Where the Blue Nile meets the White Nile.']], { rank: 1 });
  c('city-dar-es-salaam', 'Dar es Salaam', ['Dar es Salaam', 'TZA'], 'City · Tanzania', [['where', 'On Tanzania’s coast, across from Zanzibar.'], ['name', 'Arabic for “house of peace.”']], { rank: 1 });
  c('city-abidjan', 'Abidjan', ['Abidjan', 'CIV'], 'City · Côte d’Ivoire', [['where', 'On a lagoon on Côte d’Ivoire’s coast.']], { rank: 1 });
  c('city-casablanca', 'Casablanca', ['Casablanca', 'MAR'], 'City · Morocco', [['where', 'On Morocco’s Atlantic coast.'], ['name', 'Spanish for “white house.”']], { rank: 1 });
  c('city-alexandria', 'Alexandria', ['Alexandria', 'EGY'], 'City · Egypt', [['where', 'On Egypt’s Mediterranean coast, at the west edge of the delta.'], ['history', 'Founded by Alexander the Great. Its lighthouse was one of the Seven Wonders of the Ancient World.']], { rank: 2 });
  c('city-accra', 'Accra', ['Accra', 'GHA'], 'Capital of Ghana', [['where', 'On Ghana’s coast.']], { rank: 2 });
  c('city-algiers', 'Algiers', ['Algiers', 'DZA'], 'Capital of Algeria', [['where', 'On Algeria’s Mediterranean coast.']], { rank: 2 });
  c('city-cape-town', 'Cape Town', ['Cape Town', 'ZAF'], 'City · South Africa', [['where', 'Near the southwest tip of Africa.'], ['nature', 'Flat-topped Table Mountain rises right behind it.']], { rank: 2 });
  c('city-dakar', 'Dakar', ['Dakar', 'SEN'], 'Capital of Senegal', [['where', 'At the westernmost tip of mainland Africa.']], { rank: 2 });
  c('city-kampala', 'Kampala', ['Kampala', 'UGA'], 'Capital of Uganda', [['where', 'Near the north shore of Lake Victoria.']], { rank: 2 });
  c('city-tunis', 'Tunis', ['Tunis', 'TUN'], 'Capital of Tunisia', [['where', 'On Tunisia’s north coast, near the ruins of Carthage.']], { rank: 2 });
  c('city-marrakesh', 'Marrakesh', ['Marrakesh', 'MAR'], 'City · Morocco', [['where', 'Inland in Morocco, below the Atlas Mountains.'], ['fact', 'Famous for its huge market square, Jemaa el-Fnaa, full of storytellers and snake charmers.']], { alt: ['Marrakech'], rank: 2 });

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

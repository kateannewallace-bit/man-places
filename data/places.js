// Countries and territories of North America.
// Each fact is [tag, text]. The first five are the core card (name, own-language name, language, government, trade);
// the rest rotate in one at a time. Names follow US State Department usage.
window.PLACES = {};
function place(id, o) { window.PLACES[id] = o; }

// ---------- the three big countries ----------
place('c-CAN', { name: 'Canada', kind: 'country', sub: 'Country', cap: 'Ottawa',
  facts: [
    ['name', 'From kanata, a St. Lawrence Iroquoian word for “village.” Jacques Cartier heard it in 1535 and used it for the whole region.'],
    ['lang', 'English and French, both official. English is a Germanic language (related to Dutch and German); French is a Romance language (related to Spanish and Italian). Both are Indo-European. Cree and Inuktitut are the most spoken Indigenous languages.'],
    ['gov', 'A federal parliamentary democracy and constitutional monarchy. King Charles III is head of state; the prime minister leads the government.'],
    ['trade', 'Exports crude oil, cars and parts, gold, lumber, potash and wheat; about three quarters go to the United States. Imports cars, machinery and electronics.'],
    ['next', 'Its only land neighbor is the United States. Their border is the longest between any two countries, about 8,900 km (5,500 miles).'],
    ['size', 'The second-largest country in the world by area, with the longest coastline of any country.'],
    ['nature', 'Canada has more lakes than the rest of the world put together.'],
    ['water', 'The St. Lawrence River and four of the five Great Lakes form part of its border with the United States.'],
    ['history', 'Became a country in 1867, when three British colonies joined together. Newfoundland was the last province to join, in 1949.'],
  ],
  animals: ['Beaver (the national animal)', 'Moose', 'Polar bear', 'Caribou', 'Canada lynx', 'Narwhal, the whale with a tusk', 'Wolverine', 'Canada goose'] });

place('c-USA', { name: 'United States', short: 'United States', alt: ['United States of America', 'USA', 'US', 'U.S.', 'U.S.A.', 'America', 'The United States'], kind: 'country', sub: 'Country', cap: 'Washington, D.C.', capAlt: ['Washington', 'Washington DC', 'DC'],
  facts: [
    ['name', '“America” comes from the Italian explorer Amerigo Vespucci, whose first name a German mapmaker put on a world map in 1507. “United States of America” first appeared in 1776.'],
    ['lang', 'English, made the official language in 2025 (for most of its history there was none). English is a Germanic language, related to Frisian, Dutch and German. Spanish is spoken by about 1 in 8 people.'],
    ['gov', 'A federal presidential republic with a written constitution (1787, the oldest still in use). Fifty states and the District of Columbia.'],
    ['trade', 'Exports refined fuels, crude oil, natural gas, airplanes, medicines, cars, soybeans and computer chips. Imports cars, phones and computers, medicines and machinery. Mexico, Canada and China are its biggest trading partners.'],
    ['next', 'Canada to the north and Mexico to the south. Across the Bering Strait, Alaska’s Little Diomede Island is under 4 km (2.4 miles) from Russia’s Big Diomede.'],
    ['water', 'The Rio Grande forms the border between Texas and Mexico. The Great Lakes, the St. Lawrence and the Niagara River form part of the border with Canada.'],
    ['people', 'About 341 million people, the third most of any country, after India and China.'],
    ['nature', 'Yellowstone, set aside in 1872, is widely seen as the first national park in the world.'],
    ['geo', 'The San Andreas Fault runs about 1,200 km (750 miles) through California, where the Pacific Plate grinds past the North American Plate.'],
  ],
  animals: ['Bald eagle (the national bird)', 'American bison (the national mammal)', 'Grizzly bear', 'American alligator', 'Roadrunner', 'Florida manatee', 'Rattlesnake', 'Monarch butterfly'] });

place('c-MEX', { name: 'Mexico', kind: 'country', sub: 'Country', cap: 'Mexico City',
  facts: [
    ['name', 'From the Mexica, the people we call the Aztecs, whose capital was Tenochtitlan. The meaning of “Mexica” is uncertain; one old idea is “navel of the moon.”'],
    ['native', 'México in Spanish; Mēxihko in Nahuatl, the Aztecs’ language.'],
    ['lang', 'Spanish, a Romance language related to Portuguese, Italian and French. Mexico has more Spanish speakers than any other country. It also recognizes 68 Indigenous languages; Nahuatl, the most spoken, is Uto-Aztecan, related to Hopi and Comanche.'],
    ['gov', 'A federal presidential republic: 31 states plus Mexico City. Claudia Sheinbaum, elected in 2024, is its first woman president.'],
    ['trade', 'Exports cars and car parts, computers, crude oil, TVs, avocados, tomatoes and beer, and mines more silver than any other country. Imports fuel, car parts, electronics and corn. The United States is by far its biggest partner.'],
    ['next', 'The United States to the north; Guatemala and Belize to the southeast.'],
    ['water', 'The Rio Grande (Río Bravo in Mexico) forms its border with Texas. The Usumacinta River forms part of its border with Guatemala.'],
    ['history', 'Corn, beans, squash, chili peppers, tomatoes and chocolate were all first farmed here.'],
    ['geo', 'The asteroid that ended the age of the dinosaurs, 66 million years ago, struck at Chicxulub, on the Yucatán Peninsula. Its crater is about 180 km (110 miles) wide.'],
  ],
  animals: ['Axolotl, a salamander that never grows up', 'Jaguar', 'Golden eagle (on the flag)', 'Vaquita, the world’s rarest porpoise', 'Monarch butterflies, which spend the winter in Michoacán', 'Spider monkey', 'Gila monster', 'Xoloitzcuintli, the hairless dog'] });

// ---------- Central America ----------
place('c-GTM', { name: 'Guatemala', kind: 'country', sub: 'Country', cap: 'Guatemala City', capAlt: ['Guatemala'],
  facts: [
    ['name', 'From the Nahuatl Cuauhtēmallān, “place of many trees.”'],
    ['lang', 'Spanish, a Romance language. More than 20 Mayan languages are also spoken; K’iche’ is the largest. Mayan languages are their own family, related to Yucatec Maya in Mexico.'],
    ['gov', 'A presidential republic.'],
    ['trade', 'Exports coffee, bananas, sugar, clothing and cardamom (it grows more cardamom than any other country). Imports fuel, machinery and medicines.'],
    ['next', 'Mexico, Belize, Honduras and El Salvador.'],
    ['nature', 'Tajumulco, at 4,220 m (13,845 ft), is the highest point in Central America. The country has 37 volcanoes.'],
    ['history', 'Tikal, in the northern jungle, was one of the greatest Maya cities. Its temples rise above the treetops.'],
  ],
  animals: ['Resplendent quetzal (national bird; the money is called the quetzal too)', 'Jaguar', 'Howler monkey', 'Ocellated turkey', 'Keel-billed toucan'] });

place('c-BLZ', { name: 'Belize', kind: 'country', sub: 'Country', cap: 'Belmopan',
  facts: [
    ['name', 'Uncertain. It may come from a Maya word for “muddy water,” or from Peter Wallace, a Scottish buccaneer. Until 1973 it was called British Honduras.'],
    ['lang', 'English, the only Central American country where it is official. Most people also speak Belizean Kriol (based on English), and many speak Spanish, Mayan languages or Garifuna.'],
    ['gov', 'A parliamentary democracy and constitutional monarchy. King Charles III is head of state.'],
    ['trade', 'Exports sugar, bananas, citrus, lobster and shrimp. Tourism is a big part of the economy.'],
    ['next', 'Mexico and Guatemala. Guatemala has long claimed much of Belize; the case is before the International Court of Justice.'],
    ['nature', 'The Belize Barrier Reef is the second-largest barrier reef in the world. The Great Blue Hole, a round sinkhole in the reef, is about 125 m (410 ft) deep.'],
    ['history', 'Belmopan was built as a new capital after Hurricane Hattie wrecked Belize City in 1961.'],
  ],
  animals: ['Baird’s tapir (the national animal)', 'Jaguar (Belize has the world’s first jaguar preserve)', 'Keel-billed toucan (national bird)', 'Manatee', 'Whale shark'] });

place('c-HND', { name: 'Honduras', kind: 'country', sub: 'Country', cap: 'Tegucigalpa',
  facts: [
    ['name', 'Spanish for “depths.” Columbus is said to have thanked God for getting out of the deep waters off its coast in 1502.'],
    ['lang', 'Spanish, a Romance language. Garifuna (an Arawakan language) and Miskito are spoken on the Caribbean coast.'],
    ['gov', 'A presidential republic.'],
    ['trade', 'Exports coffee, bananas, shrimp, palm oil and clothing. The term “banana republic” was coined about Honduras in 1904.'],
    ['next', 'Guatemala, El Salvador and Nicaragua. It has coasts on both the Caribbean and the Pacific (the Gulf of Fonseca).'],
    ['water', 'The Coco River forms much of its border with Nicaragua.'],
    ['history', 'Copán, in the west, was a Maya city famous for its carved stone stelae and its hieroglyphic stairway.'],
  ],
  animals: ['Scarlet macaw (national bird)', 'White-tailed deer', 'Jaguar', 'Whale shark (around the island of Utila)', 'Manatee'] });

place('c-SLV', { name: 'El Salvador', kind: 'country', sub: 'Country', cap: 'San Salvador',
  facts: [
    ['name', 'Spanish for “The Savior,” meaning Jesus. Before the Spanish came, the land was called Cuzcatlan, “place of precious things.”'],
    ['lang', 'Spanish, a Romance language. Nawat (Pipil), an endangered Uto-Aztecan language related to Nahuatl, is being revived.'],
    ['gov', 'A presidential republic.'],
    ['trade', 'Exports clothing, coffee, sugar and electronic parts. It uses the US dollar, and in 2021 it became the first country to make bitcoin legal money.'],
    ['next', 'Guatemala and Honduras. It is the only Central American country with no Caribbean coast.'],
    ['size', 'The smallest country in mainland Central America, and the most crowded.'],
    ['nature', 'Called the land of volcanoes. Izalco erupted so often it was nicknamed the Lighthouse of the Pacific.'],
  ],
  animals: ['Turquoise-browed motmot, or torogoz (national bird)', 'Sea turtles', 'Ocelot', 'Armadillo'] });

place('c-NIC', { name: 'Nicaragua', kind: 'country', sub: 'Country', cap: 'Managua',
  facts: [
    ['name', 'Traditionally from Nicarao, a chief who ruled near Lake Nicaragua when the Spanish arrived, plus the Spanish agua, “water.”'],
    ['lang', 'Spanish, a Romance language. English-based Creole and Miskito are spoken on the Caribbean coast.'],
    ['gov', 'Officially a presidential republic; in practice power is held by President Daniel Ortega and his wife, Co-President Rosario Murillo.'],
    ['trade', 'Exports gold (its biggest), beef, coffee, sugar, shrimp and car wiring.'],
    ['next', 'Honduras and Costa Rica.'],
    ['water', 'The San Juan River forms much of its border with Costa Rica, and the Coco River much of its border with Honduras.'],
    ['size', 'The largest country in Central America.'],
    ['nature', 'Lake Nicaragua, the largest lake in Central America, has bull sharks that swim up from the Caribbean.'],
  ],
  animals: ['Turquoise-browed motmot (national bird)', 'Bull sharks in the lake', 'Three-toed sloth', 'Howler monkey', 'Jaguar'] });

place('c-CRI', { name: 'Costa Rica', kind: 'country', sub: 'Country', cap: 'San José', capAlt: ['San Jose'],
  facts: [
    ['name', 'Spanish for “rich coast.” Early Spanish visitors hoped to find gold there.'],
    ['lang', 'Spanish, a Romance language. Mekatelyu, an English-based creole, is spoken on the Caribbean coast; Bribri is the largest Indigenous language.'],
    ['gov', 'A presidential republic. It abolished its army in 1948.'],
    ['trade', 'Its biggest export is medical devices. It also exports pineapples (more than any other country), bananas and coffee, and tourism is huge.'],
    ['next', 'Nicaragua and Panama.'],
    ['nature', 'It holds about 5% of the world’s species of plants and animals on 0.03% of its land, and over a quarter of the country is protected.'],
    ['geo', 'Arenal, a near-perfect cone, was one of the world’s most active volcanoes from 1968 to 2010.'],
  ],
  animals: ['Sloths, two-toed and three-toed', 'Red-eyed tree frog', 'Scarlet macaw', 'Resplendent quetzal', 'White-faced capuchin monkey', 'Leatherback sea turtle', 'Poison dart frogs'] });

place('c-PAN', { name: 'Panama', kind: 'country', sub: 'Country', cap: 'Panama City', capAlt: ['Panama'],
  facts: [
    ['name', 'Uncertain. It may come from a local word for “plenty of fish,” or from a tree or a butterfly.'],
    ['lang', 'Spanish, a Romance language. Ngäbere and Guna are Chibchan languages also spoken there.'],
    ['gov', 'A presidential republic. It uses the US dollar alongside its own balboa.'],
    ['trade', 'The canal is the heart of the economy. Exports bananas, shrimp and goods from the Colón Free Trade Zone; banking and shipping are big too.'],
    ['next', 'Costa Rica and Colombia. No road crosses the Darién Gap, the jungle on the Colombian border.'],
    ['history', 'Split from Colombia in 1903. The United States built the Panama Canal, opened in 1914, and handed it to Panama in 1999.'],
    ['geo', 'The isthmus rose from the sea about 3 million years ago and joined the Americas. Armadillos walked north; bears and big cats walked south.'],
  ],
  animals: ['Harpy eagle (national bird)', 'Panamanian golden frog', 'Sloths', 'Toucans', 'Geoffroy’s tamarin, a tiny monkey'] });

// ---------- the Caribbean ----------
place('c-CUB', { name: 'Cuba', kind: 'country', sub: 'Country', cap: 'Havana',
  facts: [
    ['name', 'From Taíno, the language of the island’s first people. Its meaning is uncertain: perhaps “great place” or “where fertile land is plentiful.”'],
    ['lang', 'Spanish, a Romance language.'],
    ['gov', 'A one-party communist state.'],
    ['trade', 'Exports nickel, cigars, sugar, rum and shellfish, and sends doctors to work abroad. Imports food and fuel.'],
    ['next', 'About 150 km (90 miles) south of Key West, Florida. The US Navy base at Guantánamo Bay is on its southeast coast.'],
    ['size', 'The largest island in the Caribbean.'],
    ['history', 'Columbus landed in 1492. Cuba was a Spanish colony until 1898; Fidel Castro’s revolution took power in 1959.'],
  ],
  animals: ['Bee hummingbird, the smallest bird in the world', 'Cuban crocodile', 'Cuban trogon (national bird)', 'Cuban solenodon, a venomous shrew-like mammal', 'Hutia, a big tree rodent'] });

place('c-JAM', { name: 'Jamaica', kind: 'country', sub: 'Country', cap: 'Kingston',
  facts: [
    ['name', 'From the Taíno Xaymaca, “land of wood and water” or “land of springs.”'],
    ['lang', 'English. Most people speak Jamaican Patois, a creole based on English with West African influence.'],
    ['gov', 'A parliamentary democracy and constitutional monarchy. King Charles III is head of state.'],
    ['trade', 'Exports alumina and bauxite (for aluminum), rum and Blue Mountain coffee. Tourism is the biggest earner.'],
    ['next', 'South of Cuba and west of Haiti, across the Caribbean Sea.'],
    ['people', 'The birthplace of reggae and Bob Marley, and of sprinter Usain Bolt.'],
  ],
  animals: ['Doctor bird, a hummingbird with streamer tail feathers (national bird)', 'Jamaican iguana, rediscovered in 1990', 'American crocodile', 'Homerus swallowtail, the biggest butterfly in the Americas'] });

place('c-HTI', { name: 'Haiti', kind: 'country', sub: 'Country', cap: 'Port-au-Prince',
  facts: [
    ['name', 'From the Taíno Ayiti, “mountainous land,” their name for the whole island.'],
    ['native', 'Haïti in French; Ayiti in Haitian Creole.'],
    ['lang', 'Haitian Creole and French. Haitian Creole is based on French with West African roots; French is a Romance language.'],
    ['gov', 'Officially a semi-presidential republic; since 2021 it has been governed by temporary councils amid a deep crisis.'],
    ['trade', 'Exports clothing, mangoes, cocoa and vetiver oil, a perfume ingredient Haiti produces more of than any other country.'],
    ['next', 'Shares the island of Hispaniola with the Dominican Republic.'],
    ['history', 'In 1804, after the only successful large-scale uprising of enslaved people in history, Haiti won independence from France. It was the first Black republic and the second independent country in the Americas.'],
  ],
  animals: ['Hispaniolan solenodon', 'Rhinoceros iguana', 'Hispaniolan trogon (national bird)', 'American flamingo'] });

place('c-DOM', { name: 'Dominican Republic', short: 'Dominican Rep.', kind: 'country', sub: 'Country', cap: 'Santo Domingo',
  facts: [
    ['name', 'From its capital, Santo Domingo, named for Saint Dominic.'],
    ['lang', 'Spanish, a Romance language.'],
    ['gov', 'A presidential republic.'],
    ['trade', 'Exports gold, medical instruments, cigars (more premium cigars than any other country), bananas and cocoa. Tourism is huge.'],
    ['next', 'Shares the island of Hispaniola with Haiti.'],
    ['history', 'Santo Domingo, founded in 1496, is the oldest European city in the Americas still lived in.'],
    ['nature', 'Pico Duarte (3,098 m) is the highest point in the Caribbean, and salty Lake Enriquillo, home to crocodiles, is the lowest.'],
  ],
  animals: ['Palmchat (national bird)', 'American crocodile', 'Rhinoceros iguana', 'Humpback whales, which come to Samaná Bay every winter'] });

place('c-BHS', { name: 'The Bahamas', short: 'Bahamas', alt: ['Bahamas'], kind: 'country', sub: 'Country', cap: 'Nassau',
  facts: [
    ['name', 'Probably from the Spanish baja mar, “shallow sea.”'],
    ['lang', 'English. Many people speak Bahamian Creole, based on English.'],
    ['gov', 'A parliamentary democracy and constitutional monarchy. King Charles III is head of state.'],
    ['trade', 'Tourism and banking are most of the economy. Exports lobster, fish, salt and fuel.'],
    ['next', 'Southeast of Florida and north of Cuba, in the Atlantic Ocean.'],
    ['history', 'Columbus’s first landfall in the Americas, in October 1492, was on a Bahamian island the Lucayans called Guanahani.'],
    ['size', 'About 700 islands, only about 30 of them lived on.'],
  ],
  animals: ['American flamingo (national bird)', 'Swimming pigs of Big Major Cay', 'Bahamian rock iguanas', 'Bahamian hutia', 'Bonefish'] });

place('c-TTO', { name: 'Trinidad and Tobago', short: 'Trinidad & Tobago', alt: ['Trinidad & Tobago'], kind: 'country', sub: 'Country', cap: 'Port of Spain',
  facts: [
    ['name', 'Columbus named Trinidad for the Holy Trinity in 1498, after seeing three hills. Tobago is probably named after tobacco.'],
    ['lang', 'English. Most people speak Trinidadian or Tobagonian Creole, based on English.'],
    ['gov', 'A parliamentary republic.'],
    ['trade', 'Exports natural gas, ammonia, methanol and oil, which make it one of the richest Caribbean countries.'],
    ['next', 'The southernmost Caribbean country. Trinidad is only about 11 km (7 miles) from Venezuela.'],
    ['nature', 'Pitch Lake is the largest natural lake of asphalt in the world.'],
    ['people', 'The steelpan, calypso and limbo were born here.'],
  ],
  animals: ['Scarlet ibis (national bird of Trinidad)', 'Cocrico (national bird of Tobago)', 'Leatherback sea turtles', 'Oilbird, which finds its way in caves by clicking', 'Ocelot'] });

place('c-BRB', { name: 'Barbados', kind: 'country', sub: 'Country', cap: 'Bridgetown',
  facts: [
    ['name', 'Portuguese for “the bearded ones,” probably for its fig trees, whose hanging roots look like beards.'],
    ['lang', 'English. Most people speak Bajan, an English-based creole.'],
    ['gov', 'A parliamentary republic since 2021, when it replaced the British monarch with its own president.'],
    ['trade', 'Tourism and banking; exports rum, sugar and chemicals. Mount Gay, from 1703, is the oldest rum brand still made.'],
    ['next', 'The easternmost Caribbean island, out in the Atlantic beyond the Lesser Antilles chain.'],
    ['people', 'The singer Rihanna was born here.'],
  ],
  animals: ['Green monkey, brought from Africa centuries ago', 'Hawksbill turtle', 'Flying fish (a national symbol)', 'Barbados threadsnake, the smallest snake in the world'] });

place('c-LCA', { name: 'Saint Lucia', short: 'St. Lucia', alt: ['St. Lucia', 'St Lucia'], kind: 'country', sub: 'Country', cap: 'Castries',
  facts: [
    ['name', 'Named for Saint Lucy of Syracuse. It is the only country named after a woman.'],
    ['lang', 'English. Many people speak Saint Lucian Creole, or Kwéyòl, based on French.'],
    ['gov', 'A parliamentary democracy and constitutional monarchy. King Charles III is head of state.'],
    ['trade', 'Tourism, bananas and rum.'],
    ['next', 'Between Martinique to the north and Saint Vincent to the south.'],
    ['nature', 'The Pitons, two steep volcanic spires rising from the sea, are a World Heritage Site.'],
    ['people', 'Two Nobel Prize winners were born here, the most per person of any country.'],
  ],
  animals: ['Saint Lucia parrot (national bird)', 'Saint Lucia whiptail lizard', 'Hawksbill turtle'] });

place('c-VCT', { name: 'Saint Vincent and the Grenadines', short: 'St. Vincent', alt: ['St. Vincent and the Grenadines', 'Saint Vincent', 'St Vincent'], kind: 'country', sub: 'Country', cap: 'Kingstown',
  facts: [
    ['name', 'Saint Vincent is named for Saint Vincent of Saragossa. The Grenadines are the chain of small islands running south toward Grenada.'],
    ['lang', 'English. Many people speak Vincentian Creole, based on English.'],
    ['gov', 'A parliamentary democracy and constitutional monarchy. King Charles III is head of state.'],
    ['trade', 'Bananas, arrowroot and tourism, especially sailing in the Grenadines.'],
    ['next', 'Between Saint Lucia to the north and Grenada to the south.'],
    ['geo', 'Its volcano, La Soufrière, erupted in 2021 and covered the island in ash.'],
  ],
  animals: ['Saint Vincent parrot (national bird)', 'Sea turtles', 'Frigatebirds'] });

place('c-GRD', { name: 'Grenada', kind: 'country', sub: 'Country', cap: 'St. George’s', capAlt: ["St. George's", 'Saint George’s', "Saint George's", 'St Georges'],
  facts: [
    ['name', 'Named after Granada, in Spain.'],
    ['lang', 'English. Many people speak Grenadian Creole, based on English.'],
    ['gov', 'A parliamentary democracy and constitutional monarchy. King Charles III is head of state.'],
    ['trade', 'Called the Spice Isle: exports nutmeg, mace and cocoa. A nutmeg is on its flag.'],
    ['next', 'The southernmost of the Windward Islands, north of Trinidad.'],
    ['history', 'The United States invaded Grenada in 1983.'],
  ],
  animals: ['Grenada dove (national bird, very rare)', 'Mona monkey', 'Sea turtles'] });

place('c-DMA', { name: 'Dominica', kind: 'country', sub: 'Country', cap: 'Roseau',
  facts: [
    ['name', 'Latin for “Sunday.” Columbus sighted it on a Sunday in 1493. (Not to be confused with the Dominican Republic.)'],
    ['lang', 'English. Many people speak Kwéyòl, a French-based creole.'],
    ['gov', 'A parliamentary republic.'],
    ['trade', 'Bananas and other crops, bay oil and ecotourism.'],
    ['next', 'Between the French islands of Guadeloupe and Martinique.'],
    ['nature', 'Called the Nature Isle. Its Boiling Lake is one of the largest hot springs in the world.'],
    ['people', 'Home to the Kalinago, the Caribbean’s last people descended from the island Caribs, who have their own territory.'],
  ],
  animals: ['Sisserou parrot (national bird; its flag is one of only two with purple)', 'Mountain chicken, a giant frog', 'Sperm whales, which live offshore all year'] });

place('c-ATG', { name: 'Antigua and Barbuda', short: 'Antigua & Barbuda', alt: ['Antigua & Barbuda', 'Antigua'], kind: 'country', sub: 'Country', cap: 'Saint John’s', capAlt: ["Saint John's", 'St. John’s', "St. John's", 'St Johns'],
  facts: [
    ['name', 'Antigua is named after a church in Seville, Santa María la Antigua. Barbuda, like Barbados, probably means “bearded.”'],
    ['lang', 'English. Many people speak Antiguan Creole, based on English.'],
    ['gov', 'A parliamentary democracy and constitutional monarchy. King Charles III is head of state.'],
    ['trade', 'Tourism is most of the economy. Antigua is said to have 365 beaches, one for every day of the year.'],
    ['next', 'In the Leeward Islands, east of Saint Kitts and Nevis.'],
    ['nature', 'Barbuda’s Codrington Lagoon has one of the largest frigatebird colonies in the world.'],
  ],
  animals: ['Magnificent frigatebird (national bird)', 'European fallow deer (the national animal)', 'Antiguan racer, one of the rarest snakes on Earth', 'Hawksbill turtle'] });

place('c-KNA', { name: 'Saint Kitts and Nevis', short: 'St. Kitts & Nevis', alt: ['St. Kitts and Nevis', 'Saint Kitts', 'St Kitts and Nevis'], kind: 'country', sub: 'Country', cap: 'Basseterre',
  facts: [
    ['name', '“Kitts” is short for Saint Christopher. Nevis comes from the Spanish for “Our Lady of the Snows,” for the clouds around its peak.'],
    ['lang', 'English. Many people speak Kittitian Creole, based on English.'],
    ['gov', 'A federal parliamentary democracy and constitutional monarchy. King Charles III is head of state.'],
    ['trade', 'Tourism, electronics assembly and selling citizenship to investors. Sugar was the main crop until 2005.'],
    ['size', 'The smallest country in the Americas, in both area and people.'],
    ['history', 'Alexander Hamilton was born on Nevis in 1755 (or 1757).'],
  ],
  animals: ['Green vervet monkeys, brought from Africa', 'Brown pelican (national bird)', 'Sea turtles'] });

// ---------- territories: places that belong to another country ----------
place('c-GRL', { name: 'Greenland', kind: 'country', sub: 'Autonomous territory of Denmark', cap: 'Nuuk',
  facts: [
    ['belongs', 'Part of the Kingdom of Denmark, but governs itself through its own parliament.'],
    ['name', 'Erik the Red gave it a pleasant name around 985 to attract Norse settlers.'],
    ['native', 'Kalaallit Nunaat, “land of the Greenlanders.”'],
    ['lang', 'Greenlandic (Kalaallisut), an Eskimo-Aleut language related to Inuktitut in Canada. Danish is also widely used.'],
    ['trade', 'Fish and shrimp are about 90% of its exports. Imports fuel and food.'],
    ['size', 'The largest island in the world. About 57,000 people live there.'],
    ['nature', 'Ice covers about four fifths of it, up to 3 km (2 miles) thick. If it all melted, seas would rise about 7 m (23 ft).'],
  ],
  animals: ['Polar bear', 'Musk ox', 'Walrus', 'Narwhal', 'Arctic fox', 'Greenland shark, which can live for hundreds of years'] });

place('c-PRI', { name: 'Puerto Rico', kind: 'country', sub: 'U.S. territory', cap: 'San Juan',
  facts: [
    ['belongs', 'A territory of the United States. Puerto Ricans are US citizens but cannot vote for president, and have a non-voting member of Congress.'],
    ['name', 'Spanish for “rich port.” It was first the name of the capital, and the island was San Juan; over time the names swapped.'],
    ['lang', 'Spanish and English, both official. Spanish is what most people speak at home.'],
    ['trade', 'Makes medicines and medical devices, and tourism is important.'],
    ['nature', 'El Yunque is the only tropical rainforest among US national forests, and Mosquito Bay on Vieques glows blue at night with tiny living lights.'],
    ['history', 'Spanish from 1493 until the United States took it in 1898.'],
  ],
  animals: ['Coquí, a tiny frog that sings its own name', 'Puerto Rican parrot', 'Puerto Rican boa', 'Mongoose (brought in long ago)'] });

place('c-VIR', { name: 'U.S. Virgin Islands', short: 'U.S. Virgin Is.', alt: ['US Virgin Islands', 'United States Virgin Islands', 'USVI'], kind: 'country', sub: 'U.S. territory', cap: 'Charlotte Amalie',
  facts: [
    ['belongs', 'A territory of the United States, which bought the islands from Denmark in 1917 for $25 million in gold.'],
    ['name', 'Columbus named the Virgin Islands for Saint Ursula and her legendary 11,000 maiden companions.'],
    ['lang', 'English. Many people speak Virgin Islands Creole.'],
    ['trade', 'Tourism and rum.'],
    ['size', 'Three main islands: St. Croix, St. Thomas and St. John. Cars drive on the left.'],
  ],
  animals: ['Bananaquit (territorial bird)', 'Hawksbill turtle', 'Mongoose'] });

place('c-VGB', { name: 'British Virgin Islands', short: 'British Virgin Is.', alt: ['BVI'], kind: 'country', sub: 'British Overseas Territory', cap: 'Road Town',
  facts: [
    ['belongs', 'A British Overseas Territory. It uses the US dollar.'],
    ['name', 'Named, like the U.S. Virgin Islands next door, for Saint Ursula’s legendary companions.'],
    ['lang', 'English.'],
    ['trade', 'Offshore companies and tourism, especially sailing.'],
    ['nature', 'The Baths, on Virgin Gorda, are giant granite boulders tumbled on the beach. Anegada is a flat coral island.'],
  ],
  animals: ['Anegada rock iguana', 'Flamingos on Anegada', 'Sea turtles'] });

place('c-AIA', { name: 'Anguilla', kind: 'country', sub: 'British Overseas Territory', cap: 'The Valley', capAlt: ['Valley'],
  facts: [
    ['belongs', 'A British Overseas Territory.'],
    ['name', 'Italian or Spanish for “eel,” for its long, thin shape.'],
    ['lang', 'English.'],
    ['trade', 'Tourism, and money from websites ending in .ai, its internet domain, which became valuable once “AI” was in demand.'],
    ['history', 'In 1967 Anguilla rebelled against being ruled from Saint Kitts. British troops landed in 1969 without a shot fired.'],
  ],
  animals: ['Zenaida dove (national bird)', 'Lesser Antillean iguana', 'Sea turtles'] });

place('c-MSR', { name: 'Montserrat', kind: 'country', sub: 'British Overseas Territory', cap: 'Plymouth', capAlt: ['Brades'],
  facts: [
    ['belongs', 'A British Overseas Territory.'],
    ['name', 'Columbus named it after the Montserrat monastery near Barcelona.'],
    ['lang', 'English.'],
    ['history', 'The Soufrière Hills volcano erupted from 1995 and buried the capital, Plymouth. It is still the legal capital, but the government works from Brades.'],
    ['people', 'Called the Emerald Isle of the Caribbean for its Irish settlers; St. Patrick’s Day is a public holiday.'],
  ],
  animals: ['Montserrat oriole (national bird)', 'Mountain chicken frog'] });

place('c-CYM', { name: 'Cayman Islands', short: 'Cayman Is.', alt: ['Caymans', 'Cayman'], kind: 'country', sub: 'British Overseas Territory', cap: 'George Town',
  facts: [
    ['belongs', 'A British Overseas Territory.'],
    ['name', 'From caimán, a Carib word for crocodile; they once lived here.'],
    ['lang', 'English.'],
    ['trade', 'Banking and finance (there is no income tax) and tourism.'],
    ['geo', 'The Cayman Trough, just south, is the deepest point in the Caribbean, about 7,700 m (25,000 ft).'],
  ],
  animals: ['Blue iguana, found only on Grand Cayman', 'Green sea turtle', 'Southern stingrays at Stingray City', 'Cayman parrot'] });

place('c-TCA', { name: 'Turks and Caicos Islands', short: 'Turks & Caicos', alt: ['Turks and Caicos', 'Turks & Caicos'], kind: 'country', sub: 'British Overseas Territory', cap: 'Cockburn Town',
  facts: [
    ['belongs', 'A British Overseas Territory. It uses the US dollar.'],
    ['name', 'The Turks are named for the Turk’s cap cactus, whose top looks like a fez. Caicos may come from a Lucayan word for a string of islands.'],
    ['lang', 'English.'],
    ['trade', 'Tourism, finance, conch and lobster.'],
    ['next', 'Southeast of the Bahamas, on the same shallow banks.'],
  ],
  animals: ['Turks and Caicos rock iguana', 'Queen conch', 'Humpback whales', 'Flamingos'] });

place('c-BMU', { name: 'Bermuda', kind: 'country', sub: 'British Overseas Territory', cap: 'Hamilton',
  facts: [
    ['belongs', 'A British Overseas Territory, the oldest one.'],
    ['name', 'Named for the Spanish sailor Juan de Bermúdez, who found it in the early 1500s.'],
    ['lang', 'English.'],
    ['trade', 'Insurance companies and tourism.'],
    ['next', 'Not in the Caribbean at all: it is alone in the Atlantic, about 1,000 km (640 miles) east of North Carolina.'],
    ['history', 'The wreck of the ship Sea Venture here in 1609 is thought to have inspired Shakespeare’s The Tempest.'],
    ['nature', 'Its beaches are pink, from the crushed shells of tiny red sea creatures.'],
  ],
  animals: ['Bermuda petrel, or cahow, rediscovered in 1951 after 300 years thought extinct', 'Bermuda skink', 'Whistling tree frogs', 'Parrotfish'] });

place('c-ABW', { name: 'Aruba', kind: 'country', sub: 'Country within the Kingdom of the Netherlands', cap: 'Oranjestad',
  facts: [
    ['belongs', 'A self-governing country within the Kingdom of the Netherlands.'],
    ['name', 'Uncertain; possibly from an Indigenous Caquetío word.'],
    ['lang', 'Papiamento and Dutch. Papiamento is a creole based on Portuguese and Spanish, with Dutch and African words. Dutch is a Germanic language.'],
    ['trade', 'Tourism; oil refining used to be the main business.'],
    ['next', 'About 29 km (18 miles) off the coast of Venezuela.'],
    ['nature', 'Dry and windy. Its divi-divi trees all lean the same way, bent by the trade winds.'],
  ],
  animals: ['Aruban burrowing owl (national bird)', 'Aruba rattlesnake', 'Aruban whiptail lizard'] });

place('c-CUW', { name: 'Curaçao', alt: ['Curacao'], kind: 'country', sub: 'Country within the Kingdom of the Netherlands', cap: 'Willemstad',
  facts: [
    ['belongs', 'A self-governing country within the Kingdom of the Netherlands.'],
    ['name', 'Uncertain. One story links it to the Portuguese word for “heart,” as a trading center.'],
    ['lang', 'Papiamentu, Dutch and English. Papiamentu is a creole based on Portuguese and Spanish.'],
    ['trade', 'Oil refining, banking and tourism. Blue curaçao liqueur is flavored with the peel of its laraha orange.'],
    ['history', 'Its Mikvé Israel-Emanuel synagogue, from 1732, is the oldest in use in the Americas. Willemstad’s colorful waterfront is a World Heritage Site.'],
  ],
  animals: ['Flamingos', 'Curaçao white-tailed deer', 'Green iguana', 'Sea turtles'] });

place('c-SXM', { name: 'Sint Maarten', kind: 'country', sub: 'Country within the Kingdom of the Netherlands', cap: 'Philipsburg',
  facts: [
    ['belongs', 'The Dutch southern half of the island of Saint Martin. The northern half is French.'],
    ['name', 'Probably for Saint Martin of Tours.'],
    ['lang', 'Dutch and English; English is what most people speak.'],
    ['trade', 'Tourism. Planes landing at Princess Juliana Airport pass just over the heads of people on Maho Beach.'],
    ['history', 'France and the Netherlands have shared the island since 1648.'],
  ] });

place('c-MAF', { name: 'Saint Martin', short: 'St. Martin', alt: ['St. Martin', 'St Martin', 'Saint-Martin'], kind: 'country', sub: 'French overseas collectivity', cap: 'Marigot',
  facts: [
    ['belongs', 'The French northern half of the island; the southern half, Sint Maarten, is Dutch.'],
    ['fact', 'Part of the French DOM-TOM, on the TOM side. TOM meant territoire d’outre-mer; since 2003 the official name is collectivité d’outre-mer (COM): French, with French citizens, but with its own local rules on things like taxes. The DOM, by contrast, are overseas departments run just like mainland France. Saint Martin was part of the department of Guadeloupe until 2007, when it chose to become a collectivity.'],
    ['name', 'Probably for Saint Martin of Tours.'],
    ['lang', 'French. English is widely spoken.'],
    ['trade', 'Tourism. It uses the euro.'],
    ['history', 'France and the Netherlands have shared the island since 1648.'],
  ] });

place('c-BLM', { name: 'Saint Barthélemy', short: 'St. Barts', alt: ['Saint Barthelemy', 'St. Barts', 'St Barts', 'Saint Barts', 'St. Barth'], kind: 'country', sub: 'French overseas collectivity', cap: 'Gustavia',
  facts: [
    ['belongs', 'A French overseas collectivity. It uses the euro.'],
    ['fact', 'Part of the French DOM-TOM, on the TOM side. TOM meant territoire d’outre-mer; since 2003 the official name is collectivité d’outre-mer (COM): French, with French citizens, but with its own local rules on things like taxes. The DOM, by contrast, are overseas departments run just like mainland France. Saint Barthélemy was part of the department of Guadeloupe until 2007, when it chose to become a collectivity.'],
    ['name', 'Named for Bartholomew Columbus, brother of Christopher.'],
    ['lang', 'French.'],
    ['trade', 'Luxury tourism.'],
    ['history', 'It belonged to Sweden from 1784 to 1878, which is why its capital is named Gustavia, after King Gustav III.'],
  ] });

place('c-GLP', { name: 'Guadeloupe', kind: 'country', sub: 'Overseas department of France', cap: 'Basse-Terre', capAlt: ['Basse Terre'],
  facts: [
    ['belongs', 'A full part of France, and so of the European Union; it uses the euro.'],
    ['fact', 'Part of the French DOM-TOM. DOM stands for département d’outre-mer, an overseas department: legally as much France as Paris, with the same laws, schools and elections. There are five: Guadeloupe, Martinique, French Guiana, Réunion and Mayotte. TOM, territoire d’outre-mer, is the old name for the overseas places with their own local rules; since 2003 they are officially collectivités d’outre-mer, but people still say DOM-TOM.'],
    ['name', 'Columbus named it after a monastery in Spain, Santa María de Guadalupe.'],
    ['lang', 'French, a Romance language. Most people also speak Guadeloupean Creole, based on French.'],
    ['trade', 'Bananas, sugar, rum and tourism.'],
    ['nature', 'Shaped like a butterfly: two islands, Basse-Terre and Grande-Terre, joined by a narrow channel. Its volcano is La Soufrière.'],
  ],
  animals: ['Guadeloupe raccoon', 'Lesser Antillean iguana', 'Hummingbirds', 'Sea turtles'] });

place('c-MTQ', { name: 'Martinique', kind: 'country', sub: 'Overseas department of France', cap: 'Fort-de-France', capAlt: ['Fort de France'],
  facts: [
    ['belongs', 'A full part of France, and so of the European Union; it uses the euro.'],
    ['fact', 'Part of the French DOM-TOM. DOM stands for département d’outre-mer, an overseas department: legally as much France as Paris, with the same laws, schools and elections. There are five: Guadeloupe, Martinique, French Guiana, Réunion and Mayotte. TOM, territoire d’outre-mer, is the old name for the overseas places with their own local rules; since 2003 they are officially collectivités d’outre-mer, but people still say DOM-TOM.'],
    ['name', 'Possibly from Madinina, an old name often translated “island of flowers.”'],
    ['lang', 'French, a Romance language. Most people also speak Martinican Creole, based on French.'],
    ['trade', 'Bananas, rum and tourism.'],
    ['history', 'In 1902 Mount Pelée erupted and destroyed the city of Saint-Pierre, killing about 28,000 people. One of the few survivors was a prisoner in a thick-walled cell.'],
    ['people', 'Joséphine, Napoleon’s empress, was born here.'],
  ],
  animals: ['Fer-de-lance, a venomous snake found only here', 'Martinique oriole', 'Manicou (opossum)'] });

place('c-BES', { name: 'Caribbean Netherlands', alt: ['Bonaire', 'Bonaire, Sint Eustatius and Saba', 'BES Islands'], kind: 'country', sub: 'Special municipalities of the Netherlands', cap: 'Kralendijk',
  facts: [
    ['belongs', 'Bonaire, Sint Eustatius and Saba are special municipalities of the Netherlands itself. They use the US dollar.'],
    ['name', 'Bonaire may come from a Caquetío word for “low country.” Saba and Sint Eustatius are far to the northeast.'],
    ['lang', 'Dutch is official. Papiamentu is spoken on Bonaire, English on Saba and Sint Eustatius.'],
    ['trade', 'Tourism (Bonaire is famous for diving) and salt.'],
    ['history', 'In 1776 Sint Eustatius fired the first salute by a foreign country to the flag of the new United States.'],
    ['nature', 'Mount Scenery on Saba, 870 m (2,850 ft), is the highest point in the Kingdom of the Netherlands.'],
  ],
  animals: ['Caribbean flamingos on Bonaire', 'Sea turtles', 'Parrotfish on the reefs'] });

place('c-SPM', { name: 'Saint Pierre and Miquelon', short: 'St. Pierre & Miquelon', alt: ['St. Pierre and Miquelon', 'Saint-Pierre and Miquelon', 'Saint-Pierre-et-Miquelon', 'Saint Pierre et Miquelon'], kind: 'country', sub: 'French overseas collectivity', cap: 'Saint-Pierre', capAlt: ['Saint Pierre', 'St. Pierre'],
  facts: [
    ['belongs', 'A French overseas collectivity, the last piece of New France. It uses the euro.'],
    ['fact', 'Part of the French DOM-TOM, on the TOM side. TOM meant territoire d’outre-mer; since 2003 the official name is collectivité d’outre-mer (COM): French, with French citizens, but with its own local rules on things like taxes. The DOM, by contrast, are overseas departments run just like mainland France. Saint Pierre and Miquelon was itself a DOM from 1976 to 1985.'],
    ['name', 'Saint Pierre is Saint Peter, patron of fishermen. Miquelon may come from a Basque name.'],
    ['lang', 'French.'],
    ['trade', 'Fishing, and some tourism.'],
    ['next', 'Just south of Newfoundland, Canada.'],
    ['history', 'During Prohibition it was a base for smuggling liquor into the United States.'],
  ],
  animals: ['Atlantic puffins', 'Harbor seals', 'Whales'] });

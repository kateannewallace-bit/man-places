// Europe: countries, water, land and cities. The first fact, "where," is a memory hook for finding the place on the map.
// Each fact is [tag, text]. Names follow US State Department usage. Russia is taught here; Turkey, Cyprus and the Caucasus are in Asia.
(function () {
  const C = (a3, name, cap, facts, extra) => place('c-' + a3, Object.assign({ name, kind: 'country', sub: 'Country', cap, facts }, extra || {}));
  const p = (id, name, sub, facts, extra) => place(id, Object.assign({ name, sub, facts }, extra || {}));
  const c = (id, name, at, sub, facts, extra) => place(id, Object.assign({ name, at, kind: 'city', sub, facts }, extra || {}));

  // ---------- western Europe ----------
  C('GBR', 'United Kingdom', 'London', [
    ['where', 'The big island off the northwest corner of Europe, plus the top corner of the island beside it (Northern Ireland).'],
    ['name', 'Great Britain is the island. The kingdom unites four countries: England, Scotland, Wales and Northern Ireland.'],
    ['lang', 'English, a Germanic language. Welsh and Scottish Gaelic are spoken too.'],
    ['gov', 'A parliamentary democracy and constitutional monarchy, with King Charles III as head of state.'],
    ['fact', 'The Channel Tunnel, about 50 km (31 miles) long, runs under the English Channel to France.'],
  ], { alt: ['UK', 'Britain', 'Great Britain'] });
  C('IRL', 'Ireland', 'Dublin', [
    ['where', 'The smaller island west of Great Britain: all of it except the northeast corner.'],
    ['name', 'From Éire, its Irish name, linked to Ériu, a goddess of old Irish stories.'],
    ['lang', 'English and Irish (Gaelic), both official.'],
    ['fact', 'Nicknamed the Emerald Isle: lots of rain keeps its fields bright green.'],
  ]);
  C('FRA', 'France', 'Paris', [
    ['where', 'The six-sided one in the west, between the Atlantic and the Mediterranean. The French call their country l’Hexagone, “the hexagon.”'],
    ['name', 'From the Franks, a Germanic people who took over Roman Gaul around the year 500.'],
    ['lang', 'French, a Romance language that grew from Latin.'],
    ['fact', 'The most visited country in the world. The island of Corsica, in the Mediterranean, is part of it.'],
    ['nature', 'Mont Blanc, on the border with Italy, is the highest mountain in the Alps.'],
  ]);
  C('ESP', 'Spain', 'Madrid', [
    ['where', 'Most of the big square peninsula in the southwest corner, below France.'],
    ['name', 'From Hispania, the Romans’ name for the peninsula.'],
    ['lang', 'Spanish (Castilian). Catalan, Galician and Basque are also official in their regions; Basque is related to no other language.'],
    ['fact', 'Madrid sits almost exactly in the middle of the country. The Balearic and Canary Islands are part of Spain.'],
  ]);
  C('PRT', 'Portugal', 'Lisbon', [
    ['where', 'The strip down the Atlantic side of the Iberian Peninsula, west of Spain.'],
    ['name', 'From Portus Cale, a Roman port near today’s city of Porto.'],
    ['lang', 'Portuguese, a Romance language. Brazil speaks it too, because Portugal ruled it.'],
    ['history', 'In 1498 Vasco da Gama sailed around Africa to India, the first European to do it by sea.'],
  ], { capAlt: ['Lisboa'] });
  C('BEL', 'Belgium', 'Brussels', [
    ['where', 'The small one between France, the Netherlands and Germany, with a short North Sea coast.'],
    ['name', 'From the Belgae, a people the Romans met there.'],
    ['lang', 'Dutch (Flemish) in the north, French in the south, and some German in the east.'],
    ['fact', 'Brussels holds the main offices of the European Union and NATO.'],
  ]);
  C('NLD', 'Netherlands', 'Amsterdam', [
    ['where', 'The low, flat one on the North Sea, north of Belgium and west of Germany.'],
    ['name', 'It means “low lands.” About a quarter of the country is below sea level.'],
    ['lang', 'Dutch, a Germanic language related to English and German.'],
    ['fact', 'Dikes and pumps keep the sea out; windmills once did the pumping. The government sits in The Hague, not the capital.'],
  ], { alt: ['Holland'] });
  C('LUX', 'Luxembourg', 'Luxembourg', [
    ['where', 'The tiny one where Belgium, France and Germany meet.'],
    ['name', 'From an old word for “little castle.”'],
    ['lang', 'Luxembourgish, French and German.'],
    ['gov', 'The world’s only grand duchy: its head of state is a grand duke.'],
  ]);
  C('MCO', 'Monaco', 'Monaco', [
    ['where', 'A dot on France’s Mediterranean coast, close to Italy.'],
    ['size', 'The second-smallest country in the world, about 2 square km (under 1 square mile).'],
    ['fact', 'Its Formula One car race runs through the city streets.'],
  ]);
  C('AND', 'Andorra', 'Andorra la Vella', [
    ['where', 'A dot high in the Pyrenees, between France and Spain.'],
    ['lang', 'Catalan.'],
    ['gov', 'It has two co-princes: the president of France and a Spanish bishop.'],
  ]);
  C('GIB', 'Gibraltar', 'Gibraltar', [
    ['where', 'The tiny tip at the bottom of Spain, at the mouth of the Mediterranean.'],
    ['belongs', 'A British Overseas Territory since 1713. Spain claims it.'],
    ['nature', 'The Rock of Gibraltar is home to Barbary macaques, the only wild monkeys in Europe.'],
  ], { sub: 'British Overseas Territory, claimed by Spain' });
  C('FRO', 'Faroe Islands', 'Tórshavn', [
    ['where', 'The little cluster of islands halfway between Scotland and Iceland.'],
    ['belongs', 'A self-governing part of the Kingdom of Denmark.'],
    ['name', '“Sheep islands” in Old Norse. There are more sheep than people.'],
  ], { sub: 'Self-governing part of Denmark', alt: ['Faroes'], capAlt: ['Torshavn'] });

  // ---------- central Europe ----------
  C('DEU', 'Germany', 'Berlin', [
    ['where', 'The big one in the middle, from the North and Baltic Seas down to the Alps.'],
    ['name', 'In German it is Deutschland, from an old word meaning “of the people.” Germany comes from the Latin Germania.'],
    ['lang', 'German, a Germanic language, like English and Dutch.'],
    ['people', 'About 84 million people, the most of any country in the European Union.'],
    ['history', 'The Berlin Wall split the city from 1961 to 1989. East and West Germany joined again in 1990.'],
  ]);
  C('CHE', 'Switzerland', 'Bern', [
    ['where', 'The small mountain country in the middle, between France, Germany, Austria and Italy. Most of it is the Alps.'],
    ['name', 'From Schwyz, one of the three regions that joined together in 1291. Its letters CH stand for the Latin Confoederatio Helvetica.'],
    ['lang', 'Four official languages: German, French, Italian and Romansh.'],
    ['fact', 'It has stayed neutral in wars since 1815.'],
  ]);
  C('AUT', 'Austria', 'Vienna', [
    ['where', 'East of Switzerland, shaped a bit like a frying pan with its handle pointing west.'],
    ['name', 'In German, Österreich, “the eastern realm.”'],
    ['lang', 'German.'],
    ['fact', 'Mozart was born in Salzburg. Vienna was the home of Beethoven, Haydn and Schubert too.'],
  ], { capAlt: ['Wien'] });
  C('LIE', 'Liechtenstein', 'Vaduz', [
    ['where', 'A sliver on the Rhine between Switzerland and Austria.'],
    ['fact', 'One of only two countries surrounded only by landlocked countries. Uzbekistan is the other.'],
    ['lang', 'German.'],
  ]);
  C('CZE', 'Czechia', 'Prague', [
    ['where', 'Between Germany and Poland: a wide one, rimmed with low mountains.'],
    ['name', 'From the Czechs, a Slavic people. It was half of Czechoslovakia until 1993, when the country split peacefully in two.'],
    ['lang', 'Czech, a Slavic language.'],
    ['fact', 'Prague Castle is one of the biggest old castle complexes in the world.'],
  ], { alt: ['Czech Republic'], capAlt: ['Praha'] });
  C('POL', 'Poland', 'Warsaw', [
    ['where', 'The big squarish one east of Germany, on the Baltic Sea.'],
    ['name', 'From the Polans, “people of the open fields.”'],
    ['lang', 'Polish, a Slavic language.'],
    ['fact', 'Marie Curie, the first person to win two Nobel Prizes, was born in Warsaw.'],
  ]);
  C('SVK', 'Slovakia', 'Bratislava', [
    ['where', 'South of Poland and north of Hungary, the long one leaning on Czechia.'],
    ['lang', 'Slovak, a Slavic language close to Czech.'],
    ['fact', 'Bratislava is the only capital that borders two other countries, Austria and Hungary.'],
  ]);
  C('HUN', 'Hungary', 'Budapest', [
    ['where', 'The flat one in the middle of the Danube’s path, south of Slovakia.'],
    ['lang', 'Hungarian (Magyar), unlike any neighbor’s language. Its distant cousins are Finnish and Estonian.'],
    ['fact', 'Budapest was two cities, Buda and Pest, on either side of the Danube. They joined in 1873.'],
  ]);
  C('SVN', 'Slovenia', 'Ljubljana', [
    ['where', 'The little one tucked between Italy, Austria, Hungary and Croatia, with a tiny bit of coast.'],
    ['nature', 'More than half the country is forest.'],
    ['lang', 'Slovene, a Slavic language.'],
  ]);

  // ---------- northern Europe ----------
  C('NOR', 'Norway', 'Oslo', [
    ['where', 'The long, ragged one down the west side of the Scandinavian Peninsula.'],
    ['name', '“The way north,” the sea route along its coast.'],
    ['nature', 'Its coast is cut by fjords: deep valleys carved by glaciers and filled by the sea.'],
    ['fact', 'Svalbard, islands far to the north, belong to Norway. Polar bears live there.'],
  ]);
  C('SWE', 'Sweden', 'Stockholm', [
    ['where', 'The middle one of the three on the Scandinavian Peninsula, between Norway and the Baltic Sea.'],
    ['name', 'From the Swedes (Svear), an old people of the region.'],
    ['lang', 'Swedish, a Germanic language.'],
    ['fact', 'Alfred Nobel was Swedish. The Nobel Prizes are given out in Stockholm, except the Peace Prize, given in Oslo.'],
  ]);
  C('FIN', 'Finland', 'Helsinki', [
    ['where', 'Between Sweden and Russia, shaped like a person with one arm raised.'],
    ['lang', 'Finnish and Swedish. Finnish is related to Estonian and, more distantly, Hungarian.'],
    ['nature', 'It has more than 180,000 lakes.'],
    ['fact', 'Sauna is an old Finnish word. Finland has at least 2 million saunas for about 5.7 million people.'],
  ]);
  C('DNK', 'Denmark', 'Copenhagen', [
    ['where', 'The thumb pointing north from Germany toward Norway, plus the islands beside it.'],
    ['fact', 'Lego comes from Denmark. The name is from leg godt, “play well.”'],
    ['belongs', 'Greenland and the Faroe Islands are self-governing parts of the Kingdom of Denmark.'],
  ]);
  C('ISL', 'Iceland', 'Reykjavík', [
    ['where', 'The big island far out in the North Atlantic, just below the Arctic Circle.'],
    ['nature', 'It sits on the line where two plates of the Earth pull apart, so it has volcanoes, hot springs and geysers. The word geyser comes from Geysir, a hot spring there.'],
    ['history', 'Its parliament, the Althing, first met in 930, one of the oldest in the world.'],
  ], { capAlt: ['Reykjavik'] });
  C('EST', 'Estonia', 'Tallinn', [
    ['where', 'The top one of the three small Baltic states, across the Gulf of Finland from Helsinki.'],
    ['lang', 'Estonian, a cousin of Finnish.'],
    ['fact', 'Skype was built by Estonian programmers. Estonians can vote online.'],
  ]);
  C('LVA', 'Latvia', 'Riga', [
    ['where', 'The middle one of the three Baltic states.'],
    ['lang', 'Latvian, one of only two living Baltic languages. Lithuanian is the other.'],
    ['fact', 'Riga is the biggest city of the three Baltic states.'],
  ]);
  C('LTU', 'Lithuania', 'Vilnius', [
    ['where', 'The bottom one of the three Baltic states, and the biggest.'],
    ['lang', 'Lithuanian, one of the oldest-sounding living languages in Europe.'],
    ['history', 'In 1990 it was the first republic to declare independence from the Soviet Union.'],
  ]);

  // ---------- southern Europe ----------
  C('ITA', 'Italy', 'Rome', [
    ['where', 'The boot, kicking a ball (Sicily) into the Mediterranean.'],
    ['lang', 'Italian, the Romance language closest to Latin.'],
    ['history', 'Rome was the center of the Roman Empire, which ruled the whole Mediterranean.'],
    ['fact', 'Two tiny countries sit inside it: Vatican City and San Marino.'],
  ], { capAlt: ['Roma'] });
  C('VAT', 'Vatican City', 'Vatican City', [
    ['where', 'A tiny dot inside the city of Rome.'],
    ['size', 'The smallest country in the world, under half a square km.'],
    ['gov', 'Ruled by the pope, head of the Catholic Church. The Swiss Guard has protected the pope since 1506.'],
  ], { alt: ['Vatican', 'Holy See'] });
  C('SMR', 'San Marino', 'San Marino', [
    ['where', 'A dot inside northern Italy, near the Adriatic coast.'],
    ['history', 'It calls itself the oldest republic in the world, founded, the story goes, in 301.'],
  ]);
  C('MLT', 'Malta', 'Valletta', [
    ['where', 'Tiny islands just south of Sicily, in the middle of the Mediterranean.'],
    ['history', 'Its stone temples are more than 5,000 years old, older than Egypt’s pyramids.'],
    ['lang', 'Maltese and English. Maltese grew from Arabic and is written in the Latin alphabet.'],
  ]);
  C('GRC', 'Greece', 'Athens', [
    ['where', 'The southern tip of the Balkans, broken into peninsulas and thousands of islands.'],
    ['lang', 'Greek, written in the Greek alphabet, which gave us letters like alpha and beta.'],
    ['history', 'Ancient Greece gave the world democracy, the Olympic Games and the theater.'],
    ['nature', 'It has about 6,000 islands. Crete is the biggest.'],
  ], { capAlt: ['Athina'] });

  // ---------- the Balkans ----------
  C('HRV', 'Croatia', 'Zagreb', [
    ['where', 'The boomerang wrapped around Bosnia, with a long, island-studded Adriatic coast.'],
    ['fact', 'The necktie comes from the scarves of Croatian soldiers; the French called it a cravate.'],
    ['lang', 'Croatian, a Slavic language.'],
  ]);
  C('BIH', 'Bosnia and Herzegovina', 'Sarajevo', [
    ['where', 'The rounded one inside Croatia’s curve, with only a tiny strip of coast.'],
    ['history', 'Archduke Franz Ferdinand was shot in Sarajevo in 1914, setting off World War I.'],
    ['fact', 'Its coast at Neum is only about 20 km (12 miles) long.'],
  ], { alt: ['Bosnia'] });
  C('SRB', 'Serbia', 'Belgrade', [
    ['where', 'The landlocked middle of the Balkans. Belgrade sits where the Sava River meets the Danube.'],
    ['lang', 'Serbian, written in both the Cyrillic and Latin alphabets.'],
    ['fact', 'Nikola Tesla, the inventor, was a Serb, born in what is now Croatia.'],
  ]);
  C('MNE', 'Montenegro', 'Podgorica', [
    ['where', 'The small one on the Adriatic, below Bosnia.'],
    ['name', '“Black mountain” in old Venetian Italian. In its own language, Crna Gora.'],
  ]);
  C('KOS', 'Kosovo', 'Pristina', [
    ['where', 'The small landlocked one just south of Serbia.'],
    ['history', 'It declared independence from Serbia in 2008. The United States recognizes it; Serbia does not.'],
    ['lang', 'Albanian and Serbian.'],
  ], { sub: 'Country (Serbia does not recognize it)', capAlt: ['Prishtina'] });
  C('MKD', 'North Macedonia', 'Skopje', [
    ['where', 'The landlocked one right above Greece.'],
    ['name', 'It added “North” in 2019, settling a long quarrel with Greece, which has a region called Macedonia.'],
    ['fact', 'Mother Teresa was born in Skopje.'],
  ]);
  C('ALB', 'Albania', 'Tirana', [
    ['where', 'On the coast across the water from the heel of Italy’s boot.'],
    ['name', 'Albanians call it Shqipëria, often explained as “land of eagles.” A two-headed eagle is on the flag.'],
    ['lang', 'Albanian, a branch of its own, unlike its neighbors’ languages.'],
  ]);
  C('BGR', 'Bulgaria', 'Sofia', [
    ['where', 'On the Black Sea, north of Greece and Turkey.'],
    ['history', 'The Cyrillic alphabet, now used for Russian too, was developed in the First Bulgarian Empire.'],
    ['fact', 'Bulgarians nod for “no” and shake their heads for “yes.”'],
  ]);
  C('ROU', 'Romania', 'Bucharest', [
    ['where', 'The roundish one on the Black Sea, with the Carpathian Mountains curving through it.'],
    ['lang', 'Romanian, a Romance language like Italian and Spanish, in a sea of Slavic ones.'],
    ['fact', 'Transylvania, inside the curve of the mountains, is the setting of the Dracula story.'],
  ]);

  // ---------- eastern Europe ----------
  C('RUS', 'Russia', 'Moscow', [
    ['where', 'The giant on the eastern side, running off the edge of the map: this is just its European end.'],
    ['size', 'The biggest country on Earth, stretching across 11 time zones all the way to the Pacific.'],
    ['lang', 'Russian, a Slavic language written in Cyrillic.'],
    ['people', 'Most Russians live in the European part, west of the Ural Mountains.'],
  ]);
  C('UKR', 'Ukraine', 'Kyiv', [
    ['where', 'The big one north of the Black Sea, the largest country entirely in Europe.'],
    ['lang', 'Ukrainian, a Slavic language.'],
    ['fact', 'Its flag is blue over yellow: blue sky over golden wheat fields.'],
  ], { capAlt: ['Kiev'] });
  C('BLR', 'Belarus', 'Minsk', [
    ['where', 'The landlocked one between Poland and Russia, above Ukraine.'],
    ['name', '“White Rus’.”'],
    ['nature', 'Its Białowieża Forest, shared with Poland, is home to the European bison.'],
  ]);
  C('MDA', 'Moldova', 'Chișinău', [
    ['where', 'The small one squeezed between Romania and Ukraine.'],
    ['lang', 'Romanian.'],
  ], { capAlt: ['Chisinau'] });

  // ---------- oceans, seas and straits ----------
  p('w-atlantic-eu', 'Atlantic Ocean', 'Ocean', [['where', 'All along Europe’s western edge.'], ['nature', 'The Gulf Stream carries warm water across it, which is why western Europe is milder than places as far north in Canada.']], { alt: ['Atlantic', 'North Atlantic'] });
  p('w-mediterranean-sea', 'Mediterranean Sea', 'Sea', [['where', 'The long sea between southern Europe and Africa.'], ['name', 'Latin for “the sea in the middle of the land.”'], ['fact', 'It connects to the Atlantic only through the narrow Strait of Gibraltar.']], { alt: ['Mediterranean'] });
  p('w-black-sea', 'Black Sea', 'Sea', [['where', 'The big closed sea in the southeast, between Ukraine and Turkey.'], ['nature', 'Below about 150 m (500 feet) its water has almost no oxygen, so ancient shipwrecks lie there unrotted.']]);
  p('w-baltic-sea', 'Baltic Sea', 'Sea', [['where', 'The sea between Sweden and the Baltic states, with two arms reaching north and east.'], ['nature', 'Its water is barely salty: rivers pour in more fresh water than it can lose.']]);
  p('w-north-sea', 'North Sea', 'Sea', [['where', 'Between Great Britain and Norway, Denmark and the Netherlands.'], ['fact', 'Oil and gas platforms and wind farms dot it.']]);
  p('w-norwegian-sea', 'Norwegian Sea', 'Sea', [['where', 'The open sea off Norway’s long coast, toward Iceland.']]);
  p('w-barents-sea', 'Barents Sea', 'Sea', [['where', 'The Arctic sea above northern Norway and Russia.'], ['name', 'After Willem Barentsz, a Dutch explorer who died there in 1597.']]);
  p('w-white-sea', 'White Sea', 'Sea', [['where', 'The little sea poking into northern Russia, south of the Kola Peninsula.'], ['nature', 'It is frozen for about half the year.']]);
  p('w-bay-of-biscay', 'Bay of Biscay', 'Bay', [['where', 'The bay in the corner between France and northern Spain.'], ['nature', 'Famous for storms and big waves.']]);
  p('w-english-channel', 'English Channel', 'Channel', [['where', 'The narrow sea between England and France.'], ['fact', 'At its narrowest, the Strait of Dover, it is about 33 km (21 miles) across.']], { alt: ['La Manche'] });
  p('w-irish-sea', 'Irish Sea', 'Sea', [['where', 'Between Great Britain and Ireland.']]);
  p('w-adriatic-sea', 'Adriatic Sea', 'Sea', [['where', 'The long arm of the Mediterranean between Italy’s boot and the Balkans.'], ['fact', 'Venice sits on a lagoon at its top.']]);
  p('w-aegean-sea', 'Aegean Sea', 'Sea', [['where', 'Between Greece and Turkey, full of islands.'], ['name', 'In Greek myth, King Aegeus threw himself into it when he thought his son Theseus had died.']]);
  p('w-ionian-sea', 'Ionian Sea', 'Sea', [['where', 'Below the heel of Italy, between Italy and western Greece.']]);
  p('w-tyrrhenian-sea', 'Tyrrhenian Sea', 'Sea', [['where', 'West of Italy’s boot, closed in by Sicily, Sardinia and Corsica.']]);
  p('w-ligurian-sea', 'Ligurian Sea', 'Sea', [['where', 'The little sea in the curve of northwest Italy, by Genoa.']]);
  p('w-balearic-sea', 'Balearic Sea', 'Sea', [['where', 'Between Spain’s east coast and the Balearic Islands.']]);
  p('w-gulf-of-lion', 'Gulf of Lion', 'Gulf', [['where', 'The curve of France’s Mediterranean coast.']]);
  p('w-sea-of-azov', 'Sea of Azov', 'Sea', [['where', 'The little sea above the Black Sea, behind Crimea.'], ['size', 'The shallowest sea in the world, no deeper than about 14 m (46 feet).']]);
  p('w-gulf-of-finland', 'Gulf of Finland', 'Gulf', [['where', 'The Baltic’s eastern arm, between Finland and Estonia, ending at St. Petersburg.']]);
  p('w-gulf-of-bothnia', 'Gulf of Bothnia', 'Gulf', [['where', 'The Baltic’s northern arm, between Sweden and Finland.'], ['nature', 'It freezes over most winters.']]);
  p('w-gulf-of-riga', 'Gulf of Riga', 'Gulf', [['where', 'The round bay in Latvia’s coast.']]);
  p('w-strait-of-gibraltar', 'Strait of Gibraltar', 'Strait', [['where', 'The narrow gap between Spain and Morocco where the Mediterranean meets the Atlantic.'], ['fact', 'Only about 14 km (9 miles) wide. The ancient Greeks called its two rocks the Pillars of Hercules.']]);
  p('w-bosporus', 'Bosporus', 'Strait', [['where', 'The thin strait through Istanbul joining the Black Sea to the Sea of Marmara.'], ['fact', 'It divides Europe from Asia: Istanbul sits on both sides.']], { alt: ['Bosphorus'] });
  p('w-dardanelles', 'Dardanelles', 'Strait', [['where', 'The thin strait from the Sea of Marmara to the Aegean.'], ['history', 'Ancient Troy stood near its mouth.']]);
  p('w-sea-of-marmara', 'Sea of Marmara', 'Sea', [['where', 'The little sea inside Turkey, between the Bosporus and the Dardanelles.']]);
  p('w-skagerrak', 'Skagerrak', 'Strait', [['where', 'The strait between Norway and the tip of Denmark.']]);
  p('w-kattegat', 'Kattegat', 'Strait', [['where', 'The sea between Denmark and Sweden, leading into the Baltic.']]);

  // ---------- lakes ----------
  p('l-lake-ladoga', 'Lake Ladoga', 'Lake', [['where', 'The big lake in Russia, just east of St. Petersburg.'], ['size', 'The largest lake entirely in Europe.']]);
  p('l-lake-onega', 'Lake Onega', 'Lake', [['where', 'Ladoga’s neighbor, a bit further east in Russia.']]);
  p('l-lake-vanern', 'Lake Vänern', 'Lake', [['where', 'The big lake in southwest Sweden.'], ['size', 'The largest lake in the European Union.']], { alt: ['Vanern'] });
  p('l-lake-saimaa', 'Lake Saimaa', 'Lake', [['where', 'The tangle of lakes in southeastern Finland.'], ['nature', 'Home to the Saimaa ringed seal, a seal that lives only in fresh water.']]);
  p('l-lake-malaren', 'Lake Mälaren', 'Lake', [['where', 'The lake that runs into the sea at Stockholm.']], { alt: ['Malaren'] });
  p('l-ijsselmeer', 'IJsselmeer', 'Lake', [['where', 'The lake inside the Netherlands, once part of the sea.'], ['fact', 'The Dutch closed it off from the sea with a 32 km (20 mile) dam in 1932.']]);
  p('l-lake-geneva', 'Lake Geneva', 'Lake', [['where', 'The crescent lake between Switzerland and France.'], ['fact', 'The Rhône River flows in at one end and out through Geneva at the other.']], { alt: ['Lac Léman'] });
  p('l-lake-constance', 'Lake Constance', 'Lake', [['where', 'Where Germany, Switzerland and Austria meet, on the Rhine.'], ['name', 'In German, the Bodensee.']]);
  p('l-lake-balaton', 'Lake Balaton', 'Lake', [['where', 'The long lake in western Hungary.'], ['fact', 'The biggest lake in central Europe, nicknamed the Hungarian Sea.']]);
  p('l-lake-garda', 'Lake Garda', 'Lake', [['where', 'The biggest lake in Italy, at the foot of the Alps.']]);
  p('l-lake-peipus', 'Lake Peipus', 'Lake', [['where', 'On the border between Estonia and Russia.'], ['history', 'Alexander Nevsky beat the Teutonic Knights on its ice in 1242.']]);
  p('l-lake-paijanne', 'Lake Päijänne', 'Lake', [['where', 'The long lake in the middle of southern Finland.']], { alt: ['Paijanne'] });

  // ---------- rivers ----------
  p('r-volga-river', 'Volga River', 'River', [['where', 'The long river winding across Russia into the Caspian Sea.'], ['size', 'The longest river in Europe, about 3,530 km (2,190 miles).']], { alt: ['Volga'] });
  p('r-danube-river', 'Danube River', 'River', [['where', 'The river running east from Germany across the middle of Europe to the Black Sea.'], ['fact', 'It flows through ten countries and four capitals: Vienna, Bratislava, Budapest and Belgrade.']], { alt: ['Danube'] });
  p('r-rhine-river', 'Rhine River', 'River', [['where', 'From the Swiss Alps north along Germany’s western side to the North Sea in the Netherlands.'], ['fact', 'One of the busiest river highways in the world, lined with castles.']], { alt: ['Rhine'] });
  p('r-dnieper-river', 'Dnieper River', 'River', [['where', 'Down through Belarus and the middle of Ukraine, past Kyiv, to the Black Sea.']], { alt: ['Dnieper', 'Dnipro'] });
  p('r-don-river', 'Don River', 'River', [['where', 'In southern Russia, flowing into the Sea of Azov.']], { alt: ['Don'] });
  p('r-ural-river', 'Ural River', 'River', [['where', 'Down from the southern Urals to the Caspian Sea.'], ['fact', 'Part of the usual line between Europe and Asia.']], { alt: ['Ural'] });
  p('r-elbe-river', 'Elbe River', 'River', [['where', 'From Czechia across eastern Germany to the North Sea at Hamburg.']], { alt: ['Elbe'] });
  p('r-vistula-river', 'Vistula River', 'River', [['where', 'Through the middle of Poland, past Warsaw, to the Baltic.'], ['size', 'Poland’s longest river.']], { alt: ['Vistula', 'Wisła'] });
  p('r-oder-river', 'Oder River', 'River', [['where', 'Along the border between Germany and Poland, to the Baltic.']], { alt: ['Oder', 'Odra'] });
  p('r-seine-river', 'Seine River', 'River', [['where', 'Through Paris to the English Channel.']], { alt: ['Seine'] });
  p('r-loire-river', 'Loire River', 'River', [['where', 'The long river across the middle of France to the Atlantic.'], ['fact', 'Its valley is famous for castles, the châteaux of the Loire.']], { alt: ['Loire'] });
  p('r-rhone-river', 'Rhône River', 'River', [['where', 'From the Swiss Alps through Lake Geneva and south through France to the Mediterranean.']], { alt: ['Rhone'] });
  p('r-river-thames', 'River Thames', 'River', [['where', 'Across southern England through London to the North Sea.']], { alt: ['Thames'] });
  p('r-po-river', 'Po River', 'River', [['where', 'Across northern Italy from the Alps to the Adriatic.'], ['size', 'Italy’s longest river.']], { alt: ['Po'] });
  p('r-tagus-river', 'Tagus River', 'River', [['where', 'Across the middle of Spain and Portugal, reaching the sea at Lisbon.'], ['size', 'The longest river of the Iberian Peninsula.']], { alt: ['Tagus', 'Tajo', 'Tejo'] });
  p('r-ebro-river', 'Ebro River', 'River', [['where', 'Across northeastern Spain to the Mediterranean.'], ['name', 'It gave its name to the whole peninsula: Iberia.']], { alt: ['Ebro'] });
  p('r-douro-river', 'Douro River', 'River', [['where', 'Across northern Spain and Portugal to the Atlantic at Porto.'], ['fact', 'Port wine comes from grapes grown on its steep banks.']], { alt: ['Douro', 'Duero'] });
  p('r-dniester-river', 'Dniester River', 'River', [['where', 'Through western Ukraine and along Moldova to the Black Sea.']], { alt: ['Dniester'] });
  p('r-daugava-river', 'Daugava River', 'River', [['where', 'From Russia through Belarus and Latvia to the sea at Riga.']], { alt: ['Daugava'] });
  p('r-neva-river', 'Neva River', 'River', [['where', 'The short river from Lake Ladoga through St. Petersburg to the sea.']], { alt: ['Neva'] });
  p('r-garonne-river', 'Garonne River', 'River', [['where', 'From the Pyrenees through Toulouse and Bordeaux to the Atlantic.']], { alt: ['Garonne'] });
  p('r-kama-river', 'Kama River', 'River', [['where', 'From near the Urals into the Volga.'], ['size', 'The Volga’s biggest tributary.']], { alt: ['Kama'] });
  p('r-northern-dvina-river', 'Northern Dvina River', 'River', [['where', 'Across far northern Russia to the White Sea.']], { alt: ['Northern Dvina'] });
  p('r-pechora-river', 'Pechora River', 'River', [['where', 'From the northern Urals to the Barents Sea.']], { alt: ['Pechora'] });

  // ---------- land ----------
  p('g-alps', 'Alps', 'Mountain range', [['where', 'The big arc of mountains across Switzerland, Austria and northern Italy, into France.'], ['fact', 'Rivers that start there reach four seas: the Rhine, the Rhône, the Po and the Danube.']]);
  p('g-pyrenees', 'Pyrenees', 'Mountain range', [['where', 'The wall of mountains between France and Spain.'], ['fact', 'Tiny Andorra sits in the middle of them.']]);
  p('g-carpathian-mountains', 'Carpathian Mountains', 'Mountain range', [['where', 'The long curve from Slovakia through Ukraine into Romania.'], ['nature', 'Home to many of Europe’s brown bears, wolves and lynx.']], { alt: ['Carpathians'] });
  p('g-ural-mountains', 'Ural Mountains', 'Mountain range', [['where', 'The long north-south line of old mountains across Russia, at the eastern edge of the map.'], ['fact', 'They mark the usual border between Europe and Asia.']], { alt: ['Urals'] });
  p('g-caucasus-mountains', 'Caucasus Mountains', 'Mountain range', [['where', 'The mountains between the Black Sea and the Caspian Sea.'], ['fact', 'Mount Elbrus, the highest mountain in Europe, is here.']], { alt: ['Caucasus'] });
  p('g-apennine-mountains', 'Apennine Mountains', 'Mountain range', [['where', 'The spine running down the length of Italy’s boot.']], { alt: ['Apennines'] });
  p('g-scandinavian-mountains', 'Scandinavian Mountains', 'Mountain range', [['where', 'The mountains along the Scandinavian Peninsula, between Norway and Sweden.']]);
  p('g-balkan-mountains', 'Balkan Mountains', 'Mountain range', [['where', 'The range across the middle of Bulgaria.'], ['name', 'Balkan is Turkish for “mountain”; the whole Balkan Peninsula is named after them.']]);
  p('g-dinaric-alps', 'Dinaric Alps', 'Mountain range', [['where', 'The rocky mountains down the Adriatic side of the Balkans.']]);
  p('g-scandinavian-peninsula', 'Scandinavian Peninsula', 'Peninsula', [['where', 'The big peninsula of Norway and Sweden, curving around the Baltic.']]);
  p('g-iberian-peninsula', 'Iberian Peninsula', 'Peninsula', [['where', 'The square peninsula in the southwest: Spain and Portugal.']], { alt: ['Iberia'] });
  p('g-balkan-peninsula', 'Balkan Peninsula', 'Peninsula', [['where', 'The peninsula in the southeast between the Adriatic and the Black Sea, ending in Greece.']], { alt: ['Balkans'] });
  p('g-jutland', 'Jutland', 'Peninsula', [['where', 'The mainland part of Denmark, poking north from Germany.']]);
  p('g-crimea', 'Crimea', 'Peninsula', [['where', 'The diamond-shaped peninsula hanging into the Black Sea.'], ['history', 'Part of Ukraine; Russia seized it in 2014.']]);
  p('g-kola-peninsula', 'Kola Peninsula', 'Peninsula', [['where', 'The knob of Russia above the White Sea, next to Finland and Norway.']]);
  p('g-great-britain', 'Great Britain', 'Island', [['where', 'The biggest island of the British Isles: England, Scotland and Wales.'], ['size', 'The biggest island in Europe.']]);
  p('g-british-isles', 'British Isles', 'Islands', [['where', 'Great Britain, Ireland and the smaller islands around them.']]);
  p('g-sicily', 'Sicily', 'Island', [['where', 'The ball at the toe of Italy’s boot.'], ['size', 'The biggest island in the Mediterranean.']]);
  p('g-sardinia', 'Sardinia', 'Island', [['where', 'The big island west of Italy, below Corsica.']]);
  p('g-corsica', 'Corsica', 'Island', [['where', 'The island above Sardinia. It belongs to France.'], ['fact', 'Napoleon was born there.']]);
  p('g-azores', 'Azores', 'Islands · Portugal', [['where', 'Nine volcanic islands far out in the Atlantic, about a third of the way from Portugal to North America.'], ['gov', 'A self-governing region of Portugal.'], ['name', 'In Portuguese, Açores.'], ['fact', 'Mount Pico, a volcano, is the highest mountain in Portugal.']], { mapLabel: true, alt: ['Açores'] });
  p('g-madeira', 'Madeira', 'Islands · Portugal', [['where', 'Out in the Atlantic, off the coast of Morocco, north of the Canary Islands.'], ['gov', 'A self-governing region of Portugal.'], ['name', 'Portuguese for “wood,” for the forests sailors found there in 1419.'], ['fact', 'Cristiano Ronaldo was born here.']], { mapLabel: true });
  p('g-canary-islands-eu', 'Canary Islands', 'Islands · Spain', [['where', 'Off the coast of Morocco, in the Atlantic: geographically part of Africa, but part of Spain.'], ['name', 'In Spanish, Islas Canarias. Named for dogs (Latin canis), not the birds; the birds are named for the islands.'], ['fact', 'Mount Teide, a volcano on Tenerife, is the highest mountain in Spain. Columbus stopped here on his way west in 1492.']], { mapLabel: true, alt: ['Islas Canarias', 'Canaries'] });
  p('g-crete', 'Crete', 'Island', [['where', 'The long island across the bottom of the Aegean Sea.'], ['history', 'Home of the Minoans, who built palaces there 4,000 years ago.']]);
  p('g-balearic-islands', 'Balearic Islands', 'Islands', [['where', 'Spanish islands off Spain’s east coast: Mallorca, Menorca, Ibiza and Formentera.']]);
  p('g-svalbard', 'Svalbard', 'Islands', [['where', 'The Norwegian islands far up in the Arctic, at the top of the map.'], ['fact', 'A seed vault there stores seeds of the world’s crops, in case of disaster.']]);
  p('g-novaya-zemlya', 'Novaya Zemlya', 'Islands', [['where', 'The long curved Russian islands in the Arctic, at the top right.'], ['name', '“New land.”']]);
  p('g-lapland', 'Lapland', 'Region', [['where', 'The far north of Norway, Sweden and Finland, above the Arctic Circle.'], ['people', 'Home of the Sámi, who have herded reindeer there for centuries.']]);
  p('g-danube-delta', 'Danube Delta', 'Delta', [['where', 'Where the Danube splits into channels and meets the Black Sea in Romania.'], ['nature', 'A huge wetland, full of pelicans.']]);
  p('g-volga-delta', 'Volga Delta', 'Delta', [['where', 'Where the Volga fans out into the Caspian Sea.']]);
  p('g-pontic-steppe', 'Pontic Steppe', 'Region', [['where', 'The flat grasslands north of the Black Sea, across Ukraine and southern Russia.'], ['nature', 'Some of the richest black soil on Earth.']]);
  p('g-dalmatia', 'Dalmatia', 'Region', [['where', 'Croatia’s long Adriatic coast.'], ['fact', 'Dalmatian dogs are named after it.']]);
  p('g-white-cliffs-of-dover', 'White Cliffs of Dover', 'Cliffs', [['where', 'England’s coast at the narrowest point of the English Channel, facing France.'], ['nature', 'They are chalk, made of the shells of tiny sea creatures.']]);
  p('g-north-cape', 'North Cape', 'Cape', [['where', 'The top of Norway, near the northern tip of Europe.'], ['nature', 'In summer the sun doesn’t set there for about two months.']]);
  p('g-black-forest', 'Black Forest', 'Forest', [['where', 'Mountains and dark forest in Germany’s southwest corner, by the Rhine.'], ['fact', 'Home of the cuckoo clock and the Brothers Grimm’s kind of fairy-tale woods.']]);
  p('g-fjords', 'Norwegian fjords', 'Region', [['where', 'Norway’s west coast, cut into long fingers of sea.'], ['nature', 'Sognefjord runs over 200 km (125 miles) inland.']], { alt: ['Fjords'] });

  // ---------- peaks ----------
  p('m-mount-elbrus', 'Mount Elbrus', 'Mountain', [['where', 'In the Caucasus, in Russia, between the Black and Caspian Seas.'], ['size', 'The highest mountain in Europe, 5,642 m (18,510 feet). A sleeping volcano.']], { alt: ['Elbrus'] });
  p('m-mont-blanc', 'Mont Blanc', 'Mountain', [['where', 'On the border of France and Italy, in the western Alps.'], ['size', 'The highest mountain in the Alps, about 4,806 m (15,770 feet).'], ['name', '“White mountain.”']]);
  p('m-matterhorn', 'Matterhorn', 'Mountain', [['where', 'On the border of Switzerland and Italy.'], ['fact', 'Its sharp pyramid shape is one of the most famous in the world.']]);
  p('m-mount-olympus', 'Mount Olympus', 'Mountain', [['where', 'In northern Greece, near the Aegean coast.'], ['fact', 'Home of the gods in Greek myth. The highest mountain in Greece.']], { alt: ['Olympus'] });
  p('m-mount-etna', 'Mount Etna', 'Volcano', [['where', 'On the east side of Sicily.'], ['nature', 'One of the most active volcanoes in the world, and the tallest in Europe outside the Caucasus.']], { alt: ['Etna'] });
  p('m-mount-vesuvius', 'Mount Vesuvius', 'Volcano', [['where', 'Above the Bay of Naples, in southern Italy.'], ['history', 'In the year 79 it buried the Roman towns of Pompeii and Herculaneum.']], { alt: ['Vesuvius'] });
  p('m-ben-nevis', 'Ben Nevis', 'Mountain', [['where', 'In the Scottish Highlands.'], ['size', 'The highest mountain in the British Isles, 1,345 m (4,413 feet).']]);
  p('m-zugspitze', 'Zugspitze', 'Mountain', [['where', 'On Germany’s border with Austria.'], ['size', 'Germany’s highest mountain.']]);
  p('m-mulhacen', 'Mulhacén', 'Mountain', [['where', 'In the Sierra Nevada of southern Spain, near Granada.'], ['size', 'The highest mountain on mainland Spain.']], { alt: ['Mulhacen'] });
  p('m-galdhøpiggen', 'Galdhøpiggen', 'Mountain', [['where', 'In the mountains of southern Norway.'], ['size', 'The highest mountain in Scandinavia.']], { alt: ['Galdhopiggen'] });
  p('m-triglav', 'Triglav', 'Mountain', [['where', 'In northwest Slovenia.'], ['fact', 'Slovenia’s highest peak; it appears on the country’s flag.']]);
  p('m-snowdon-yr-wyddfa', 'Snowdon (Yr Wyddfa)', 'Mountain', [['where', 'In northwest Wales.'], ['size', 'The highest mountain in Wales.']], { alt: ['Snowdon', 'Yr Wyddfa'] });

  // ---------- cities ----------
  c('city-london', 'London', ['London', 'GBR'], 'Capital of the United Kingdom', [['where', 'On the Thames in southeast England.'], ['fact', 'Its Underground, opened in 1863, was the world’s first subway.']], { rank: 1 });
  c('city-paris', 'Paris', ['Paris', 'FRA'], 'Capital of France', [['where', 'On the Seine in northern France.'], ['fact', 'The Eiffel Tower was built for a world’s fair in 1889 and was meant to come down after 20 years.']], { rank: 1 });
  c('city-moscow', 'Moscow', ['Moscow', 'RUS'], 'Capital of Russia', [['where', 'In western Russia, far inland.'], ['people', 'The biggest city in Europe, about 13 million people.'], ['fact', 'The Kremlin, a walled fortress, is its old heart.']], { rank: 1 });
  c('city-madrid', 'Madrid', ['Madrid', 'ESP'], 'Capital of Spain', [['where', 'In the very middle of Spain.']], { rank: 1 });
  c('city-berlin', 'Berlin', ['Berlin', 'DEU'], 'Capital of Germany', [['where', 'In northeastern Germany, closer to Poland than to any other border.']], { rank: 1 });
  c('city-rome', 'Rome', ['Rome', 'ITA'], 'Capital of Italy', [['where', 'Halfway down the west side of Italy’s boot.'], ['history', 'Nicknamed the Eternal City. Vatican City sits inside it.']], { rank: 1 });
  c('city-st-petersburg', 'St. Petersburg', ['St.  Petersburg', 'RUS'], 'City · Russia', [['where', 'At the end of the Gulf of Finland.'], ['history', 'Built by Peter the Great from 1703; Russia’s capital for about two centuries.']], { alt: ['Saint Petersburg'], rank: 1 });
  c('city-barcelona', 'Barcelona', ['Barcelona', 'ESP'], 'City · Spain', [['where', 'On the Mediterranean in Spain’s northeast corner.'], ['fact', 'Its giant church, the Sagrada Família, has been under construction since 1882.']], { rank: 1 });
  c('city-athens', 'Athens', ['Athens', 'GRC'], 'Capital of Greece', [['where', 'Near the southern end of mainland Greece.'], ['history', 'The Parthenon temple on its Acropolis is about 2,450 years old.']], { rank: 1 });
  c('city-vienna', 'Vienna', ['Vienna', 'AUT'], 'Capital of Austria', [['where', 'On the Danube in eastern Austria.']], { rank: 1 });
  c('city-amsterdam', 'Amsterdam', ['Amsterdam', 'NLD'], 'Capital of the Netherlands', [['where', 'In the northwest Netherlands, near the IJsselmeer.'], ['fact', 'It has more than 100 km (60 miles) of canals and about 1,500 bridges.']], { rank: 1 });
  c('city-kyiv', 'Kyiv', ['Kyiv', 'UKR'], 'Capital of Ukraine', [['where', 'On the Dnieper River in northern Ukraine.']], { alt: ['Kiev'], rank: 1 });
  c('city-warsaw', 'Warsaw', ['Warsaw', 'POL'], 'Capital of Poland', [['where', 'On the Vistula in eastern Poland.']], { rank: 1 });
  c('city-lisbon', 'Lisbon', ['Lisbon', 'PRT'], 'Capital of Portugal', [['where', 'Where the Tagus River meets the Atlantic.']], { rank: 1 });
  c('city-prague', 'Prague', ['Prague', 'CZE'], 'Capital of Czechia', [['where', 'In the middle of western Czechia.']], { rank: 2 });
  c('city-budapest', 'Budapest', ['Budapest', 'HUN'], 'Capital of Hungary', [['where', 'On the Danube, in the north of Hungary.']], { rank: 2 });
  c('city-stockholm', 'Stockholm', ['Stockholm', 'SWE'], 'Capital of Sweden', [['where', 'On Sweden’s Baltic coast, where Lake Mälaren meets the sea.'], ['fact', 'Built on 14 islands.']], { rank: 2 });
  c('city-dublin', 'Dublin', ['Dublin', 'IRL'], 'Capital of Ireland', [['where', 'On Ireland’s east coast, facing Great Britain.']], { rank: 2 });
  c('city-copenhagen', 'Copenhagen', ['København', 'DNK'], 'Capital of Denmark', [['where', 'On an island at Denmark’s eastern edge, facing Sweden.'], ['fact', 'The Little Mermaid statue sits in its harbor.']], { rank: 2 });
  c('city-oslo', 'Oslo', ['Oslo', 'NOR'], 'Capital of Norway', [['where', 'At the top of a fjord in southern Norway.']], { rank: 2 });
  c('city-helsinki', 'Helsinki', ['Helsinki', 'FIN'], 'Capital of Finland', [['where', 'On Finland’s south coast, across the water from Tallinn.']], { rank: 2 });
  c('city-brussels', 'Brussels', ['Brussels', 'BEL'], 'Capital of Belgium', [['where', 'In the middle of Belgium.']], { rank: 2 });
  c('city-bucharest', 'Bucharest', ['Bucharest', 'ROU'], 'Capital of Romania', [['where', 'In southern Romania, near the Danube.']], { rank: 2 });
  c('city-milan', 'Milan', ['Milan', 'ITA'], 'City · Italy', [['where', 'In northern Italy, on the plain below the Alps.'], ['fact', 'Leonardo da Vinci painted The Last Supper there.']], { rank: 2 });
  c('city-munich', 'Munich', ['Munich', 'DEU'], 'City · Germany', [['where', 'In southern Germany, near the Alps.']], { rank: 2 });
  c('city-naples', 'Naples', ['Naples', 'ITA'], 'City · Italy', [['where', 'On a bay in southern Italy, below Mount Vesuvius.'], ['fact', 'Pizza as we know it comes from Naples.']], { rank: 2 });
  c('city-venice', 'Venice', ['Venice', 'ITA'], 'City · Italy', [['where', 'On a lagoon at the top of the Adriatic Sea.'], ['fact', 'Built on more than 100 islands; its streets are canals.']], { rank: 3 });
  c('city-florence', 'Florence', ['Florence', 'ITA'], 'City · Italy', [['where', 'In the middle of northern Italy, in Tuscany.'], ['history', 'The birthplace of the Renaissance.']], { rank: 3 });
  c('city-edinburgh', 'Edinburgh', ['Edinburgh', 'GBR'], 'Capital of Scotland', [['where', 'On the east coast of Scotland.'], ['fact', 'A castle sits on an old volcano in the middle of the city.']], { rank: 3 });
  c('city-reykjavik', 'Reykjavík', ['Reykjavík', 'ISL'], 'Capital of Iceland', [['where', 'On Iceland’s southwest coast.'], ['fact', 'The northernmost capital of a country in the world.']], { alt: ['Reykjavik'], rank: 3 });

  // ---------- topics ----------
  window.TOPICS.push(
    { id: 'eu-countries', region: 'eu', name: 'Countries', children: [
      { id: 'eu-west', name: 'Western Europe', items: ['c-GBR', 'c-IRL', 'c-FRA', 'c-ESP', 'c-PRT', 'c-BEL', 'c-NLD', 'c-LUX', 'c-MCO', 'c-AND', 'c-GIB', 'c-FRO'] },
      { id: 'eu-central', name: 'Central Europe', items: ['c-DEU', 'c-CHE', 'c-AUT', 'c-LIE', 'c-CZE', 'c-POL', 'c-SVK', 'c-HUN', 'c-SVN'] },
      { id: 'eu-north', name: 'Northern Europe', items: ['c-NOR', 'c-SWE', 'c-FIN', 'c-DNK', 'c-ISL', 'c-EST', 'c-LVA', 'c-LTU'] },
      { id: 'eu-south', name: 'Southern Europe', items: ['c-ITA', 'c-VAT', 'c-SMR', 'c-MLT', 'c-GRC'] },
      { id: 'eu-balkans', name: 'The Balkans', items: ['c-HRV', 'c-BIH', 'c-SRB', 'c-MNE', 'c-KOS', 'c-MKD', 'c-ALB', 'c-BGR', 'c-ROU'] },
      { id: 'eu-east', name: 'Eastern Europe', items: ['c-RUS', 'c-UKR', 'c-BLR', 'c-MDA'] },
    ] },
    { id: 'eu-water', region: 'eu', name: 'Seas & lakes', children: [
      { id: 'eu-seas', name: 'Oceans & seas', items: ['w-atlantic-eu', 'w-mediterranean-sea', 'w-black-sea', 'w-baltic-sea', 'w-north-sea', 'w-norwegian-sea', 'w-barents-sea', 'w-white-sea', 'w-adriatic-sea', 'w-aegean-sea', 'w-ionian-sea', 'w-tyrrhenian-sea', 'w-ligurian-sea', 'w-balearic-sea', 'w-sea-of-azov', 'w-irish-sea'] },
      { id: 'eu-straits', name: 'Bays, gulfs & straits', items: ['w-bay-of-biscay', 'w-english-channel', 'w-gulf-of-lion', 'w-gulf-of-finland', 'w-gulf-of-bothnia', 'w-gulf-of-riga', 'w-strait-of-gibraltar', 'w-bosporus', 'w-dardanelles', 'w-sea-of-marmara', 'w-skagerrak', 'w-kattegat'] },
      { id: 'eu-lakes', name: 'Lakes', items: ['l-lake-ladoga', 'l-lake-onega', 'l-lake-vanern', 'l-lake-saimaa', 'l-lake-malaren', 'l-ijsselmeer', 'l-lake-geneva', 'l-lake-constance', 'l-lake-balaton', 'l-lake-garda', 'l-lake-peipus', 'l-lake-paijanne'] },
    ] },
    { id: 'eu-rivers', region: 'eu', name: 'Rivers', children: [
      { id: 'eu-big-rivers', name: 'Great rivers', items: ['r-volga-river', 'r-danube-river', 'r-rhine-river', 'r-dnieper-river', 'r-don-river', 'r-ural-river', 'r-elbe-river', 'r-vistula-river', 'r-seine-river', 'r-loire-river', 'r-river-thames', 'r-po-river'] },
      { id: 'eu-more-rivers', name: 'More rivers', items: ['r-oder-river', 'r-rhone-river', 'r-tagus-river', 'r-ebro-river', 'r-douro-river', 'r-dniester-river', 'r-daugava-river', 'r-neva-river', 'r-garonne-river', 'r-kama-river', 'r-northern-dvina-river', 'r-pechora-river'] },
    ] },
    { id: 'eu-land', region: 'eu', name: 'Mountains & land', children: [
      { id: 'eu-ranges', name: 'Mountain ranges', items: ['g-alps', 'g-pyrenees', 'g-carpathian-mountains', 'g-ural-mountains', 'g-caucasus-mountains', 'g-apennine-mountains', 'g-scandinavian-mountains', 'g-balkan-mountains', 'g-dinaric-alps'] },
      { id: 'eu-peninsulas', name: 'Peninsulas & islands', items: ['g-scandinavian-peninsula', 'g-iberian-peninsula', 'g-balkan-peninsula', 'g-jutland', 'g-crimea', 'g-kola-peninsula', 'g-great-britain', 'g-british-isles', 'g-sicily', 'g-sardinia', 'g-corsica', 'g-crete', 'g-balearic-islands', 'g-canary-islands-eu', 'g-azores', 'g-madeira', 'g-svalbard', 'g-novaya-zemlya'] },
      { id: 'eu-wonders', name: 'Regions & wonders', items: ['g-lapland', 'g-danube-delta', 'g-volga-delta', 'g-pontic-steppe', 'g-dalmatia', 'g-white-cliffs-of-dover', 'g-north-cape', 'g-black-forest', 'g-fjords'] },
      { id: 'eu-peaks', name: 'Mountains & volcanoes', items: ['m-mount-elbrus', 'm-mont-blanc', 'm-matterhorn', 'm-mount-olympus', 'm-mount-etna', 'm-mount-vesuvius', 'm-ben-nevis', 'm-zugspitze', 'm-mulhacen', 'm-galdhøpiggen', 'm-triglav', 'm-snowdon-yr-wyddfa'] },
    ] },
    { id: 'eu-cities', region: 'eu', name: 'Cities', children: [
      { id: 'eu-cities-big', name: 'The biggest cities', items: ['city-london', 'city-paris', 'city-moscow', 'city-madrid', 'city-berlin', 'city-rome', 'city-st-petersburg', 'city-barcelona', 'city-athens', 'city-vienna', 'city-amsterdam', 'city-kyiv', 'city-warsaw', 'city-lisbon'] },
      { id: 'eu-cities-more', name: 'More capitals & famous cities', items: ['city-prague', 'city-budapest', 'city-stockholm', 'city-dublin', 'city-copenhagen', 'city-oslo', 'city-helsinki', 'city-brussels', 'city-bucharest', 'city-milan', 'city-munich', 'city-naples', 'city-venice', 'city-florence', 'city-edinburgh', 'city-reykjavik'] },
    ] },
  );
  window.PATH.push('eu-west', 'eu-central', 'eu-seas', 'eu-north', 'eu-big-rivers', 'eu-south', 'eu-ranges', 'eu-cities-big', 'eu-balkans', 'eu-east',
    'eu-peninsulas', 'eu-straits', 'eu-peaks', 'eu-lakes', 'eu-cities-more', 'eu-more-rivers', 'eu-wonders');
})();

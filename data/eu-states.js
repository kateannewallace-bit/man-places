// States and regions of Europe's big countries. The first fact, "where," is a memory hook for finding the place on the map.
// France, Spain, Italy and the UK are drawn from their regions (merged from departments, provinces and counties in the build).
(function () {
  const s = (id, name, cap, sub, facts, extra) => place('s-' + id, Object.assign({ name, kind: 'state', cap, sub, facts }, extra || {}));

  // ---------- Germany: 16 states (Länder) ----------
  const de = 'State of Germany';
  s('DE-BY', 'Bavaria', 'Munich', de, [['where', 'The big southeast state, the largest, up against Austria and the Alps.'], ['fact', 'Home of Oktoberfest and Neuschwanstein Castle, the model for Sleeping Beauty’s castle at Disneyland.']], { alt: ['Bayern'] });
  s('DE-BW', 'Baden-Württemberg', 'Stuttgart', de, [['where', 'The southwest corner, beside France and Switzerland.'], ['fact', 'Mercedes-Benz and Porsche are from here, and so is the Black Forest.']], { alt: ['Baden-Wurttemberg'] });
  s('DE-NW', 'North Rhine-Westphalia', 'Düsseldorf', de, [['where', 'In the west, on the Rhine, beside the Netherlands and Belgium.'], ['people', 'The most people of any German state, about 18 million, in cities like Cologne, Düsseldorf and Dortmund.']], { capAlt: ['Dusseldorf'] });
  s('DE-NI', 'Lower Saxony', 'Hanover', de, [['where', 'The big one in the northwest, on the North Sea, wrapped around Bremen.'], ['fact', 'Volkswagen is headquartered in Wolfsburg here.']], { alt: ['Niedersachsen'], capAlt: ['Hannover'] });
  s('DE-HE', 'Hesse', 'Wiesbaden', de, [['where', 'In the middle-west, around Frankfurt.'], ['fact', 'Frankfurt is a banking city; the European Central Bank is there.']], { alt: ['Hessen'] });
  s('DE-RP', 'Rhineland-Palatinate', 'Mainz', de, [['where', 'In the west, beside Luxembourg and France, along the Rhine.'], ['fact', 'Gutenberg printed his Bible in Mainz in the 1450s.']], { alt: ['Rheinland-Pfalz'] });
  s('DE-SL', 'Saarland', 'Saarbrücken', de, [['where', 'The tiny one tucked against France.'], ['fact', 'The smallest state that isn’t a city.']], { capAlt: ['Saarbrucken'] });
  s('DE-SH', 'Schleswig-Holstein', 'Kiel', de, [['where', 'The northern tip, below Denmark, between the North Sea and the Baltic.']]);
  s('DE-MV', 'Mecklenburg-Western Pomerania', 'Schwerin', de, [['where', 'Along the Baltic coast in the northeast.'], ['nature', 'Rügen, Germany’s biggest island, is here, with white chalk cliffs.']], { alt: ['Mecklenburg-Vorpommern'] });
  s('DE-BB', 'Brandenburg', 'Potsdam', de, [['where', 'The big ring around Berlin, in the east.'], ['name', 'Berlin’s Brandenburg Gate is named for the road that led here.']]);
  s('DE-BE', 'Berlin', 'Berlin', 'City-state of Germany', [['where', 'The island in the middle of Brandenburg.'], ['fact', 'Germany’s capital and biggest city.']]);
  s('DE-HH', 'Hamburg', 'Hamburg', 'City-state of Germany', [['where', 'A city-state in the north, on the Elbe River.'], ['fact', 'Germany’s biggest port. The hamburger may be named after it.']]);
  s('DE-HB', 'Bremen', 'Bremen', 'City-state of Germany', [['where', 'Two little pieces inside Lower Saxony: the city of Bremen and its port, Bremerhaven.'], ['fact', 'The smallest state; the Grimms’ Town Musicians of Bremen were headed there.']]);
  s('DE-SN', 'Saxony', 'Dresden', de, [['where', 'In the east, along the Czech border.'], ['history', 'Dresden was rebuilt after World War II; its domed church, the Frauenkirche, reopened in 2005.']], { alt: ['Sachsen'] });
  s('DE-ST', 'Saxony-Anhalt', 'Magdeburg', de, [['where', 'In the middle of the east, between Lower Saxony and Brandenburg.'], ['history', 'Martin Luther started the Reformation in Wittenberg here in 1517.']], { alt: ['Sachsen-Anhalt'] });
  s('DE-TH', 'Thuringia', 'Erfurt', de, [['where', 'Right in the middle of Germany, called its green heart.'], ['history', 'Bach was born here, in Eisenach.']], { alt: ['Thüringen'] });

  // ---------- France: 13 regions ----------
  const fr = 'Region of France';
  s('FR-IDF', 'Île-de-France', 'Paris', fr, [['where', 'The small one in the north-middle, around Paris.'], ['people', 'About 12 million people, nearly one in five French people.']], { alt: ['Ile-de-France', 'Paris region'] });
  s('FR-HDF', 'Hauts-de-France', 'Lille', fr, [['where', 'The top, along Belgium and the English Channel.'], ['fact', 'The Channel Tunnel to England starts at Calais here.']]);
  s('FR-NOR', 'Normandy', 'Rouen', fr, [['where', 'Along the English Channel, west of Hauts-de-France.'], ['history', 'The D-Day landings of 1944 were on its beaches. Mont-Saint-Michel sits off its coast.']], { alt: ['Normandie'] });
  s('FR-BRE', 'Brittany', 'Rennes', fr, [['where', 'The peninsula poking west into the Atlantic.'], ['lang', 'Breton, a Celtic language, is still spoken. Its closest relative is Cornish, from Cornwall across the Channel: Britons from there settled Brittany about 1,500 years ago and gave it its name.']], { alt: ['Bretagne'] });
  s('FR-PDL', 'Pays de la Loire', 'Nantes', fr, [['where', 'On the Atlantic, where the Loire River meets the sea, below Brittany.']]);
  s('FR-CVL', 'Centre-Val de Loire', 'Orléans', fr, [['where', 'The middle of France, along the Loire.'], ['history', 'Famous for its castles. Joan of Arc freed Orléans in 1429.']], { alt: ['Centre'], capAlt: ['Orleans'] });
  s('FR-GES', 'Grand Est', 'Strasbourg', fr, [['where', 'The northeast, along Belgium, Luxembourg, Germany and Switzerland.'], ['fact', 'Champagne comes from here, and the European Parliament meets in Strasbourg.']]);
  s('FR-BFC', 'Bourgogne-Franche-Comté', 'Dijon', fr, [['where', 'In the east, below Grand Est, along Switzerland.'], ['fact', 'Burgundy wine and Dijon mustard are from here.']], { alt: ['Burgundy-Franche-Comté', 'Bourgogne-Franche-Comte'] });
  s('FR-ARA', 'Auvergne-Rhône-Alpes', 'Lyon', fr, [['where', 'The southeast-middle, from the old volcanoes of Auvergne to the Alps and Mont Blanc.'], ['fact', 'Lyon is called France’s food capital.']], { alt: ['Auvergne-Rhone-Alpes'] });
  s('FR-NAQ', 'Nouvelle-Aquitaine', 'Bordeaux', fr, [['where', 'The southwest, along the Atlantic down to Spain.'], ['size', 'The biggest region in France. Bordeaux is a world-famous wine city.']], { alt: ['New Aquitaine'] });
  s('FR-OCC', 'Occitanie', 'Toulouse', fr, [['where', 'The south, along the Pyrenees and the Mediterranean.'], ['fact', 'Airbus builds airliners in Toulouse.']], { alt: ['Occitania'] });
  s('FR-PAC', 'Provence-Alpes-Côte d’Azur', 'Marseille', fr, [['where', 'The southeast corner, on the Mediterranean beside Italy.'], ['fact', 'The French Riviera and the lavender fields of Provence. Marseille was founded by Greeks 2,600 years ago.']], { alt: ['Provence', "Provence-Alpes-Cote d'Azur", 'PACA'] });
  s('FR-COR', 'Corsica', 'Ajaccio', fr, [['where', 'The island in the Mediterranean, above Sardinia.'], ['fact', 'Napoleon was born in Ajaccio.']], { alt: ['Corse'] });

  // ---------- Spain: 17 autonomous communities ----------
  const es = 'Autonomous community of Spain';
  s('ES-AN', 'Andalusia', 'Seville', es, [['where', 'The whole south of Spain, facing Africa.'], ['history', 'The Alhambra palace in Granada was built by Muslim rulers; flamenco comes from here.']], { alt: ['Andalucía', 'Andalucia'], capAlt: ['Sevilla'] });
  s('ES-CT', 'Catalonia', 'Barcelona', es, [['where', 'The northeast corner, on the Mediterranean, below the Pyrenees.'], ['lang', 'Catalan and Spanish.']], { alt: ['Cataluña', 'Catalunya'] });
  s('ES-MD', 'Community of Madrid', 'Madrid', es, [['where', 'The small triangle in the very middle.']], { alt: ['Madrid'] });
  s('ES-VC', 'Valencian Community', 'Valencia', es, [['where', 'The long strip down the Mediterranean coast, below Catalonia.'], ['fact', 'Paella comes from Valencia.']], { alt: ['Valencia'] });
  s('ES-GA', 'Galicia', 'Santiago de Compostela', es, [['where', 'The northwest corner, above Portugal.'], ['history', 'Pilgrims have walked the Camino de Santiago to its capital for over 1,000 years.']], { capAlt: ['Santiago'] });
  s('ES-CL', 'Castile and León', 'Valladolid', es, [['where', 'The big one in the north-middle.'], ['size', 'The largest community; Spain’s name for its language, castellano, comes from Castile.']], { alt: ['Castilla y León', 'Castile and Leon'] });
  s('ES-CM', 'Castile-La Mancha', 'Toledo', es, [['where', 'The big one south of Madrid.'], ['fact', 'Don Quixote fought its windmills.']], { alt: ['Castilla-La Mancha'] });
  s('ES-EX', 'Extremadura', 'Mérida', es, [['where', 'The west, along Portugal.'], ['history', 'The conquistadors Cortés and Pizarro were from here.']], { capAlt: ['Merida'] });
  s('ES-AR', 'Aragon', 'Zaragoza', es, [['where', 'Inland in the northeast, up to the Pyrenees.']], { alt: ['Aragón'] });
  s('ES-PV', 'Basque Country', 'Vitoria-Gasteiz', es, [['where', 'On the north coast, by France, at the corner of the Bay of Biscay.'], ['lang', 'Basque, a language unrelated to any other in the world.']], { alt: ['País Vasco', 'Euskadi'], capAlt: ['Vitoria'] });
  s('ES-NA', 'Navarre', 'Pamplona', es, [['where', 'In the north, along the Pyrenees, beside the Basque Country.'], ['fact', 'Pamplona’s running of the bulls is every July.']], { alt: ['Navarra'] });
  s('ES-LO', 'La Rioja', 'Logroño', es, [['where', 'The small one below the Basque Country.'], ['fact', 'Famous for Rioja wine.']], { capAlt: ['Logrono'] });
  s('ES-CB', 'Cantabria', 'Santander', es, [['where', 'On the north coast, between Asturias and the Basque Country.'], ['history', 'The Altamira cave has paintings of bison about 36,000 years old.']]);
  s('ES-AS', 'Asturias', 'Oviedo', es, [['where', 'On the north coast, west of Cantabria.']]);
  s('ES-MU', 'Murcia', 'Murcia', es, [['where', 'The southeast, on the Mediterranean, beside Andalusia.']]);
  s('ES-PM', 'Balearic Islands', 'Palma', es, [['where', 'The islands off the east coast: Mallorca, Menorca, Ibiza and Formentera.']], { alt: ['Islas Baleares'], capAlt: ['Palma de Mallorca'] });
  s('ES-CN', 'Canary Islands', 'Santa Cruz de Tenerife', es, [['where', 'Far to the south, off the coast of Morocco.'], ['gov', 'Two capitals take turns: Santa Cruz de Tenerife and Las Palmas.']], { alt: ['Canaries'], capAlt: ['Las Palmas'] });

  // ---------- Italy: 20 regions ----------
  const it = 'Region of Italy';
  s('IT-21', 'Piedmont', 'Turin', it, [['where', 'The northwest, against France and Switzerland, at the foot of the Alps.'], ['name', '“At the foot of the mountains.” Fiat cars are from Turin.']], { alt: ['Piemonte'], capAlt: ['Torino'] });
  s('IT-23', 'Aosta Valley', 'Aosta', it, [['where', 'The tiny one in the far northwest corner, under Mont Blanc and the Matterhorn.'], ['lang', 'French is official alongside Italian.']], { alt: ["Valle d'Aosta"] });
  s('IT-25', 'Lombardy', 'Milan', it, [['where', 'The north-middle, from the lakes and Alps down to the Po.'], ['people', 'The most people of any Italian region, about 10 million.']], { alt: ['Lombardia'], capAlt: ['Milano'] });
  s('IT-32', 'Trentino-Alto Adige', 'Trento', it, [['where', 'The mountains in the north, against Austria.'], ['lang', 'Many people in the north of it speak German.']], { alt: ['Trentino-South Tyrol', 'South Tyrol'] });
  s('IT-34', 'Veneto', 'Venice', it, [['where', 'The northeast, around Venice at the top of the Adriatic.']], { capAlt: ['Venezia'] });
  s('IT-36', 'Friuli-Venezia Giulia', 'Trieste', it, [['where', 'The northeast corner, against Austria and Slovenia.']]);
  s('IT-42', 'Liguria', 'Genoa', it, [['where', 'The thin curved strip of coast in the northwest, by France.'], ['fact', 'Christopher Columbus was from Genoa. Pesto was invented here.']], { capAlt: ['Genova'] });
  s('IT-45', 'Emilia-Romagna', 'Bologna', it, [['where', 'Across the north, from the Po to the Adriatic.'], ['fact', 'Parmesan cheese, prosciutto and Ferrari all come from here.']]);
  s('IT-52', 'Tuscany', 'Florence', it, [['where', 'On the west coast, at the top of Italy’s boot.'], ['fact', 'Florence, Pisa and its leaning tower, and Siena are all here.']], { alt: ['Toscana'], capAlt: ['Firenze'] });
  s('IT-55', 'Umbria', 'Perugia', it, [['where', 'The small one in the middle with no coast, called Italy’s green heart.'], ['history', 'Saint Francis was from Assisi here.']]);
  s('IT-57', 'Marche', 'Ancona', it, [['where', 'On the Adriatic side, across from Tuscany and Umbria.']], { alt: ['The Marches'] });
  s('IT-62', 'Lazio', 'Rome', it, [['where', 'On the west coast, halfway down Italy’s boot, around Rome.']], { capAlt: ['Roma'] });
  s('IT-65', 'Abruzzo', 'L’Aquila', it, [['where', 'On the Adriatic side, below Marche, with the highest Apennines.'], ['nature', 'Its national park has wolves and Marsican brown bears.']], { capAlt: ["L'Aquila"] });
  s('IT-67', 'Molise', 'Campobasso', it, [['where', 'The small one below Abruzzo, on the Adriatic.']]);
  s('IT-72', 'Campania', 'Naples', it, [['where', 'On the west coast near the ankle, around the Bay of Naples.'], ['history', 'Pompeii, buried by Vesuvius in the year 79, is here.']], { capAlt: ['Napoli'] });
  s('IT-75', 'Apulia', 'Bari', it, [['where', 'The heel of Italy’s boot, and the spur above it.'], ['fact', 'Famous for olive oil and trulli, round stone houses with cone roofs.']], { alt: ['Puglia'] });
  s('IT-77', 'Basilicata', 'Potenza', it, [['where', 'The instep of Italy’s boot, between the heel and the toe.'], ['history', 'Matera, with its ancient cave houses, may be one of the oldest places people have lived without stopping.']]);
  s('IT-78', 'Calabria', 'Catanzaro', it, [['where', 'The toe of Italy’s boot.']]);
  s('IT-82', 'Sicily', 'Palermo', it, [['where', 'The big island kicked by the toe of Italy’s boot.'], ['nature', 'Mount Etna, one of the world’s most active volcanoes, is here.']], { alt: ['Sicilia'] });
  s('IT-88', 'Sardinia', 'Cagliari', it, [['where', 'The big island west of Italy, below Corsica.'], ['history', 'Covered in nuraghi, stone towers over 3,000 years old.']], { alt: ['Sardegna'] });

  // ---------- United Kingdom: four countries ----------
  const uk = 'Country of the United Kingdom';
  s('GB-ENG', 'England', 'London', uk, [['where', 'The biggest part of Great Britain: the south and middle.'], ['people', 'About 57 million people, most of the UK.']]);
  s('GB-SCT', 'Scotland', 'Edinburgh', uk, [['where', 'The top of Great Britain, with hundreds of islands.'], ['nature', 'The Highlands, Loch Ness and Ben Nevis are here.']]);
  s('GB-WLS', 'Wales', 'Cardiff', uk, [['where', 'The bulge on the west side of Great Britain, facing Ireland.'], ['lang', 'Welsh, a Celtic language, is spoken by about a quarter of the people.'], ['fact', 'A red dragon is on its flag.']]);
  s('GB-NIR', 'Northern Ireland', 'Belfast', uk, [['where', 'The northeast corner of the island of Ireland.'], ['history', 'The Titanic was built in Belfast. Its Giant’s Causeway is made of tens of thousands of six-sided stone columns.']]);

  // ---------- Poland: 16 provinces (voivodeships) ----------
  const pl = 'Province of Poland';
  s('PL-MZ', 'Masovian', 'Warsaw', pl, [['where', 'The big one in the east-middle, around Warsaw.']], { alt: ['Masovia', 'Mazowieckie'] });
  s('PL-MA', 'Lesser Poland', 'Kraków', pl, [['where', 'In the south, against Slovakia and the Tatra Mountains.'], ['history', 'Kraków was Poland’s royal capital for centuries; its salt mine has chapels carved from salt.']], { alt: ['Małopolskie', 'Malopolska'], capAlt: ['Krakow', 'Cracow'] });
  s('PL-SL', 'Silesian', 'Katowice', pl, [['where', 'In the south, against Czechia, west of Lesser Poland.'], ['fact', 'Poland’s coal-mining and factory heartland.']], { alt: ['Silesia', 'Śląskie'] });
  s('PL-DS', 'Lower Silesian', 'Wrocław', pl, [['where', 'The southwest corner, against Germany and Czechia.'], ['fact', 'Wrocław has hundreds of little dwarf statues all over town.']], { alt: ['Lower Silesia', 'Dolnośląskie'], capAlt: ['Wroclaw'] });
  s('PL-OP', 'Opole', 'Opole', pl, [['where', 'The small one in the south, between Lower Silesian and Silesian.']], { alt: ['Opolskie'] });
  s('PL-WP', 'Greater Poland', 'Poznań', pl, [['where', 'The big one in the west-middle.'], ['history', 'The first Polish kingdom began here more than 1,000 years ago.']], { alt: ['Wielkopolskie'], capAlt: ['Poznan'] });
  s('PL-LB', 'Lubusz', 'Gorzów Wielkopolski', pl, [['where', 'In the west, against Germany, between West Pomeranian and Lower Silesian.'], ['gov', 'It splits its government between two cities, Gorzów and Zielona Góra.']], { alt: ['Lubuskie'], capAlt: ['Zielona Góra', 'Gorzow Wielkopolski'] });
  s('PL-ZP', 'West Pomeranian', 'Szczecin', pl, [['where', 'The northwest corner, on the Baltic, against Germany.']], { alt: ['Zachodniopomorskie'] });
  s('PL-PM', 'Pomeranian', 'Gdańsk', pl, [['where', 'On the Baltic coast in the middle of the north.'], ['history', 'World War II began at Gdańsk in 1939, and the Solidarity movement began in its shipyard in 1980.']], { alt: ['Pomorskie', 'Pomerania'], capAlt: ['Gdansk'] });
  s('PL-KP', 'Kuyavian-Pomeranian', 'Bydgoszcz', pl, [['where', 'In the north-middle, below Pomeranian.'], ['history', 'Copernicus, who showed that the Earth goes around the Sun, was born in Toruń here.']], { alt: ['Kujawsko-Pomorskie'], capAlt: ['Toruń', 'Torun'] });
  s('PL-WN', 'Warmian-Masurian', 'Olsztyn', pl, [['where', 'The northeast, against Russia’s Kaliningrad.'], ['nature', 'The land of a thousand lakes.']], { alt: ['Warmia-Masuria', 'Warmińsko-Mazurskie'] });
  s('PL-PD', 'Podlaskie', 'Białystok', pl, [['where', 'The northeast corner, against Lithuania and Belarus.'], ['nature', 'European bison roam its Białowieża Forest.']], { alt: ['Podlachia'], capAlt: ['Bialystok'] });
  s('PL-LD', 'Łódź', 'Łódź', pl, [['where', 'Right in the middle of Poland.']], { alt: ['Lodz', 'Łódzkie'], capAlt: ['Lodz'] });
  s('PL-SK', 'Świętokrzyskie', 'Kielce', pl, [['where', 'In the south-middle, above Lesser Poland.'], ['name', '“Holy Cross,” after its mountains.']], { alt: ['Holy Cross', 'Swietokrzyskie'] });
  s('PL-LU', 'Lublin', 'Lublin', pl, [['where', 'The east, against Ukraine and Belarus.']], { alt: ['Lubelskie'] });
  s('PL-PK', 'Subcarpathian', 'Rzeszów', pl, [['where', 'The southeast corner, against Slovakia and Ukraine.']], { alt: ['Podkarpackie'], capAlt: ['Rzeszow'] });

  // ---------- Ukraine: 24 regions (oblasts), Crimea, Kyiv and Sevastopol ----------
  const ua = 'Region of Ukraine';
  s('UA-30', 'Kyiv City', 'Kyiv', 'Capital city of Ukraine', [['where', 'A small island inside Kyiv Oblast, on the Dnieper.']], { alt: ['Kiev City'] });
  s('UA-32', 'Kyiv Oblast', 'Kyiv', ua, [['where', 'The ring around Kyiv, in the north-middle.']], { alt: ['Kiev Oblast'] });
  s('UA-74', 'Chernihiv', 'Chernihiv', ua, [['where', 'The north, against Belarus and Russia, east of the Dnieper.']]);
  s('UA-59', 'Sumy', 'Sumy', ua, [['where', 'The northeast, against Russia.']]);
  s('UA-63', 'Kharkiv', 'Kharkiv', ua, [['where', 'The northeast, against Russia.'], ['fact', 'Kharkiv is Ukraine’s second-biggest city.']]);
  s('UA-09', 'Luhansk', 'Luhansk', ua, [['where', 'The far eastern corner.'], ['history', 'Russia has occupied most of it, part since 2014 and most of the rest since 2022.']]);
  s('UA-14', 'Donetsk', 'Donetsk', ua, [['where', 'The east, below Luhansk, reaching the Sea of Azov.'], ['history', 'Russia has occupied much of it, part since 2014.']]);
  s('UA-23', 'Zaporizhzhia', 'Zaporizhzhia', ua, [['where', 'The southeast, on the Sea of Azov.'], ['history', 'Russia has occupied its southern part since 2022, including Europe’s largest nuclear power plant.']], { alt: ['Zaporizhzhya'] });
  s('UA-12', 'Dnipropetrovsk', 'Dnipro', ua, [['where', 'The big one in the southeast-middle, on the Dnieper.']]);
  s('UA-53', 'Poltava', 'Poltava', ua, [['where', 'In the middle, east of the Dnieper.']]);
  s('UA-71', 'Cherkasy', 'Cherkasy', ua, [['where', 'In the middle, straddling the Dnieper.']]);
  s('UA-35', 'Kirovohrad', 'Kropyvnytskyi', ua, [['where', 'Right in the middle of Ukraine.']]);
  s('UA-48', 'Mykolaiv', 'Mykolaiv', ua, [['where', 'The south, on the Black Sea, between Odesa and Kherson.']]);
  s('UA-65', 'Kherson', 'Kherson', ua, [['where', 'The south, just above Crimea, where the Dnieper meets the sea.'], ['history', 'Russia has occupied the part across the Dnieper since 2022.']]);
  s('UA-51', 'Odesa', 'Odesa', ua, [['where', 'The long southwest strip on the Black Sea, against Moldova.'], ['fact', 'Odesa is Ukraine’s biggest port.']], { alt: ['Odessa'] });
  s('UA-05', 'Vinnytsia', 'Vinnytsia', ua, [['where', 'The west-middle, against Moldova.']], { alt: ['Vinnytsya'] });
  s('UA-68', 'Khmelnytskyi', 'Khmelnytskyi', ua, [['where', 'The west-middle, between Ternopil and Vinnytsia.']]);
  s('UA-18', 'Zhytomyr', 'Zhytomyr', ua, [['where', 'The north, west of Kyiv Oblast, against Belarus.']]);
  s('UA-56', 'Rivne', 'Rivne', ua, [['where', 'The northwest, against Belarus.']]);
  s('UA-07', 'Volyn', 'Lutsk', ua, [['where', 'The northwest corner, against Poland and Belarus.']]);
  s('UA-46', 'Lviv', 'Lviv', ua, [['where', 'The west, against Poland.'], ['fact', 'Lviv’s old town is famous for its coffeehouses.']]);
  s('UA-61', 'Ternopil', 'Ternopil', ua, [['where', 'The west, between Lviv and Khmelnytskyi.']]);
  s('UA-26', 'Ivano-Frankivsk', 'Ivano-Frankivsk', ua, [['where', 'The southwest, in the Carpathian Mountains.']]);
  s('UA-21', 'Zakarpattia', 'Uzhhorod', ua, [['where', 'The far west, on the other side of the Carpathians, against Slovakia, Hungary and Romania.']], { alt: ['Transcarpathia'] });
  s('UA-77', 'Chernivtsi', 'Chernivtsi', ua, [['where', 'The small one in the southwest, against Romania.']]);
  s('UA-43', 'Crimea', 'Simferopol', 'Autonomous republic of Ukraine', [['where', 'The diamond-shaped peninsula in the Black Sea.'], ['history', 'Occupied by Russia since 2014. The United States and most countries count it as part of Ukraine.']], { alt: ['Autonomous Republic of Crimea'] });
  s('UA-40', 'Sevastopol', 'Sevastopol', 'City of Ukraine', [['where', 'The southwest tip of Crimea.'], ['fact', 'A naval port since the 1700s; occupied by Russia since 2014.']]);

  window.TOPICS.push(
    { id: 'de-states', hard: true, region: 'eu', name: 'Germany', children: [
      { id: 'de-north', name: 'The north', items: ['s-DE-SH', 's-DE-HH', 's-DE-HB', 's-DE-NI', 's-DE-MV', 's-DE-BB', 's-DE-BE', 's-DE-ST'] },
      { id: 'de-south', name: 'The west & south', items: ['s-DE-NW', 's-DE-HE', 's-DE-RP', 's-DE-SL', 's-DE-BW', 's-DE-BY', 's-DE-TH', 's-DE-SN'] },
    ] },
    { id: 'fr-regions', hard: true, region: 'eu', name: 'France', items: ['s-FR-IDF', 's-FR-HDF', 's-FR-NOR', 's-FR-BRE', 's-FR-PDL', 's-FR-CVL', 's-FR-GES', 's-FR-BFC', 's-FR-ARA', 's-FR-NAQ', 's-FR-OCC', 's-FR-PAC', 's-FR-COR'] },
    { id: 'es-communities', hard: true, region: 'eu', name: 'Spain', children: [
      { id: 'es-north', name: 'The north', items: ['s-ES-GA', 's-ES-AS', 's-ES-CB', 's-ES-PV', 's-ES-NA', 's-ES-LO', 's-ES-AR', 's-ES-CT', 's-ES-CL'] },
      { id: 'es-south', name: 'The middle, south & islands', items: ['s-ES-MD', 's-ES-CM', 's-ES-EX', 's-ES-VC', 's-ES-MU', 's-ES-AN', 's-ES-PM', 's-ES-CN'] },
    ] },
    { id: 'it-regions', hard: true, region: 'eu', name: 'Italy', children: [
      { id: 'it-north', name: 'The north', items: ['s-IT-21', 's-IT-23', 's-IT-25', 's-IT-32', 's-IT-34', 's-IT-36', 's-IT-42', 's-IT-45'] },
      { id: 'it-south', name: 'The middle, south & islands', items: ['s-IT-52', 's-IT-55', 's-IT-57', 's-IT-62', 's-IT-65', 's-IT-67', 's-IT-72', 's-IT-75', 's-IT-77', 's-IT-78', 's-IT-82', 's-IT-88'] },
    ] },
    { id: 'uk-nations', hard: true, region: 'eu', name: 'United Kingdom', items: ['s-GB-ENG', 's-GB-SCT', 's-GB-WLS', 's-GB-NIR'] },
    { id: 'pl-provinces', hard: true, region: 'eu', name: 'Poland', items: ['s-PL-MZ', 's-PL-MA', 's-PL-SL', 's-PL-DS', 's-PL-OP', 's-PL-WP', 's-PL-LB', 's-PL-ZP', 's-PL-PM', 's-PL-KP', 's-PL-WN', 's-PL-PD', 's-PL-LD', 's-PL-SK', 's-PL-LU', 's-PL-PK'] },
    { id: 'ua-regions', hard: true, region: 'eu', name: 'Ukraine', children: [
      { id: 'ua-west', name: 'The west & north', items: ['s-UA-30', 's-UA-32', 's-UA-74', 's-UA-18', 's-UA-56', 's-UA-07', 's-UA-46', 's-UA-61', 's-UA-26', 's-UA-21', 's-UA-77', 's-UA-68', 's-UA-05'] },
      { id: 'ua-east', name: 'The east, south & Crimea', items: ['s-UA-59', 's-UA-63', 's-UA-09', 's-UA-14', 's-UA-23', 's-UA-12', 's-UA-53', 's-UA-71', 's-UA-35', 's-UA-48', 's-UA-65', 's-UA-51', 's-UA-43', 's-UA-40'] },
    ] },
  );
  window.PATH.push('uk-nations', 'fr-regions', 'de-north', 'de-south', 'it-north', 'es-north', 'it-south', 'es-south', 'pl-provinces', 'ua-west', 'ua-east');
})();

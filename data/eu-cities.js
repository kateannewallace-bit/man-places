// More European cities: the capitals the first list left out, and the big or famous cities of each country.
// at: [name in the map data, country code]. The first fact, "where," is a memory hook for the map.
(function () {
  const c = (id, name, at, sub, facts, extra) => place('city-' + id, Object.assign({ name, at, kind: 'city', sub, facts }, extra || {}));

  // ---------- capitals ----------
  c('minsk', 'Minsk', ['Minsk', 'BLR'], 'Capital of Belarus', [['where', 'In the middle of Belarus.'], ['history', 'Almost completely rebuilt after World War II, with very wide avenues.']]);
  c('sofia', 'Sofia', ['Sofia', 'BGR'], 'Capital of Bulgaria', [['where', 'In western Bulgaria, at the foot of Mount Vitosha.'], ['history', 'People have lived here for about 7,000 years.']]);
  c('belgrade', 'Belgrade', ['Belgrade', 'SRB'], 'Capital of Serbia', [['where', 'Where the Sava River flows into the Danube.'], ['name', '“White city,” for its white stone fortress.']]);
  c('tirana', 'Tirana', ['Tirana', 'ALB'], 'Capital of Albania', [['where', 'In the middle of Albania, inland from the Adriatic.'], ['fact', 'Its gray communist-era buildings were painted bright colors in the 2000s.']]);
  c('riga', 'Riga', ['Riga', 'LVA'], 'Capital of Latvia', [['where', 'At the bottom of the Gulf of Riga, on the Baltic.'], ['fact', 'Famous for its fancy art nouveau buildings, about a third of the city center.']]);
  c('zagreb', 'Zagreb', ['Zagreb', 'HRV'], 'Capital of Croatia', [['where', 'In northern Croatia, near Slovenia.'], ['fact', 'Home of the Museum of Broken Relationships.']]);
  c('sarajevo', 'Sarajevo', ['Sarajevo', 'BIH'], 'Capital of Bosnia and Herzegovina', [['where', 'In a valley in the middle of Bosnia, ringed by mountains.'], ['history', 'The shooting of Archduke Franz Ferdinand here in 1914 set off World War I.']]);
  c('chisinau', 'Chișinău', ['Chișinău', 'MDA'], 'Capital of Moldova', [['where', 'In the middle of Moldova.']], { alt: ['Chisinau', 'Kishinev'] });
  c('vilnius', 'Vilnius', ['Vilnius', 'LTU'], 'Capital of Lithuania', [['where', 'In southeast Lithuania, near Belarus.'], ['fact', 'Its neighborhood of Užupis declared itself a joke “republic,” with its own constitution.']]);
  c('skopje', 'Skopje', ['Skopje', 'MKD'], 'Capital of North Macedonia', [['where', 'In northern North Macedonia.'], ['history', 'Mother Teresa was born here in 1910.']]);
  c('pristina', 'Pristina', ['Pristina', 'KOS'], 'Capital of Kosovo', [['where', 'In northeast Kosovo.']], { alt: ['Prishtina', 'Priština'] });
  c('bratislava', 'Bratislava', ['Bratislava', 'SVK'], 'Capital of Slovakia', [['where', 'On the Danube, right at the corner where Austria and Hungary meet Slovakia.'], ['fact', 'The only capital that borders two other countries.']]);
  c('tallinn', 'Tallinn', ['Tallinn', 'EST'], 'Capital of Estonia', [['where', 'On Estonia’s north coast, across the water from Helsinki.'], ['fact', 'Its walled old town is one of the best-kept medieval towns in Europe.']]);
  c('valletta', 'Valletta', ['Valletta', 'MLT'], 'Capital of Malta', [['where', 'On the island of Malta, south of Sicily.'], ['size', 'The smallest capital in the European Union, less than 1 km² (a third of a square mile).']]);
  c('ljubljana', 'Ljubljana', ['Ljubljana', 'SVN'], 'Capital of Slovenia', [['where', 'In the middle of Slovenia.'], ['fact', 'A dragon is its symbol, and dragon statues guard one of its bridges.']]);
  c('bern', 'Bern', ['Bern', 'CHE'], 'Capital of Switzerland', [['where', 'In western Switzerland, in a loop of the Aare River.'], ['history', 'Einstein worked out his theory of relativity while living here.']], { alt: ['Berne'] });
  c('podgorica', 'Podgorica', ['Podgorica', 'MNE'], 'Capital of Montenegro', [['where', 'In southern Montenegro, near Albania.']]);
  c('luxembourg-city', 'Luxembourg', ['Luxembourg', 'LUX'], 'Capital of Luxembourg', [['where', 'In the middle of tiny Luxembourg.'], ['fact', 'Built on cliffs over two river gorges.']], { alt: ['Luxembourg City'] });

  // ---------- Germany ----------
  const de = 'City · Germany';
  c('hamburg', 'Hamburg', ['Hamburg', 'DEU'], de, [['where', 'In northern Germany, on the Elbe River.'], ['fact', 'Germany’s second-biggest city and biggest port, with more bridges than Venice.']]);
  c('frankfurt', 'Frankfurt', ['Frankfurt', 'DEU'], de, [['where', 'In western Germany, on the Main River.'], ['fact', 'Germany’s banking city; the European Central Bank, which runs the euro, is here.']]);
  c('cologne', 'Cologne', ['Cologne', 'DEU'], de, [['where', 'On the Rhine in western Germany.'], ['fact', 'Its giant cathedral took over 600 years to finish.']], { alt: ['Köln'] });
  c('stuttgart', 'Stuttgart', ['Stuttgart', 'DEU'], de, [['where', 'In southwest Germany.'], ['fact', 'Mercedes-Benz and Porsche are based here.']]);
  c('dusseldorf', 'Düsseldorf', ['Düsseldorf', 'DEU'], de, [['where', 'On the Rhine, just north of Cologne.']], { alt: ['Dusseldorf'] });
  c('dresden', 'Dresden', ['Dresden', 'DEU'], de, [['where', 'In eastern Germany, on the Elbe, near Czechia.']]);
  c('leipzig', 'Leipzig', ['Leipzig', 'DEU'], de, [['where', 'In eastern Germany, west of Dresden.'], ['history', 'Bach led the choir of its St. Thomas Church for 27 years. Its 1989 protests helped bring down the Berlin Wall.']]);
  c('nuremberg', 'Nuremberg', ['Nürnberg', 'DEU'], de, [['where', 'In northern Bavaria.'], ['fact', 'Famous for toys and gingerbread, and for its Christmas market.']], { alt: ['Nürnberg', 'Nurnberg'] });

  // ---------- United Kingdom and Ireland ----------
  const uk = 'City · United Kingdom';
  c('birmingham-uk', 'Birmingham', ['Birmingham', 'GBR'], uk, [['where', 'In the middle of England.'], ['fact', 'England’s second-biggest city. It has more miles of canals than Venice.']]);
  c('manchester-uk', 'Manchester', ['Manchester', 'GBR'], uk, [['where', 'In northwest England.'], ['history', 'The world’s first industrial city: cotton mills made it boom in the 1800s.']]);
  c('liverpool', 'Liverpool', ['Liverpool', 'GBR'], uk, [['where', 'On England’s northwest coast, at the mouth of the Mersey.'], ['fact', 'Home of the Beatles.']]);
  c('leeds', 'Leeds', ['Leeds', 'GBR'], uk, [['where', 'In northern England, in Yorkshire.']]);
  c('bristol', 'Bristol', ['Bristol', 'GBR'], uk, [['where', 'In southwest England, near Wales.']]);
  c('glasgow', 'Glasgow', ['Glasgow', 'GBR'], uk, [['where', 'In western Scotland, on the River Clyde.'], ['people', 'Scotland’s biggest city.']]);
  c('cardiff', 'Cardiff', ['Cardiff', 'GBR'], 'Capital of Wales', [['where', 'On the south coast of Wales.']]);
  c('belfast', 'Belfast', ['Belfast', 'GBR'], 'Capital of Northern Ireland', [['where', 'On Northern Ireland’s east coast.'], ['history', 'The Titanic was built here.']]);

  // ---------- France ----------
  const fr = 'City · France';
  c('lyon', 'Lyon', ['Lyon', 'FRA'], fr, [['where', 'In eastern France, where the Rhône and Saône meet.'], ['fact', 'Called France’s food capital. Movies were invented here by the Lumière brothers in 1895.']]);
  c('marseille', 'Marseille', ['Marseille', 'FRA'], fr, [['where', 'On France’s Mediterranean coast.'], ['history', 'France’s oldest city, founded by Greek sailors about 600 BCE.']], { alt: ['Marseilles'] });
  c('toulouse', 'Toulouse', ['Toulouse', 'FRA'], fr, [['where', 'In southwest France.'], ['fact', 'Airbus builds airliners here.']]);
  c('nice', 'Nice', ['Nice', 'FRA'], fr, [['where', 'On the French Riviera, near Italy and Monaco.']]);
  c('bordeaux', 'Bordeaux', ['Bordeaux', 'FRA'], fr, [['where', 'In southwest France, near the Atlantic.'], ['fact', 'One of the world’s most famous wine regions surrounds it.']]);
  c('strasbourg', 'Strasbourg', ['Strasbourg', 'FRA'], fr, [['where', 'On the Rhine, on France’s border with Germany.'], ['fact', 'The European Parliament meets here.']]);
  c('lille', 'Lille', ['Lille', 'FRA'], fr, [['where', 'In northern France, by Belgium.']]);
  c('nantes', 'Nantes', ['Nantes', 'FRA'], fr, [['where', 'In western France, on the Loire near the Atlantic.'], ['history', 'Jules Verne, who wrote Twenty Thousand Leagues Under the Seas, was born here.']]);

  // ---------- Spain and Portugal ----------
  c('seville', 'Seville', ['Seville', 'ESP'], 'City · Spain', [['where', 'In southern Spain, on the Guadalquivir River.'], ['history', 'For a time it was the only port allowed to trade with Spain’s colonies in the Americas.']], { alt: ['Sevilla'] });
  c('valencia-es', 'Valencia', ['Valencia', 'ESP'], 'City · Spain', [['where', 'On Spain’s Mediterranean coast, south of Barcelona.'], ['fact', 'Paella comes from here.']]);
  c('bilbao', 'Bilbao', ['Bilbao', 'ESP'], 'City · Spain', [['where', 'On Spain’s north coast, in the Basque Country.'], ['fact', 'Its Guggenheim Museum is covered in shining titanium curves.']]);
  c('malaga', 'Málaga', ['Málaga', 'ESP'], 'City · Spain', [['where', 'On Spain’s south coast.'], ['history', 'Picasso was born here.']], { alt: ['Malaga'] });
  c('zaragoza', 'Zaragoza', ['Zaragoza', 'ESP'], 'City · Spain', [['where', 'In northeast Spain, halfway between Madrid and Barcelona.']]);
  c('porto', 'Porto', ['Porto', 'PRT'], 'City · Portugal', [['where', 'In northern Portugal, at the mouth of the Douro River.'], ['name', 'Port wine is named for it, and so is Portugal itself.']], { alt: ['Oporto'] });

  // ---------- Italy ----------
  const it = 'City · Italy';
  c('turin', 'Turin', ['Turin', 'ITA'], it, [['where', 'In northwest Italy, at the foot of the Alps.'], ['fact', 'Fiat cars are made here.']], { alt: ['Torino'] });
  c('genoa', 'Genoa', ['Genoa', 'ITA'], it, [['where', 'On Italy’s northwest coast.'], ['history', 'Christopher Columbus was born here.']], { alt: ['Genova'] });
  c('bologna', 'Bologna', ['Bologna', 'ITA'], it, [['where', 'In northern Italy, between Florence and the Po.'], ['history', 'Its university, founded in 1088, is the oldest in the world still running.']]);
  c('palermo', 'Palermo', ['Palermo', 'ITA'], it, [['where', 'On the north coast of Sicily.']]);
  c('bari', 'Bari', ['Bari', 'ITA'], it, [['where', 'On the Adriatic, at the top of the heel of Italy’s boot.'], ['history', 'The bones of Saint Nicholas, the original Santa Claus, are kept here.']]);

  // ---------- the rest ----------
  c('rotterdam', 'Rotterdam', ['Rotterdam', 'NLD'], 'City · Netherlands', [['where', 'In the western Netherlands, where the Rhine reaches the sea.'], ['fact', 'Europe’s biggest port.']]);
  c('the-hague', 'The Hague', ['The Hague', 'NLD'], 'City · Netherlands', [['where', 'On the Dutch coast, near Rotterdam.'], ['gov', 'The Dutch government and the UN’s International Court of Justice are here, though Amsterdam is the capital.']], { alt: ['Den Haag'] });
  c('antwerp', 'Antwerp', ['Antwerpen', 'BEL'], 'City · Belgium', [['where', 'In northern Belgium, near the Netherlands.'], ['fact', 'Most of the world’s rough diamonds are traded here.']], { alt: ['Antwerpen'] });
  c('geneva', 'Geneva', ['Geneva', 'CHE'], 'City · Switzerland', [['where', 'At the tip of Lake Geneva, almost surrounded by France.'], ['fact', 'Home of the Red Cross and many UN offices.']], { alt: ['Genève'] });
  c('zurich', 'Zürich', ['Zürich', 'CHE'], 'City · Switzerland', [['where', 'In northern Switzerland, on Lake Zürich.'], ['people', 'Switzerland’s biggest city.']], { alt: ['Zurich'] });
  c('gothenburg', 'Gothenburg', ['Göteborg', 'SWE'], 'City · Sweden', [['where', 'On Sweden’s west coast, facing Denmark.'], ['fact', 'Volvo cars come from here.']], { alt: ['Göteborg'] });
  c('thessaloniki', 'Thessaloniki', ['Thessaloniki', 'GRC'], 'City · Greece', [['where', 'In northern Greece, on the Aegean.'], ['people', 'Greece’s second city.']]);
  c('krakow', 'Kraków', ['Kraków', 'POL'], 'City · Poland', [['where', 'In southern Poland.'], ['history', 'Poland’s royal capital until 1596; its old town still has its medieval street plan.']], { alt: ['Krakow', 'Cracow'] });
  c('gdansk', 'Gdańsk', ['Gdańsk', 'POL'], 'City · Poland', [['where', 'On Poland’s Baltic coast.'], ['history', 'World War II began here in 1939.']], { alt: ['Gdansk'] });
  c('wroclaw', 'Wrocław', ['Wrocław', 'POL'], 'City · Poland', [['where', 'In southwest Poland, on the Oder River.']], { alt: ['Wroclaw'] });
  c('lodz', 'Łódź', ['Łódź', 'POL'], 'City · Poland', [['where', 'In the middle of Poland.'], ['name', 'Said roughly “wootch.” It means “boat.”']], { alt: ['Lodz'] });
  c('kharkiv', 'Kharkiv', ['Kharkiv', 'UKR'], 'City · Ukraine', [['where', 'In northeast Ukraine, near Russia.'], ['people', 'Ukraine’s second-biggest city.']]);
  c('odesa', 'Odesa', ['Odessa', 'UKR'], 'City · Ukraine', [['where', 'On Ukraine’s Black Sea coast.'], ['fact', 'Its Potemkin Stairs run down to the harbor.']], { alt: ['Odessa'] });
  c('lviv', 'Lviv', ['Lviv', 'UKR'], 'City · Ukraine', [['where', 'In western Ukraine, near Poland.']]);
  c('kazan', 'Kazan', ['Kazan', 'RUS'], 'City · Russia', [['where', 'On the Volga, east of Moscow.'], ['fact', 'Capital of Tatarstan; its fortress has a mosque and a cathedral side by side.']]);
  c('nizhny-novgorod', 'Nizhny Novgorod', ['Nizhny Novgorod', 'RUS'], 'City · Russia', [['where', 'Where the Oka River meets the Volga, east of Moscow.']]);
  c('volgograd', 'Volgograd', ['Volgograd', 'RUS'], 'City · Russia', [['where', 'On the lower Volga, in southern Russia.'], ['history', 'As Stalingrad, it was the site of the biggest battle of World War II, 1942–43.']], { alt: ['Stalingrad'] });
  c('kaliningrad', 'Kaliningrad', ['Kaliningrad', 'RUS'], 'City · Russia', [['where', 'In Russia’s small piece of land between Poland and Lithuania.'], ['history', 'Once the German city of Königsberg.']]);

  const T = window.TOPICS.find(t => t.id === 'eu-cities');
  T.children.push(
    { id: 'eu-capitals-more', name: 'Every capital', items: ['city-minsk', 'city-sofia', 'city-belgrade', 'city-tirana', 'city-riga', 'city-zagreb', 'city-sarajevo', 'city-chisinau', 'city-vilnius', 'city-skopje', 'city-pristina', 'city-bratislava', 'city-tallinn', 'city-valletta', 'city-ljubljana', 'city-bern', 'city-podgorica', 'city-luxembourg-city'] },
    { id: 'eu-cities-west', name: 'Big cities of the west', items: ['city-hamburg', 'city-frankfurt', 'city-cologne', 'city-stuttgart', 'city-dusseldorf', 'city-dresden', 'city-leipzig', 'city-nuremberg', 'city-birmingham-uk', 'city-manchester-uk', 'city-liverpool', 'city-leeds', 'city-bristol', 'city-glasgow', 'city-cardiff', 'city-belfast', 'city-rotterdam', 'city-the-hague', 'city-antwerp', 'city-geneva', 'city-zurich', 'city-gothenburg'] },
    { id: 'eu-cities-south', name: 'Big cities of the south', items: ['city-lyon', 'city-marseille', 'city-toulouse', 'city-nice', 'city-bordeaux', 'city-strasbourg', 'city-lille', 'city-nantes', 'city-seville', 'city-valencia-es', 'city-bilbao', 'city-malaga', 'city-zaragoza', 'city-porto', 'city-turin', 'city-genoa', 'city-bologna', 'city-palermo', 'city-bari', 'city-thessaloniki'] },
    { id: 'eu-cities-east', name: 'Big cities of the east', items: ['city-krakow', 'city-gdansk', 'city-wroclaw', 'city-lodz', 'city-kharkiv', 'city-odesa', 'city-lviv', 'city-kazan', 'city-nizhny-novgorod', 'city-volgograd', 'city-kaliningrad'] },
  );
  window.PATH.push('eu-capitals-more', 'eu-cities-west', 'eu-cities-south', 'eu-cities-east');
})();

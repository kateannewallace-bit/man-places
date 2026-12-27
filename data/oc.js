// Oceania: Australia, New Zealand, New Guinea and the Pacific islands, out to Hawaii and Easter Island.
// The first fact, "where," is a memory hook for finding the place on the map.
// The map is centered near Fiji: Australia on the left, New Zealand below the middle, Hawaii top right, Easter Island far right.
(function () {
  const C = (a3, name, cap, facts, extra) => place('c-' + a3, Object.assign({ name, kind: 'country', sub: 'Country', cap, facts }, extra || {}));
  const p = (id, name, sub, facts, extra) => place(id, Object.assign({ name, sub, facts }, extra || {}));
  const c = (id, name, at, sub, facts, extra) => place(id, Object.assign({ name, at, kind: 'city', sub, facts }, extra || {}));
  const s = (id, name, cap, sub, facts, extra) => place('s-' + id, Object.assign({ name, kind: 'state', cap, sub, facts }, extra || {}));
  const TOM = 'Part of the French DOM-TOM, on the TOM side: French land with French citizens, but with its own local government and rules.';

  // ---------- countries ----------
  C('AUS', 'Australia', 'Canberra', [
    ['where', 'The giant one on the left: a whole continent that is also one country.'],
    ['nature', 'Kangaroos, koalas, wombats and platypuses live nowhere else in the wild.'],
    ['people', 'Most of its 27 million people live near the coast, mostly in the southeast. The middle, the Outback, is nearly empty.'],
    ['history', 'Aboriginal and Torres Strait Islander peoples have lived there for at least 50,000 years, one of the oldest living cultures on Earth.'],
  ]);
  C('NZL', 'New Zealand', 'Wellington', [
    ['where', 'Two long islands, North and South, below the middle of the map, southeast of Australia.'],
    ['name', 'Named by Dutch mapmakers after Zeeland in the Netherlands. Its Māori name is Aotearoa.'],
    ['history', 'Māori voyagers from Polynesia arrived about 700 years ago, among the last people anywhere to settle a big land.'],
    ['nature', 'Before people came, birds ruled: no land mammals but bats. The kiwi can’t fly.'],
  ], { alt: ['Aotearoa'] });
  C('PNG', 'Papua New Guinea', 'Port Moresby', [
    ['where', 'The eastern half of the big island of New Guinea, just above Australia, plus the islands to its east.'],
    ['lang', 'About 840 languages, more than any other country on Earth.'],
    ['nature', 'Home of birds-of-paradise, with wild feathers and dances.'],
  ]);
  C('FJI', 'Fiji', 'Suva', [
    ['where', 'The island group in the middle of the map, east of Vanuatu.'],
    ['fact', 'About 330 islands; people live on about 110 of them.'],
    ['nature', 'The 180° line runs through it. Fiji bends its time zone so the whole country has the same date.'],
  ]);
  C('SLB', 'Solomon Islands', 'Honiara', [
    ['where', 'The double chain of islands east of Papua New Guinea.'],
    ['history', 'The Battle of Guadalcanal, a turning point of World War II in the Pacific, was fought here in 1942–43.'],
  ], { alt: ['Solomons'] });
  C('VUT', 'Vanuatu', 'Port Vila', [
    ['where', 'The Y-shaped chain of islands between the Solomons and New Caledonia.'],
    ['fact', 'Land diving on Pentecost Island, jumping from towers with vines tied to the ankles, inspired bungee jumping.'],
  ]);
  C('NCL', 'New Caledonia', 'Nouméa', [
    ['where', 'The long thin island east of Australia, below Vanuatu.'],
    ['belongs', 'A French territory with its own special status. ' + TOM],
    ['nature', 'It sits inside one of the world’s biggest lagoons, ringed by a coral reef.'],
  ], { sub: 'French territory', capAlt: ['Noumea'] });
  C('PYF', 'French Polynesia', 'Papeete', [
    ['where', 'The wide scatter of islands in the middle of the Polynesian Triangle, east of the Cook Islands.'],
    ['belongs', 'An overseas collectivity of France. ' + TOM],
    ['fact', 'Its 121 islands and atolls stretch more than 2,000 km (1,200 miles) across the South Pacific. Tahiti and Bora Bora are here.'],
  ], { sub: 'French overseas collectivity' });
  C('WSM', 'Samoa', 'Apia', [
    ['where', 'The two big western islands of the Samoan chain, northeast of Fiji.'],
    ['fact', 'In 2011 it jumped across the International Date Line and skipped December 30 entirely.'],
  ]);
  C('ASM', 'American Samoa', 'Pago Pago', [
    ['where', 'The eastern islands of the Samoan chain, next to Samoa.'],
    ['belongs', 'A territory of the United States.'],
    ['fact', 'The southernmost land of the United States.'],
  ], { sub: 'US territory' });
  C('TON', 'Tonga', 'Nukuʻalofa', [
    ['where', 'The chain of islands south of Samoa and east of Fiji.'],
    ['gov', 'A kingdom: the only Pacific nation never ruled by a European country.'],
  ], { capAlt: ["Nuku'alofa", 'Nukualofa'] });
  C('KIR', 'Kiribati', 'Tarawa', [
    ['where', 'Islands strung far across the middle of the Pacific, along the equator.'],
    ['name', 'Said “KIR-ee-bas.” It is how Kiribati speakers say “Gilberts,” its old name.'],
    ['fact', 'The only country in all four halves of the world: north, south, east and west. Its Line Islands are the first place on Earth to start each new day.'],
  ], { capAlt: ['South Tarawa'] });
  C('FSM', 'Micronesia', 'Palikir', [
    ['where', 'A long line of small islands north of Papua New Guinea, just above the equator.'],
    ['history', 'On Pohnpei is Nan Madol, a town built on nearly 100 small islands of stacked stone about 800 years ago.'],
    ['fact', 'On Yap, giant stone disks, some taller than a person, are still used as money.'],
  ], { alt: ['Federated States of Micronesia', 'FSM'] });
  C('MHL', 'Marshall Islands', 'Majuro', [
    ['where', 'Two chains of coral atolls northeast of Micronesia, north of the equator.'],
    ['history', 'Navigators here mapped ocean swells with stick charts made of palm ribs and shells.'],
    ['history', 'The United States tested nuclear bombs at Bikini and Enewetak atolls from 1946 to 1958.'],
  ]);
  C('PLW', 'Palau', 'Ngerulmud', [
    ['where', 'The small group of islands at the far western edge of the Pacific, east of the Philippines.'],
    ['nature', 'Its Jellyfish Lake is full of jellyfish that have almost lost their sting.'],
  ], { capAlt: ['Melekeok'] });
  C('NRU', 'Nauru', 'Yaren', [
    ['where', 'A single tiny island just south of the equator, west of Kiribati’s main islands.'],
    ['size', 'The smallest island country in the world, about 21 km² (8 square miles).'],
    ['gov', 'It has no official capital; the government works from the district of Yaren.'],
  ]);
  C('TUV', 'Tuvalu', 'Funafuti', [
    ['where', 'A thin line of tiny atolls north of Fiji.'],
    ['nature', 'Its highest point is only about 4.6 m (15 feet) above the sea, so rising seas are a real danger.'],
    ['fact', 'It earns money from its internet ending, .tv.'],
  ]);
  C('COK', 'Cook Islands', 'Avarua', [
    ['where', 'Scattered islands between Samoa and French Polynesia.'],
    ['belongs', 'Self-governing, in free association with New Zealand. Its people are New Zealand citizens.'],
    ['name', 'Named for Captain James Cook, who sailed past in the 1770s.'],
  ], { sub: 'Self-governing, with New Zealand' });
  C('NIU', 'Niue', 'Alofi', [
    ['where', 'One small island east of Tonga.'],
    ['belongs', 'Self-governing, in free association with New Zealand.'],
    ['nature', 'One of the biggest coral islands in the world, nicknamed “the Rock of Polynesia.”'],
  ], { sub: 'Self-governing, with New Zealand' });
  C('GUM', 'Guam', 'Hagåtña', [
    ['where', 'The biggest island at the south end of the Mariana chain, in the western Pacific.'],
    ['belongs', 'A territory of the United States.'],
    ['nature', 'Just offshore is the Mariana Trench, the deepest place in any ocean, about 11 km (7 miles) down.'],
    ['fact', 'Its motto is “Where America’s day begins,” because it is across the date line.'],
  ], { sub: 'US territory', capAlt: ['Hagatna', 'Agana'] });
  C('MNP', 'Northern Mariana Islands', 'Saipan', [
    ['where', 'The chain of islands running north from Guam.'],
    ['belongs', 'A commonwealth of the United States.'],
  ], { sub: 'US commonwealth', alt: ['Northern Marianas', 'Mariana Islands'] });
  C('WLF', 'Wallis and Futuna', 'Mata-Utu', [
    ['where', 'Tiny islands between Fiji and Samoa.'],
    ['belongs', 'An overseas collectivity of France. ' + TOM],
    ['gov', 'Three traditional kings still rule alongside the French.'],
  ], { sub: 'French overseas collectivity', capAlt: ['Mata Utu', 'Matāʻutu'] });
  C('PCN', 'Pitcairn Islands', 'Adamstown', [
    ['where', 'Tiny islands far out on the right, between French Polynesia and Easter Island.'],
    ['belongs', 'A British Overseas Territory.'],
    ['history', 'Settled in 1790 by the mutineers of HMS Bounty and the Tahitians with them. About 40 of their descendants live there today.'],
  ], { sub: 'British Overseas Territory', alt: ['Pitcairn'] });
  C('NFK', 'Norfolk Island', 'Kingston', [
    ['where', 'A small island between New Caledonia and New Zealand.'],
    ['belongs', 'A territory of Australia.'],
    ['nature', 'The Norfolk Island pine, now grown as a houseplant around the world, comes from here.'],
  ], { sub: 'Australian territory' });

  // ---------- Australia: six states and two territories ----------
  const au = 'State of Australia';
  s('AU-WA', 'Western Australia', 'Perth', au, [['where', 'The huge western third of Australia.'], ['size', 'The biggest state: Texas would fit inside it almost four times.']], { alt: ['WA'] });
  s('AU-NT', 'Northern Territory', 'Darwin', 'Territory of Australia', [['where', 'The middle of the top of Australia.'], ['nature', 'Uluru, the giant red rock sacred to the Anangu people, is in its desert.']], { alt: ['NT'] });
  s('AU-SA', 'South Australia', 'Adelaide', au, [['where', 'The middle of the bottom of Australia, on the Great Australian Bight.'], ['nature', 'Lake Eyre, Australia’s biggest lake, is here; it is usually a dry salt flat.']], { alt: ['SA'] });
  s('AU-QLD', 'Queensland', 'Brisbane', au, [['where', 'The big northeast state, with Cape York pointing up at New Guinea.'], ['nature', 'The Great Barrier Reef runs along its coast.']], { alt: ['QLD'] });
  s('AU-NSW', 'New South Wales', 'Sydney', au, [['where', 'The southeast, on the Pacific, between Queensland and Victoria.'], ['people', 'The most people of any state; Sydney is Australia’s biggest city.']], { alt: ['NSW'] });
  s('AU-VIC', 'Victoria', 'Melbourne', au, [['where', 'The small southeast corner of the mainland, across Bass Strait from Tasmania.']], { alt: ['VIC'] });
  s('AU-TAS', 'Tasmania', 'Hobart', au, [['where', 'The island state below the mainland, across Bass Strait.'], ['nature', 'The only wild home of the Tasmanian devil.']], { alt: ['TAS'] });
  s('AU-ACT', 'Australian Capital Territory', 'Canberra', 'Territory of Australia', [['where', 'A small piece inside New South Wales, around Canberra.'], ['history', 'Canberra was built as the capital because Sydney and Melbourne each wanted to be it.']], { alt: ['ACT'] });

  // ---------- the Polynesian Triangle and the other island worlds ----------
  p('g-polynesia', 'Polynesia', 'The Polynesian Triangle', [
    ['where', 'The giant triangle of ocean with Hawaii, New Zealand and Easter Island at its corners.'],
    ['name', 'Greek for “many islands.”'],
    ['history', 'Polynesian navigators found and settled almost every island in it, sailing double-hulled canoes over open ocean, starting about 3,000 years ago and reaching New Zealand about 700 years ago.'],
    ['fact', 'They steered by stars, ocean swells, clouds and birds, with no instruments. In 1976 the canoe Hōkūleʻa sailed from Hawaii to Tahiti that way to prove it could be done.'],
    ['size', 'Its islands lie in a huge triangle with sides of about 6,400 km (4,000 miles), nearly all of it water.'],
  ], { alt: ['Polynesian Triangle'] });
  p('g-melanesia', 'Melanesia', 'Island region', [
    ['where', 'The islands northeast of Australia: New Guinea, the Solomons, Vanuatu, New Caledonia and Fiji.'],
    ['name', 'Greek for “black islands,” a name given by a French explorer in 1832.'],
    ['history', 'The Lapita people, ancestors of the Polynesians, set out from here about 3,000 years ago, leaving their stamped pottery from island to island.'],
  ]);
  p('g-micronesia-islands', 'Micronesia', 'Island region', [
    ['where', 'The thousands of small islands north of Melanesia, mostly north of the equator.'],
    ['name', 'Greek for “small islands.”'],
    ['fact', 'It is also the name of one country inside it, the Federated States of Micronesia.'],
  ]);
  p('g-hawaiian-islands-oc', 'Hawaiian Islands', 'Islands', [
    ['where', 'The top corner of the Polynesian Triangle, alone in the North Pacific.'],
    ['belongs', 'The 50th state of the United States since 1959.'],
    ['history', 'Polynesians arrived about 1,000 years ago, probably from the Marquesas and Tahiti.'],
  ], { mapLabel: true, alt: ['Hawaii', 'Hawaiʻi'] });
  p('g-easter-island', 'Easter Island', 'Island', [
    ['where', 'The lonely dot far to the right: the eastern corner of the Polynesian Triangle.'],
    ['belongs', 'Part of Chile, about 3,500 km (2,200 miles) off its coast.'],
    ['history', 'Its people carved nearly 1,000 giant stone heads with bodies, the moai, and moved them standing up, “walking” them with ropes.'],
    ['name', 'A Dutch captain named it for the day he arrived, Easter Sunday 1722. Its own name is Rapa Nui.'],
  ], { mapLabel: true, alt: ['Rapa Nui'] });
  p('g-north-island', 'North Island', 'Island', [['where', 'The upper island of New Zealand.'], ['people', 'About three-quarters of New Zealanders live on it, in cities like Auckland and Wellington.'], ['nature', 'Full of volcanoes, geysers and bubbling mud around Rotorua.']], { alt: ['Te Ika-a-Māui'] });
  p('g-south-island', 'South Island', 'Island', [['where', 'The lower, bigger island of New Zealand.'], ['nature', 'The Southern Alps run down its whole length, with glaciers and fjords.']], { alt: ['Te Waipounamu'] });
  p('g-tasmania', 'Tasmania', 'Island', [['where', 'The heart-shaped island below Australia.'], ['nature', 'Nearly half of it is national parks and wilderness.']]);
  p('g-new-guinea-oc', 'New Guinea', 'Island', [['where', 'The big bird-shaped island above Australia.'], ['size', 'The second-largest island in the world, after Greenland.'], ['belongs', 'Split down the middle: Indonesia on the west, Papua New Guinea on the east.'], ['history', 'The western half, once called Irian Jaya, belongs to Indonesia. Since 2022 it has been split into six provinces, most with Papua in their names. Many of its people want independence.']]);
  p('g-tahiti', 'Tahiti', 'Island', [['where', 'The biggest island of French Polynesia, in its Society Islands.'], ['history', 'The painter Paul Gauguin lived and painted here in the 1890s.']], { mapLabel: true });

  p('g-bora-bora', 'Bora Bora', 'Island', [['where', 'A small island just west of Tahiti.'], ['nature', 'An old volcano peak surrounded by a turquoise lagoon and a ring of reef.']]);
  p('g-marquesas-islands', 'Marquesas Islands', 'Islands', [['where', 'The northern islands of French Polynesia.'], ['history', 'One of the first places in eastern Polynesia people settled; voyagers from here may have found Hawaii and Easter Island.']], { alt: ['Marquesas'] });
  p('g-rarotonga', 'Rarotonga', 'Island', [['where', 'The main island of the Cook Islands, in their south.'], ['people', 'Most Cook Islanders live here, around the capital, Avarua.'], ['history', 'Māori tradition says canoes passed through here on the way to New Zealand.']], { mapLabel: true });
  p('g-pitcairn-island', 'Pitcairn Island', 'Island', [['where', 'The only lived-on island of the Pitcairns, toward Easter Island.'], ['fact', 'There is no airport; people and goods arrive by ship.']]);
  p('g-chatham-islands', 'Chatham Islands', 'Islands', [['where', 'Islands far east of New Zealand’s South Island.'], ['belongs', 'Part of New Zealand.'], ['fact', 'They keep their own time, 45 minutes ahead of mainland New Zealand.']]);
  p('g-viti-levu', 'Viti Levu', 'Island', [['where', 'Fiji’s biggest island, on its west side.'], ['people', 'Most Fijians live on it, including in the capital, Suva.']]);
  p('g-guadalcanal', 'Guadalcanal', 'Island', [['where', 'A big island in the south of the Solomon Islands.'], ['history', 'Site of a long World War II battle, 1942–43.']]);
  p('g-bismarck-archipelago', 'Bismarck Archipelago', 'Islands', [['where', 'The curve of islands northeast of New Guinea, part of Papua New Guinea.']]);
  p('g-kgari', 'K’gari (Fraser Island)', 'Island', [['where', 'A long island off Queensland’s coast, north of Brisbane.'], ['size', 'The largest sand island in the world.']], { alt: ["K'gari", 'Fraser Island', 'Kgari'] });

  // ---------- water ----------
  p('w-pacific-oc', 'Pacific Ocean', 'Ocean', [['where', 'Nearly everything on this map that is blue.'], ['size', 'The biggest ocean, covering about a third of the Earth. All the land on Earth would fit in it.'], ['name', 'Magellan called it “peaceful” in 1520.']]);
  p('w-indian-oc', 'Indian Ocean', 'Ocean', [['where', 'West and south of Australia, on the left edge.']]);
  p('w-southern-oc', 'Southern Ocean', 'Ocean', [['where', 'Along the bottom of the map, below Australia and New Zealand, ringing Antarctica.']]);
  p('w-tasman-sea', 'Tasman Sea', 'Sea', [['where', 'Between Australia and New Zealand.'], ['name', 'For Abel Tasman, the Dutch explorer who reached Tasmania and New Zealand in 1642.']], { alt: ['The Ditch'] });
  p('w-coral-sea', 'Coral Sea', 'Sea', [['where', 'Off Australia’s northeast coast, east of Queensland.'], ['nature', 'The Great Barrier Reef lines its western edge.']]);
  p('w-great-barrier-reef', 'Great Barrier Reef', 'Reef', [['where', 'Along Queensland’s coast, in the Coral Sea.'], ['size', 'The largest thing built by living creatures: about 2,300 km (1,400 miles) of coral reefs, visible from space.']]);
  p('w-arafura-sea', 'Arafura Sea', 'Sea', [['where', 'Between northern Australia and New Guinea.']]);
  p('w-timor-sea', 'Timor Sea', 'Sea', [['where', 'Off Australia’s northwest coast, toward the island of Timor.']]);
  p('w-solomon-sea', 'Solomon Sea', 'Sea', [['where', 'Between New Guinea and the Solomon Islands.']]);
  p('w-bismarck-sea', 'Bismarck Sea', 'Sea', [['where', 'North of New Guinea, inside the curve of the Bismarck Archipelago.']]);
  p('w-gulf-of-carpentaria', 'Gulf of Carpentaria', 'Gulf', [['where', 'The big square bite out of the top of Australia.']]);
  p('w-great-australian-bight', 'Great Australian Bight', 'Bay', [['where', 'The wide curve along the bottom of Australia.'], ['nature', 'Southern right whales come there to have their calves.']]);
  p('w-bass-strait', 'Bass Strait', 'Strait', [['where', 'Between the mainland of Australia and Tasmania.']]);
  p('w-torres-strait', 'Torres Strait', 'Strait', [['where', 'Between the tip of Cape York and New Guinea.'], ['people', 'Its islands are home to the Torres Strait Islanders.']]);
  p('w-cook-strait', 'Cook Strait', 'Strait', [['where', 'Between New Zealand’s North and South Islands.']]);
  p('w-shark-bay', 'Shark Bay', 'Bay', [['where', 'On the far west coast of Australia.'], ['nature', 'Stromatolites grow in its shallows: rocky mounds built by microbes, a kind of life over 3 billion years old.']]);
  p('w-gulf-of-papua', 'Gulf of Papua', 'Gulf', [['where', 'The bay on New Guinea’s south coast, where the Fly River comes in.']]);
  p('l-lake-eyre', 'Lake Eyre', 'Salt lake', [['where', 'In the middle of South Australia.'], ['nature', 'Usually a dry, white salt flat. Every few years it fills with water and birds flock to it by the thousands.'], ['fact', 'The lowest point in Australia, 15 m (49 feet) below sea level.']], { alt: ['Kati Thanda'] });
  p('l-lake-torrens', 'Lake Torrens', 'Salt lake', [['where', 'In South Australia, southwest of Lake Eyre.']]);
  p('l-lake-taupo', 'Lake Taupō', 'Lake', [['where', 'In the middle of New Zealand’s North Island.'], ['nature', 'It fills the crater of a supervolcano. Its last huge eruption was about 1,800 years ago.']], { alt: ['Lake Taupo'] });
  p('l-lake-wakatipu', 'Lake Wakatipu', 'Lake', [['where', 'In the south of New Zealand’s South Island, by Queenstown.'], ['fact', 'Shaped like a lightning bolt.']]);
  p('r-murray-river', 'Murray River', 'River', [['where', 'Across the southeast of Australia, from the Australian Alps to the sea near Adelaide.'], ['size', 'Australia’s longest river.']], { alt: ['Murray'] });
  p('r-darling-river', 'Darling River', 'River', [['where', 'Through the dry inland of New South Wales, joining the Murray.']], { alt: ['Darling'] });
  p('r-fly-river', 'Fly River', 'River', [['where', 'Across the south of New Guinea, into the Gulf of Papua.']], { alt: ['Fly'] });
  p('r-sepik-river', 'Sepik River', 'River', [['where', 'Across the north of New Guinea.'], ['fact', 'Its villages are famous for carved spirit houses.']], { alt: ['Sepik'] });
  p('r-waikato-river', 'Waikato River', 'River', [['where', 'From Lake Taupō north across the North Island.'], ['size', 'New Zealand’s longest river.']], { alt: ['Waikato'] });

  // ---------- land ----------
  p('g-great-dividing-range', 'Great Dividing Range', 'Mountain range', [['where', 'Down Australia’s whole east side, near the coast.'], ['size', 'Australia’s longest mountain range, over 3,500 km (2,200 miles).']]);
  p('g-australian-alps', 'Australian Alps', 'Mountain range', [['where', 'The high southern end of the Great Dividing Range, in the southeast corner.'], ['nature', 'It snows here in winter.']]);
  p('g-blue-mountains', 'Blue Mountains', 'Mountain range', [['where', 'Just west of Sydney.'], ['name', 'Oil from eucalyptus trees hangs in the air and makes them look blue.']]);
  p('g-southern-alps', 'Southern Alps', 'Mountain range', [['where', 'Down the length of New Zealand’s South Island.']]);
  p('g-new-guinea-highlands', 'New Guinea Highlands', 'Mountain range', [['where', 'The spine of mountains along the middle of New Guinea.'], ['history', 'Over a million people lived here unknown to the outside world until explorers flew over in the 1930s. People began farming here around 10,000 years ago.']]);
  p('g-great-victoria-desert', 'Great Victoria Desert', 'Desert', [['where', 'Across the south-middle of Australia.'], ['size', 'Australia’s biggest desert.']]);
  p('g-great-sandy-desert', 'Great Sandy Desert', 'Desert', [['where', 'In the north of Western Australia.']]);
  p('g-gibson-desert', 'Gibson Desert', 'Desert', [['where', 'In the middle of Western Australia, between the Great Sandy and Great Victoria Deserts.']]);
  p('g-simpson-desert', 'Simpson Desert', 'Desert', [['where', 'In the middle of Australia, by Lake Eyre.'], ['nature', 'Long parallel red sand dunes, the longest of their kind in the world.']]);
  p('g-nullarbor-plain', 'Nullarbor Plain', 'Plain', [['where', 'Along the Great Australian Bight.'], ['name', 'Latin for “no tree.”'], ['fact', 'The railway across it has the longest straight stretch in the world, 478 km (297 miles).']]);
  p('g-cape-york-peninsula', 'Cape York Peninsula', 'Peninsula', [['where', 'The point at the top right of Australia, aiming at New Guinea.']], { alt: ['Cape York'] });
  p('g-arnhem-land', 'Arnhem Land', 'Region', [['where', 'The top-right corner of the Northern Territory.'], ['people', 'Owned by its Aboriginal peoples, the Yolŋu and others.']]);
  p('g-kimberley', 'Kimberley', 'Region', [['where', 'The rugged top of Western Australia.'], ['nature', 'Its rock art includes some of the oldest paintings of people in the world.']], { alt: ['The Kimberley'] });
  p('m-uluru', 'Uluru', 'Rock', [['where', 'Near the middle of Australia, in the Northern Territory.'], ['size', 'A single rock about 348 m (1,142 feet) tall and 9.4 km (5.8 miles) around.'], ['fact', 'Sacred to the Anangu people. It glows red at sunrise and sunset.']], { alt: ['Ayers Rock'] });
  p('m-mount-kosciuszko', 'Mount Kosciuszko', 'Mountain', [['where', 'In the Australian Alps, in the southeast.'], ['size', 'The highest mountain in mainland Australia, 2,228 m (7,310 feet).'], ['name', 'Named for Tadeusz Kościuszko, a Polish hero who also fought in the American Revolution.']], { alt: ['Kosciuszko'] });
  p('m-aoraki', 'Aoraki / Mount Cook', 'Mountain', [['where', 'In the Southern Alps of New Zealand’s South Island.'], ['size', 'New Zealand’s highest mountain, 3,724 m (12,218 feet).'], ['history', 'Edmund Hillary climbed it in 1948, five years before he climbed Mount Everest.']], { alt: ['Aoraki', 'Mount Cook'] });
  p('m-mount-ruapehu', 'Mount Ruapehu', 'Volcano', [['where', 'In the middle of New Zealand’s North Island, south of Lake Taupō.'], ['nature', 'An active volcano with ski slopes on its sides.']]);
  p('m-mount-taranaki', 'Mount Taranaki', 'Volcano', [['where', 'On the west bulge of New Zealand’s North Island.'], ['fact', 'A nearly perfect cone. In 2025 New Zealand law made it a legal person.']], { alt: ['Taranaki', 'Mount Egmont'] });
  p('m-mount-wilhelm', 'Mount Wilhelm', 'Mountain', [['where', 'In the highlands of Papua New Guinea.'], ['size', 'The highest mountain in Papua New Guinea, 4,509 m (14,793 feet).']]);

  // ---------- cities ----------
  c('city-sydney', 'Sydney', ['Sydney', 'AUS'], 'City · New South Wales, Australia', [['where', 'On Australia’s southeast coast.'], ['history', 'Founded in 1788 as a British prison colony, the first European settlement in Australia. The Eora, Darug and Dharawal peoples already lived here.'], ['fact', 'The Sydney Opera House, with its roofs like sails, is on its harbor.']], { rank: 1 });
  c('city-melbourne', 'Melbourne', ['Melbourne', 'AUS'], 'City · Victoria, Australia', [['where', 'On a bay on Australia’s south coast, across from Tasmania.'], ['history', 'Australia’s capital from 1901 to 1927, while Canberra was being built.']], { rank: 2 });
  c('city-brisbane', 'Brisbane', ['Brisbane', 'AUS'], 'City · Queensland, Australia', [['where', 'On the east coast, north of Sydney.']], { rank: 3 });
  c('city-perth', 'Perth', ['Perth', 'AUS'], 'City · Western Australia, Australia', [['where', 'Alone on the far west coast of Australia.'], ['fact', 'One of the most isolated big cities on Earth: Adelaide is over 2,000 km (1,300 miles) away.']], { rank: 4 });
  c('city-adelaide', 'Adelaide', ['Adelaide', 'AUS'], 'City · South Australia, Australia', [['where', 'On the south coast, at the corner of the Great Australian Bight.']], { rank: 5 });
  c('city-canberra', 'Canberra', ['Canberra', 'AUS'], 'Capital of Australia', [['where', 'Inland in the southeast, between Sydney and Melbourne.'], ['history', 'A planned capital, designed by two American architects, Walter Burley Griffin and Marion Mahony Griffin.']], { rank: 6 });
  c('city-gold-coast', 'Gold Coast', ['Gold Coast', 'AUS'], 'City · Queensland, Australia', [['where', 'On the east coast just south of Brisbane.'], ['fact', 'Famous for surfing beaches.']], { rank: 9 });
  c('city-hobart', 'Hobart', ['Hobart', 'AUS'], 'City · Tasmania, Australia', [['where', 'On Tasmania’s southeast coast.'], ['fact', 'Ships leave from here for Antarctica.']], { rank: 10 });
  c('city-darwin', 'Darwin', ['Darwin', 'AUS'], 'City · Northern Territory, Australia', [['where', 'On the top coast of Australia.'], ['name', 'Named for Charles Darwin by the crew of his old ship, the Beagle.']], { rank: 11 });
  c('city-alice-springs', 'Alice Springs', ['Alice Springs', 'AUS'], 'Town · Northern Territory, Australia', [['where', 'In the very middle of Australia.'], ['fact', 'The School of the Air began here in 1951, teaching Outback kids by radio.']], { rank: 14 });
  c('city-auckland', 'Auckland', ['Auckland', 'NZL'], 'City · New Zealand', [['where', 'On the narrow neck of New Zealand’s North Island.'], ['people', 'New Zealand’s biggest city, about a third of the country.'], ['nature', 'Built on about 50 small volcanoes.']], { rank: 2 });
  c('city-wellington', 'Wellington', ['Wellington', 'NZL'], 'Capital of New Zealand', [['where', 'At the bottom tip of the North Island.'], ['fact', 'The southernmost capital of a country in the world.']], { rank: 6 });
  c('city-christchurch', 'Christchurch', ['Christchurch', 'NZL'], 'City · New Zealand', [['where', 'On the east coast of the South Island.']], { rank: 8 });
  c('city-port-moresby', 'Port Moresby', ['Port Moresby', 'PNG'], 'Capital of Papua New Guinea', [['where', 'On New Guinea’s south coast, facing Australia.']], { rank: 7 });
  c('city-suva', 'Suva', ['Suva', 'FJI'], 'Capital of Fiji', [['where', 'On the southeast coast of Viti Levu.']], { rank: 12 });
  c('city-papeete', 'Papeete', ['Papeete', 'PYF'], 'Capital of French Polynesia', [['where', 'On the northwest coast of Tahiti.']], { rank: 13 });
  c('city-noumea', 'Nouméa', ['Nouméa', 'NCL'], 'Capital of New Caledonia', [['where', 'On the southwest coast of New Caledonia.']], { alt: ['Noumea'], rank: 13 });

  window.TOPICS.push(
    { id: 'oc-countries', region: 'oc', name: 'Countries', children: [
      { id: 'oc-big', name: 'The big ones', items: ['c-AUS', 'c-NZL', 'c-PNG', 'c-FJI', 'c-SLB', 'c-VUT', 'c-NCL', 'c-NFK'] },
      { id: 'oc-poly', name: 'Polynesia', items: ['c-WSM', 'c-ASM', 'c-TON', 'c-TUV', 'c-COK', 'c-NIU', 'c-PYF', 'c-WLF', 'c-PCN'] },
      { id: 'oc-micro', name: 'Micronesia', items: ['c-PLW', 'c-FSM', 'c-MHL', 'c-KIR', 'c-NRU', 'c-GUM', 'c-MNP'] },
    ] },
    { id: 'oc-triangle', region: 'oc', name: 'The Polynesian Triangle', items: ['g-polynesia', 'g-hawaiian-islands-oc', 'g-easter-island', 'g-north-island', 'g-south-island', 'g-tahiti', 'g-bora-bora', 'g-rarotonga', 'g-marquesas-islands', 'g-pitcairn-island', 'g-chatham-islands', 'g-melanesia', 'g-micronesia-islands'] },
    { id: 'oc-water', region: 'oc', name: 'Oceans, seas & rivers', items: ['w-pacific-oc', 'w-indian-oc', 'w-southern-oc', 'w-tasman-sea', 'w-coral-sea', 'w-great-barrier-reef', 'w-arafura-sea', 'w-timor-sea', 'w-solomon-sea', 'w-bismarck-sea', 'w-gulf-of-carpentaria', 'w-great-australian-bight', 'w-bass-strait', 'w-torres-strait', 'w-cook-strait', 'w-shark-bay', 'w-gulf-of-papua', 'l-lake-eyre', 'l-lake-torrens', 'l-lake-taupo', 'l-lake-wakatipu', 'r-murray-river', 'r-darling-river', 'r-fly-river', 'r-sepik-river', 'r-waikato-river'] },
    { id: 'oc-land', region: 'oc', name: 'Islands, deserts & mountains', items: ['g-tasmania', 'g-new-guinea-oc', 'g-viti-levu', 'g-guadalcanal', 'g-bismarck-archipelago', 'g-kgari', 'g-great-dividing-range', 'g-australian-alps', 'g-blue-mountains', 'g-southern-alps', 'g-new-guinea-highlands', 'g-great-victoria-desert', 'g-great-sandy-desert', 'g-gibson-desert', 'g-simpson-desert', 'g-nullarbor-plain', 'g-cape-york-peninsula', 'g-arnhem-land', 'g-kimberley', 'm-uluru', 'm-mount-kosciuszko', 'm-aoraki', 'm-mount-ruapehu', 'm-mount-taranaki', 'm-mount-wilhelm'] },
    { id: 'oc-cities', region: 'oc', name: 'Cities', items: ['city-sydney', 'city-melbourne', 'city-brisbane', 'city-perth', 'city-adelaide', 'city-canberra', 'city-gold-coast', 'city-hobart', 'city-darwin', 'city-alice-springs', 'city-auckland', 'city-wellington', 'city-christchurch', 'city-port-moresby', 'city-suva', 'city-papeete', 'city-noumea'] },
    { id: 'au-states', hard: true, region: 'oc', name: 'Australia’s states', items: ['s-AU-WA', 's-AU-NT', 's-AU-SA', 's-AU-QLD', 's-AU-NSW', 's-AU-VIC', 's-AU-TAS', 's-AU-ACT'] },
  );
  window.PATH.push('oc-big', 'oc-triangle', 'oc-cities', 'oc-water', 'oc-poly', 'oc-land', 'oc-micro', 'au-states');
})();

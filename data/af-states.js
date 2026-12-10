// States, provinces and governorates of Africa's big countries: Nigeria, South Africa and Egypt. Hard topics only.
// The first fact, "where," is a memory hook for finding the place on the map. Other facts are checked against
// English Wikipedia (sources in data/place-sources.js).
(function () {
  const s = (id, name, cap, sub, facts, extra) => place('s-' + id, Object.assign({ name, kind: 'state', cap, sub, facts }, extra || {}));

  // ---------- Nigeria: 36 states and the Federal Capital Territory ----------
  const ns = 'State of Nigeria';
  const n = (k, name, cap, facts, extra) => s('NG-' + k, name, cap, ns, facts, extra);
  n('SO', 'Sokoto', 'Sokoto', [['where', 'The far northwest corner, against Niger.'], ['history', 'Sokoto was the seat of the Sokoto Caliphate; its sultan is still a leader of Nigeria’s Muslims.']]);
  n('KE', 'Kebbi', 'Birnin Kebbi', [['where', 'The northwest, against Niger and Benin.'], ['fact', 'Home of the huge Argungu Fishing Festival.']]);
  n('ZA', 'Zamfara', 'Gusau', [['where', 'The northwest, between Sokoto and Katsina.'], ['history', 'In 1999 it became the first Nigerian state to adopt Sharia criminal law.']]);
  n('KT', 'Katsina', 'Katsina', [['where', 'The north, against Niger, west of Kano.'], ['people', 'One of the most populous states, with over 9 million people.']]);
  n('KN', 'Kano', 'Kano', [['where', 'The north, in the middle, around the big city of Kano.'], ['fact', 'Dyeing cloth has been a Kano business since the 1800s.']]);
  n('JI', 'Jigawa', 'Dutse', [['where', 'The north, against Niger, east of Kano.'], ['history', 'Hadejia was one of the seven old Hausa states.']]);
  n('YO', 'Yobe', 'Damaturu', [['where', 'The northeast, against Niger, west of Borno.'], ['fact', 'Its capital is Damaturu, but Potiskum is its biggest city.']]);
  n('BO', 'Borno', 'Maiduguri', [['where', 'The big northeast corner, against Niger, Chad and Cameroon.'], ['nature', 'It reaches Lake Chad.']]);
  n('KD', 'Kaduna', 'Kaduna', [['where', 'The middle of the north, below Kano and Katsina.'], ['name', 'Nicknamed the Centre of Learning, for its many universities and colleges.']]);
  n('BA', 'Bauchi', 'Bauchi', [['where', 'The northeast-middle, below Kano and Jigawa.'], ['nature', 'Yankari National Park has hippos, buffalo and the Wikki Warm Springs.']]);
  n('GO', 'Gombe', 'Gombe', [['where', 'The small one in the northeast, between Bauchi and Borno.'], ['name', 'Its slogan is “Jewel in the Savannah.”']]);
  n('AD', 'Adamawa', 'Yola', [['where', 'The east, against Cameroon.'], ['history', 'Named for the old Emirate of Adamawa, whose capital was Yola.']]);
  n('TA', 'Taraba', 'Jalingo', [['where', 'The east, against Cameroon, below Adamawa.'], ['nature', 'Cattle, sheep and goats are raised on the high Mambilla Plateau.']]);
  n('PL', 'Plateau', 'Jos', [['where', 'In the middle, on the high Jos Plateau.'], ['nature', 'Hills and bare rocks of the Jos Plateau, up to 1,829 m (6,001 ft) high.']]);
  n('NA', 'Nasarawa', 'Lafia', [['where', 'In the middle, just east of Abuja.'], ['history', 'In the early 1800s it came under the Sokoto Caliphate.']], { alt: ['Nassarawa'] });
  n('NI', 'Niger', 'Minna', [['where', 'The big one in the west-middle, against Benin.'], ['fact', 'The largest state. The Kainji, Jebba and Shiroro dams make electricity here.']], { alt: ['Niger State'] });
  s('NG-FC', 'Federal Capital Territory', 'Abuja', 'Capital territory of Nigeria', [['where', 'The small square in the very middle.'], ['history', 'Formed in 1976 to hold a new capital, Abuja, because Lagos had grown too crowded.']], { alt: ['Abuja', 'FCT'] });
  n('KW', 'Kwara', 'Ilorin', [['where', 'The west-middle, against Benin, below Niger State.'], ['nature', 'Part of Kainji National Park, with some of the last West African lions, is here.']]);
  n('KO', 'Kogi', 'Lokoja', [['where', 'In the middle, where the two big rivers meet.'], ['nature', 'Nicknamed the Confluence State: the Niger and Benue rivers join at Lokoja.']]);
  n('BE', 'Benue', 'Makurdi', [['where', 'The southeast-middle, on the Benue River.'], ['name', 'Named for the Benue River, from a Tiv word meaning “river of hippos.”'], ['fact', 'Rich farmland: yams, cassava, oranges, rice and more.']]);
  n('LA', 'Lagos', 'Ikeja', [['where', 'The thin one on the coast in the far southwest, against Benin.'], ['fact', 'The smallest state, but Lagos is the most populous city in Africa.']]);
  n('OG', 'Ogun', 'Abeokuta', [['where', 'The southwest, wrapped around Lagos.'], ['fact', 'Olumo Rock, in Abeokuta, is one of its best-known sights.']]);
  n('OY', 'Oyo', 'Ibadan', [['where', 'The southwest, against Benin, above Ogun.'], ['history', 'The powerful Yoruba Oyo Empire once ruled this land.']]);
  n('OS', 'Osun', 'Osogbo', [['where', 'The southwest, east of Oyo.'], ['fact', 'The Osun-Osogbo Grove, a shrine to the goddess Osun, is a World Heritage Site.']]);
  n('EK', 'Ekiti', 'Ado-Ekiti', [['where', 'The small one in the southwest, east of Osun.'], ['name', 'Named for the Ekiti people, a Yoruba group.']]);
  n('ON', 'Ondo', 'Akure', [['where', 'The southwest, down to the coast, east of Ogun.'], ['fact', 'Cocoa farms, asphalt mines and a long coastline.']]);
  n('ED', 'Edo', 'Benin City', [['where', 'The south, west of the Niger River.'], ['history', 'Benin City grew from Edo, heart of the old Benin Empire, whose walls and ditches were among the largest earthworks in the world.']]);
  n('DE', 'Delta', 'Asaba', [['where', 'The south, on the west side of the Niger Delta.'], ['fact', 'One of Nigeria’s main oil and gas producers. Warri is its business center.']]);
  n('BY', 'Bayelsa', 'Yenagoa', [['where', 'The south coast, at the tip of the Niger Delta.'], ['history', 'Oil was first found in Nigeria at Oloibiri, here.']]);
  n('RI', 'Rivers', 'Port Harcourt', [['where', 'The south coast, east of Bayelsa.'], ['name', 'Named for the many rivers along its borders.'], ['fact', 'Port Harcourt is the business center of Nigeria’s oil industry.']]);
  n('AK', 'Akwa Ibom', 'Uyo', [['where', 'The south coast, east of Rivers.'], ['fact', 'The biggest oil producer of Nigeria’s states. The Ibibio, Annang and Oron peoples live here.']]);
  n('CR', 'Cross River', 'Calabar', [['where', 'The southeast, against Cameroon.'], ['history', 'The Efik people founded Old Calabar, a trading city-state, here.']]);
  n('AB', 'Abia', 'Umuahia', [['where', 'The southeast, inland from Rivers and Akwa Ibom.'], ['fact', 'Aba is its biggest city and its business center.']]);
  n('IM', 'Imo', 'Owerri', [['where', 'The southeast, west of Abia.'], ['people', 'One of the smallest states, but more than 5 million people live here.']]);
  n('AN', 'Anambra', 'Awka', [['where', 'The southeast, on the east bank of the Niger.'], ['fact', 'Onitsha, its biggest city, is an old river port and trading center.']]);
  n('EN', 'Enugu', 'Enugu', [['where', 'The southeast, north of Abia.'], ['name', 'Called the Coal City State, for the coal mined in the hills near Enugu.']]);
  n('EB', 'Ebonyi', 'Abakaliki', [['where', 'The southeast, east of Enugu.'], ['fact', 'Farm country: yams, rice, oil palm and cassava.']]);

  // ---------- South Africa: 9 provinces ----------
  const zp = 'Province of South Africa';
  s('ZA-WC', 'Western Cape', 'Cape Town', zp, [['where', 'The southwest corner, at the Cape of Good Hope.'], ['history', 'Settlers built Cape Town below Table Mountain, for the fresh water coming off it.']]);
  s('ZA-NC', 'Northern Cape', 'Kimberley', zp, [['where', 'The big dry west, against Namibia and Botswana.'], ['fact', 'The largest province, with the fewest people.']]);
  s('ZA-EC', 'Eastern Cape', 'Bhisho', zp, [['where', 'The southeast coast, below Lesotho.'], ['history', 'Home to many leaders of the fight against apartheid, including Nelson Mandela.']], { capAlt: ['Bisho'] });
  s('ZA-FS', 'Free State', 'Bloemfontein', zp, [['where', 'In the middle, west of Lesotho.'], ['fact', 'Bloemfontein is the country’s judicial capital.']]);
  s('ZA-NL', 'KwaZulu-Natal', 'Pietermaritzburg', zp, [['where', 'The east coast, on the Indian Ocean, below Eswatini.'], ['fact', 'Durban has the biggest port in Africa south of the Sahara. The Drakensberg mountains rise in the west.']]);
  s('ZA-NW', 'North West', 'Mahikeng', zp, [['where', 'The north, against Botswana.'], ['fact', 'Platinum, gold and diamond mines, and the Sun City resort.']], { capAlt: ['Mafikeng'] });
  s('ZA-GT', 'Gauteng', 'Johannesburg', zp, [['where', 'The small one in the northeast-middle.'], ['name', '“Place of gold.”'], ['fact', 'The smallest province, but the most people. Pretoria, the seat of government, is here.']]);
  s('ZA-LP', 'Limpopo', 'Polokwane', zp, [['where', 'The far north, against Botswana, Zimbabwe and Mozambique.'], ['name', 'Named for the Limpopo River on its northern border.']]);
  s('ZA-MP', 'Mpumalanga', 'Mbombela', zp, [['where', 'The east, against Mozambique and Eswatini.'], ['nature', 'Part of Kruger National Park, set up in 1898 to protect wildlife, is here.']], { capAlt: ['Nelspruit'] });

  // ---------- Egypt: 27 governorates ----------
  const eg = 'Governorate of Egypt';
  const e = (k, name, cap, facts, extra) => s('EG-' + k, name, cap, eg, facts, extra);
  e('C', 'Cairo', 'Cairo', [['where', 'At the bottom of the Nile Delta, east of the river.'], ['fact', 'Egypt’s capital, the heart of the biggest urban area in Africa and the Arab world.']]);
  e('GZ', 'Giza', 'Giza', [['where', 'West of Cairo, a long piece of desert reaching far to the southwest.'], ['history', 'The Great Pyramid, one of the Seven Wonders of the Ancient World, and the Great Sphinx stand here.']]);
  e('ALX', 'Alexandria', 'Alexandria', [['where', 'The Mediterranean coast, at the Delta’s west end.'], ['history', 'Founded by Alexander the Great in 331 BC. Its lighthouse was one of the Seven Wonders of the Ancient World.']]);
  e('BH', 'Beheira', 'Damanhur', [['where', 'The west side of the Delta.'], ['history', 'The Rosetta Stone was found in 1799 at Rosetta (Rashid), here.']]);
  e('KFS', 'Kafr el-Sheikh', 'Kafr el-Sheikh', [['where', 'The middle of the Delta’s coast.'], ['nature', 'Lake Burullus, a big coastal lake, is in its north.']]);
  e('DT', 'Damietta', 'Damietta', [['where', 'The small one on the coast at the Nile’s eastern mouth.'], ['fact', 'Known for its guava farms and the palm trees along its coast.']]);
  e('DK', 'Dakahlia', 'Mansoura', [['where', 'The northeast Delta, south of Damietta.'], ['history', 'In 1250, in the Seventh Crusade, Egypt defeated King Louis IX of France at Mansoura.']]);
  e('GH', 'Gharbia', 'Tanta', [['where', 'The middle of the Delta.'], ['fact', 'Big cotton mills spin and weave at El Mahalla El Kubra.']]);
  e('MNF', 'Monufia', 'Shibin El Kom', [['where', 'The south of the Delta, between its two branches.'], ['history', 'Four Egyptian presidents came from here, among them Anwar Sadat and Hosni Mubarak.']]);
  e('KB', 'Qalyubia', 'Banha', [['where', 'Just north of Cairo, where the Delta begins.'], ['fact', 'Shubra El Kheima, here, is part of Greater Cairo.']]);
  e('SHR', 'Sharqia', 'Zagazig', [['where', 'The east side of the Delta.'], ['fact', 'Strong in both farming and industry.']]);
  e('PTS', 'Port Said', 'Port Said', [['where', 'The Mediterranean end of the Suez Canal.'], ['fact', 'It spans two continents: Port Said is on the African side of the canal, Port Fuad on the Asian side.']]);
  e('IS', 'Ismailia', 'Ismailia', [['where', 'Halfway down the Suez Canal.'], ['name', 'Named for Ismail Pasha, who ruled Egypt while the Suez Canal was built.']]);
  e('SUZ', 'Suez', 'Suez', [['where', 'The southern end of the Suez Canal, on the Gulf of Suez.'], ['fact', 'The canal runs from Port Said down to Suez, a shortcut between the Mediterranean and the Red Sea.']]);
  e('SIN', 'North Sinai', 'El Arish', [['where', 'The north half of the Sinai Peninsula, against Gaza and Israel.'], ['history', 'Old towns here, like Ostrakine, were border cities between Egypt and Syria.']], { capAlt: ['Arish'] });
  e('JS', 'South Sinai', 'El Tor', [['where', 'The southern tip of the Sinai Peninsula.'], ['fact', 'Saint Catherine’s Monastery, a World Heritage Site, is here. The fewest people of any governorate.']]);
  e('FYM', 'Faiyum', 'Faiyum', [['where', 'An oasis west of the Nile, south of Cairo.'], ['name', 'From a Coptic word for “the lake,” after Lake Moeris.'], ['nature', 'A big, fertile oasis of farms around the lake.']]);
  e('BNS', 'Beni Suef', 'Beni Suef', [['where', 'On the Nile, south of Faiyum.'], ['history', 'The Meidum pyramid is nearby.']]);
  e('MN', 'Minya', 'Minya', [['where', 'On the Nile, in Middle Egypt.'], ['history', 'Pharaoh Akhenaten built his city Akhetaten (Amarna) here, and lived there with Nefertiti.']]);
  e('AST', 'Asyut', 'Asyut', [['where', 'On the Nile, below Minya.'], ['name', 'From the ancient Egyptian name Zawty.']]);
  e('SHG', 'Sohag', 'Sohag', [['where', 'On the Nile, below Asyut.'], ['history', 'Akhmim, an ancient town once called Panopolis, is here.']]);
  e('KN', 'Qena', 'Qena', [['where', 'At the big bend of the Nile.'], ['people', 'Mostly country villages: about four in five people live outside the towns.']]);
  e('LX', 'Luxor', 'Luxor', [['where', 'A small spot on the Nile, just south of the bend.'], ['history', 'Once ancient Thebes: the temples of Karnak and Luxor, and across the Nile, the Valley of the Kings.']]);
  e('ASN', 'Aswan', 'Aswan', [['where', 'The far south, on the Nile, against Sudan.'], ['history', 'The Aswan High Dam, finished in 1970, made Lake Nasser. The temples of Abu Simbel were moved to save them from the water.']]);
  e('BA', 'Red Sea', 'Hurghada', [['where', 'The long strip along the Red Sea coast.'], ['fact', 'Hurghada has drawn beach lovers and scuba divers since the 1980s.']]);
  e('WAD', 'New Valley', 'Kharga', [['where', 'The huge southwest desert, against Libya and Sudan.'], ['fact', 'The largest governorate, about half of Egypt, with oases like Kharga and Dakhla.']]);
  e('MT', 'Matrouh', 'Mersa Matruh', [['where', 'The northwest desert, along the coast to Libya.'], ['history', 'Siwa Oasis, in its desert, was known in ancient times for its shrine to the god Amun.']], { alt: ['Matruh'] });

  window.TOPICS.push(
    { id: 'ng-states', hard: true, region: 'af', name: 'Nigeria', children: [
      { id: 'ng-north', name: 'The north & middle', items: ['s-NG-SO', 's-NG-KE', 's-NG-ZA', 's-NG-KT', 's-NG-KN', 's-NG-JI', 's-NG-YO', 's-NG-BO', 's-NG-KD', 's-NG-BA', 's-NG-GO', 's-NG-AD', 's-NG-TA', 's-NG-PL', 's-NG-NA', 's-NG-NI', 's-NG-FC', 's-NG-KW', 's-NG-KO', 's-NG-BE'] },
      { id: 'ng-south', name: 'The south', items: ['s-NG-LA', 's-NG-OG', 's-NG-OY', 's-NG-OS', 's-NG-EK', 's-NG-ON', 's-NG-ED', 's-NG-DE', 's-NG-BY', 's-NG-RI', 's-NG-AK', 's-NG-CR', 's-NG-AB', 's-NG-IM', 's-NG-AN', 's-NG-EN', 's-NG-EB'] },
    ] },
    { id: 'za-provinces', hard: true, region: 'af', name: 'South Africa', items: ['s-ZA-WC', 's-ZA-NC', 's-ZA-EC', 's-ZA-FS', 's-ZA-NL', 's-ZA-NW', 's-ZA-GT', 's-ZA-LP', 's-ZA-MP'] },
    { id: 'eg-governorates', hard: true, region: 'af', name: 'Egypt', children: [
      { id: 'eg-north', name: 'Cairo, the Delta & the canal', items: ['s-EG-C', 's-EG-GZ', 's-EG-ALX', 's-EG-BH', 's-EG-KFS', 's-EG-DT', 's-EG-DK', 's-EG-GH', 's-EG-MNF', 's-EG-KB', 's-EG-SHR', 's-EG-PTS', 's-EG-IS', 's-EG-SUZ'] },
      { id: 'eg-south', name: 'The Nile valley, the deserts & Sinai', items: ['s-EG-SIN', 's-EG-JS', 's-EG-FYM', 's-EG-BNS', 's-EG-MN', 's-EG-AST', 's-EG-SHG', 's-EG-KN', 's-EG-LX', 's-EG-ASN', 's-EG-BA', 's-EG-WAD', 's-EG-MT'] },
    ] },
  );
  window.PATH.push('za-provinces', 'eg-north', 'eg-south', 'ng-north', 'ng-south');
})();

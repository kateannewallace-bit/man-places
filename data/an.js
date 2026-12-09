// Antarctica: the continent, its seas, ice, mountains and stations. The first fact, "where," is a memory hook for the map.
// The map looks down on the South Pole: the Antarctic Peninsula points up toward South America.
(function () {
  const p = (id, name, sub, facts, extra) => place(id, Object.assign({ name, sub, facts }, extra || {}));

  place('c-ATA', { name: 'Antarctica', kind: 'country', sub: 'Continent', facts: [
    ['where', 'The big round continent around the South Pole, with one arm pointing up at South America.'],
    ['size', 'The fifth-largest continent, bigger than the United States and Mexico together.'],
    ['nature', 'Almost all of it is buried under ice, on average about 2 km (over a mile) thick. It holds most of the world’s fresh water.'],
    ['gov', 'Seven countries claim slices of it: Argentina, Australia, Chile, France, New Zealand, Norway and the United Kingdom. The Antarctic Treaty of 1959 froze those claims, and most countries, including the United States, don’t recognize them. The whole continent is kept for peace and science.'],
    ['people', 'Nobody lives there for good: a few thousand scientists in summer, about a thousand in winter.'],
    ['fact', 'The coldest, windiest and driest continent. The coldest temperature ever measured, −89.2 °C (−128.6 °F), was at Vostok Station.'],
  ] });
  place('c-SGS', { name: 'South Georgia', kind: 'country', sub: 'British Overseas Territory', facts: [
    ['where', 'The long island at the top edge of the map, east of the tip of South America.'],
    ['nature', 'Millions of king penguins, fur seals and elephant seals breed on its beaches.'],
    ['history', 'Ernest Shackleton crossed its mountains on foot in 1916 to get help for his stranded crew. He is buried there.'],
  ], alt: ['South Georgia and the South Sandwich Islands'] });

  // ---------- water ----------
  p('w-southern-ocean', 'Southern Ocean', 'Ocean', [['where', 'The ocean ringing all of Antarctica.'], ['nature', 'The Antarctic Circumpolar Current races around the continent, the strongest current on Earth.']], { alt: ['Antarctic Ocean'] });
  p('w-weddell-sea', 'Weddell Sea', 'Sea', [['where', 'The big bay in Antarctica’s coast, on the right side of the peninsula.'], ['history', 'Shackleton’s ship Endurance was crushed by its ice in 1915. Its wreck was found in 2022.']]);
  p('w-ross-sea', 'Ross Sea', 'Sea', [['where', 'The big bay on the far side of the continent from South America.'], ['nature', 'One of the least-touched oceans left, full of penguins, seals and whales.']]);
  p('w-amundsen-sea', 'Amundsen Sea', 'Sea', [['where', 'Along West Antarctica’s coast, between the Ross and Bellingshausen Seas.']]);
  p('w-bellingshausen-sea', 'Bellingshausen Sea', 'Sea', [['where', 'On the left side of the Antarctic Peninsula.']]);
  p('w-mcmurdo-sound', 'McMurdo Sound', 'Sound', [['where', 'At the inner corner of the Ross Sea, by Ross Island.']]);
  p('w-prydz-bay', 'Prydz Bay', 'Bay', [['where', 'A bay on the Indian Ocean side of East Antarctica.']]);
  p('w-davis-sea', 'Davis Sea', 'Sea', [['where', 'Off East Antarctica’s coast, south of Australia’s side of the ocean.']]);
  p('w-bransfield-strait', 'Bransfield Strait', 'Strait', [['where', 'Between the South Shetland Islands and the tip of the peninsula.']]);

  // ---------- land and ice ----------
  p('g-antarctic-peninsula', 'Antarctic Peninsula', 'Peninsula', [['where', 'The long arm reaching up toward South America.'], ['nature', 'The mildest part of Antarctica, where most penguins and tourists go.']]);
  p('g-transantarctic-mountains', 'Transantarctic Mountains', 'Mountain range', [['where', 'The long line of mountains across the continent, splitting East from West Antarctica.']]);
  p('g-east-antarctica', 'East Antarctica', 'Region', [['where', 'The big round main part of the continent, on the Indian Ocean side.'], ['nature', 'Its ice is up to 4.8 km (3 miles) thick.']]);
  p('g-west-antarctica', 'West Antarctica', 'Region', [['where', 'The smaller part on the Pacific side, toward the peninsula.']]);
  p('g-ellsworth-mountains', 'Ellsworth Mountains', 'Mountain range', [['where', 'At the base of the Antarctic Peninsula, by the Ronne Ice Shelf.'], ['fact', 'Home of Vinson Massif, Antarctica’s highest mountain.']]);
  p('g-queen-maud-land', 'Queen Maud Land', 'Region', [['where', 'The coast facing Africa.'], ['belongs', 'Claimed by Norway. Under the Antarctic Treaty the claim is frozen, and most countries don’t recognize it.']]);
  p('g-marie-byrd-land', 'Marie Byrd Land', 'Region', [['where', 'In West Antarctica, by the Amundsen Sea.'], ['fact', 'The largest land on Earth that no country claims.']]);
  p('g-victoria-land', 'Victoria Land', 'Region', [['where', 'Along the western side of the Ross Sea.'], ['nature', 'Its Dry Valleys have had no snow or ice for millions of years.']]);
  p('g-wilkes-land', 'Wilkes Land', 'Region', [['where', 'The long coast of East Antarctica facing Australia.']]);
  p('g-polar-plateau', 'Polar Plateau', 'Plateau', [['where', 'The high, flat sheet of ice around the South Pole.']]);
  p('g-berkner-island', 'Berkner Island', 'Island', [['where', 'An island hidden inside the ice shelves at the back of the Weddell Sea.']]);
  p('g-alexander-island', 'Alexander Island', 'Island', [['where', 'The big island beside the Antarctic Peninsula, on its left.'], ['size', 'The largest island in Antarctica.']]);
  p('g-south-shetland-islands', 'South Shetland Islands', 'Islands', [['where', 'The chain of islands off the tip of the Antarctic Peninsula.']]);
  p('g-ross-ice-shelf', 'Ross Ice Shelf', 'Ice shelf', [['where', 'The huge sheet of floating ice at the back of the Ross Sea.'], ['size', 'The largest ice shelf in the world, about the size of France. Its front is a cliff of ice up to 50 m (160 feet) high.']]);
  p('g-ronne-ice-shelf', 'Ronne Ice Shelf', 'Ice shelf', [['where', 'The floating ice at the back of the Weddell Sea.']], { alt: ['Filchner-Ronne Ice Shelf'] });
  p('g-south-pole', 'South Pole', 'Pole', [['where', 'The very middle of the map: the bottom of the Earth.'], ['history', 'Roald Amundsen reached it first, on December 14, 1911. Robert Falcon Scott arrived 34 days later.'], ['fact', 'There the sun rises once a year and sets once a year.']]);
  p('g-mcmurdo-station', 'McMurdo Station', 'Research station', [['where', 'On Ross Island, at the edge of the Ross Ice Shelf.'], ['people', 'The biggest station in Antarctica, run by the United States, with over 1,000 people in summer.']]);
  p('g-vostok-station', 'Vostok Station', 'Research station', [['where', 'Deep in East Antarctica, high on the ice.'], ['fact', 'The coldest temperature ever measured, −89.2 °C (−128.6 °F), was recorded here in 1983.']]);
  p('g-lake-vostok', 'Lake Vostok', 'Hidden lake', [['where', 'Under the ice below Vostok Station.'], ['nature', 'A lake the size of Lake Ontario, buried under about 4 km (2.5 miles) of ice for millions of years.']]);
  p('m-vinson-massif', 'Vinson Massif', 'Mountain', [['where', 'In the Ellsworth Mountains, at the base of the peninsula.'], ['size', 'The highest mountain in Antarctica, 4,892 m (16,050 feet).']], { alt: ['Mount Vinson'] });
  p('m-mount-erebus', 'Mount Erebus', 'Volcano', [['where', 'On Ross Island, near McMurdo Station.'], ['nature', 'The southernmost active volcano on Earth, with a lake of lava in its crater.']], { alt: ['Erebus'] });
  p('m-mount-kirkpatrick', 'Mount Kirkpatrick', 'Mountain', [['where', 'In the Transantarctic Mountains.'], ['history', 'Dinosaur fossils were found on it, from when Antarctica was warm.']]);
  p('m-mount-sidley', 'Mount Sidley', 'Volcano', [['where', 'In Marie Byrd Land, West Antarctica.'], ['size', 'The highest volcano in Antarctica.']]);

  window.TOPICS.push(
    { id: 'antarctica', region: 'an', name: 'Antarctica', children: [
      { id: 'an-big', name: 'The continent & its seas', items: ['c-ATA', 'g-south-pole', 'g-antarctic-peninsula', 'g-east-antarctica', 'g-west-antarctica', 'g-transantarctic-mountains', 'w-southern-ocean', 'w-weddell-sea', 'w-ross-sea', 'g-ross-ice-shelf', 'g-ronne-ice-shelf'] },
      { id: 'an-more', name: 'Lands, islands & seas', items: ['g-queen-maud-land', 'g-marie-byrd-land', 'g-victoria-land', 'g-wilkes-land', 'g-polar-plateau', 'g-berkner-island', 'g-alexander-island', 'g-south-shetland-islands', 'c-SGS', 'w-amundsen-sea', 'w-bellingshausen-sea', 'w-mcmurdo-sound', 'w-prydz-bay', 'w-davis-sea', 'w-bransfield-strait'] },
      { id: 'an-peaks', name: 'Mountains, stations & hidden lakes', items: ['m-vinson-massif', 'm-mount-erebus', 'm-mount-kirkpatrick', 'm-mount-sidley', 'g-ellsworth-mountains', 'g-mcmurdo-station', 'g-vostok-station', 'g-lake-vostok'] },
    ] },
  );
  window.PATH.push('an-big', 'an-more', 'an-peaks');
})();

// The drill-down tree of topics. Leaves list their places in teaching order (most important first).
window.TOPICS = [
  { id: 'countries', name: 'Countries', children: [
    { id: 'big3', name: 'Canada, the United States & Mexico', items: ['c-USA', 'c-CAN', 'c-MEX'] },
    { id: 'central-america', name: 'Central America', items: ['c-GTM', 'c-PAN', 'c-CRI', 'c-NIC', 'c-HND', 'c-SLV', 'c-BLZ'] },
    { id: 'caribbean', name: 'The Caribbean', children: [
      { id: 'greater-antilles', name: 'Greater Antilles & the Bahamas', items: ['c-CUB', 'c-JAM', 'c-HTI', 'c-DOM', 'c-PRI', 'c-BHS', 'c-CYM', 'c-TCA'] },
      { id: 'lesser-antilles', name: 'Lesser Antilles', items: ['c-TTO', 'c-BRB', 'c-LCA', 'c-VCT', 'c-GRD', 'c-DMA', 'c-ATG', 'c-KNA', 'c-GLP', 'c-MTQ', 'c-VIR', 'c-VGB', 'c-AIA', 'c-MSR', 'c-SXM', 'c-MAF', 'c-BLM'] },
      { id: 'abc-islands', name: 'Aruba, Curaçao & Bonaire', items: ['c-ABW', 'c-CUW', 'c-BES'] },
    ] },
    { id: 'far-north-atlantic', name: 'Greenland, Bermuda & Saint Pierre', items: ['c-GRL', 'c-BMU', 'c-SPM'] },
  ] },
  { id: 'us', name: 'United States', children: [
    { id: 'us-west', name: 'The West', items: ['s-US-CA', 's-US-WA', 's-US-OR', 's-US-NV', 's-US-AZ', 's-US-UT', 's-US-CO', 's-US-NM', 's-US-ID', 's-US-MT', 's-US-WY', 's-US-AK', 's-US-HI'] },
    { id: 'us-midwest', name: 'The Midwest', items: ['s-US-IL', 's-US-MI', 's-US-OH', 's-US-MN', 's-US-WI', 's-US-IN', 's-US-IA', 's-US-MO', 's-US-KS', 's-US-NE', 's-US-SD', 's-US-ND'] },
    { id: 'us-south', name: 'The South', items: ['s-US-TX', 's-US-FL', 's-US-GA', 's-US-LA', 's-US-VA', 's-US-NC', 's-US-SC', 's-US-TN', 's-US-AL', 's-US-MS', 's-US-AR', 's-US-KY', 's-US-OK', 's-US-WV', 's-US-MD', 's-US-DE', 's-US-DC'] },
    { id: 'us-northeast', name: 'The Northeast', items: ['s-US-NY', 's-US-PA', 's-US-MA', 's-US-NJ', 's-US-ME', 's-US-CT', 's-US-VT', 's-US-NH', 's-US-RI'] },
  ] },
  { id: 'canada', name: 'Canada', children: [
    { id: 'ca-provinces', name: 'Provinces & territories', items: ['s-CA-ON', 's-CA-QC', 's-CA-BC', 's-CA-AB', 's-CA-SK', 's-CA-MB', 's-CA-NU', 's-CA-NT', 's-CA-YT', 's-CA-NL', 's-CA-NS', 's-CA-NB', 's-CA-PE'] },
  ] },
  { id: 'mexico', name: 'Mexico', children: [
    { id: 'mx-north', name: 'Northern Mexico', items: ['s-MX-CHH', 's-MX-SON', 's-MX-BCN', 's-MX-BCS', 's-MX-COA', 's-MX-NLE', 's-MX-TAM', 's-MX-SIN', 's-MX-DUR'] },
    { id: 'mx-center', name: 'Central Mexico', items: ['s-MX-DIF', 's-MX-MEX', 's-MX-JAL', 's-MX-PUE', 's-MX-VER', 's-MX-GUA', 's-MX-MIC', 's-MX-QUE', 's-MX-HID', 's-MX-MOR', 's-MX-TLA', 's-MX-ZAC', 's-MX-SLP', 's-MX-AGU', 's-MX-NAY', 's-MX-COL'] },
    { id: 'mx-south', name: 'Southern Mexico', items: ['s-MX-OAX', 's-MX-CHP', 's-MX-YUC', 's-MX-ROO', 's-MX-GRO', 's-MX-TAB', 's-MX-CAM'] },
  ] },
  { id: 'cuba', hard: true, extra: true, name: 'Cuba', items: ['s-CU-01', 's-CU-15', 's-CU-03', 's-CU-16', 's-CU-04', 's-CU-06', 's-CU-05', 's-CU-07', 's-CU-08', 's-CU-09', 's-CU-10', 's-CU-11', 's-CU-12', 's-CU-13', 's-CU-14', 's-CU-99'] },
  { id: 'ca-states', hard: true, extra: true, name: 'Central America', children: [
    { id: 'gt-depts', name: 'Guatemala', items: ['s-GT-PE', 's-GT-HU', 's-GT-QC', 's-GT-AV', 's-GT-BV', 's-GT-IZ', 's-GT-ZA', 's-GT-PR', 's-GT-CQ', 's-GT-JA', 's-GT-JU', 's-GT-SR', 's-GT-GU', 's-GT-SA', 's-GT-CM', 's-GT-ES', 's-GT-SO', 's-GT-TO', 's-GT-QZ', 's-GT-SM', 's-GT-RE', 's-GT-SU'] },
    { id: 'bz-districts', name: 'Belize', items: ['s-BZ-CZL', 's-BZ-OW', 's-BZ-BZ', 's-BZ-CY', 's-BZ-SC', 's-BZ-TOL'] },
    { id: 'hn-depts', name: 'Honduras', items: ['s-HN-CR', 's-HN-AT', 's-HN-IB', 's-HN-CL', 's-HN-GD', 's-HN-OL', 's-HN-YO', 's-HN-SB', 's-HN-CP', 's-HN-OC', 's-HN-LE', 's-HN-IN', 's-HN-LP', 's-HN-CM', 's-HN-FM', 's-HN-EP', 's-HN-CH', 's-HN-VA'] },
    { id: 'sv-depts', name: 'El Salvador', items: ['s-SV-AH', 's-SV-SA', 's-SV-SO', 's-SV-CH', 's-SV-LI', 's-SV-SS', 's-SV-CU', 's-SV-CA', 's-SV-PA', 's-SV-SV', 's-SV-US', 's-SV-SM', 's-SV-MO', 's-SV-UN'] },
    { id: 'ni-depts', name: 'Nicaragua', items: ['s-NI-CI', 's-NI-LE', 's-NI-MN', 's-NI-MS', 's-NI-GR', 's-NI-CA', 's-NI-RI', 's-NI-SJ', 's-NI-NS', 's-NI-MD', 's-NI-ES', 's-NI-JI', 's-NI-MT', 's-NI-BO', 's-NI-CO', 's-NI-AN', 's-NI-AS'] },
    { id: 'cr-provinces', name: 'Costa Rica', items: ['s-CR-G', 's-CR-A', 's-CR-H', 's-CR-SJ', 's-CR-C', 's-CR-L', 's-CR-P'] },
    { id: 'pa-provinces', name: 'Panama', items: ['s-PA-1', 's-PA-4', 's-PA-NB', 's-PA-9', 's-PA-2', 's-PA-6', 's-PA-7', 's-PA-3', 's-PA-8', 's-PA-KY', 's-PA-5', 's-PA-EM'] },
  ] },
  { id: 'water', name: 'Oceans, seas & bays', children: [
    { id: 'oceans', name: 'Oceans & great seas', items: ['w-pacific-ocean', 'w-atlantic-ocean', 'w-arctic-ocean', 'w-gulf-of-mexico', 'w-caribbean-sea', 'w-hudson-bay', 'w-gulf-of-alaska', 'w-bering-sea', 'w-labrador-sea', 'w-beaufort-sea', 'w-baffin-bay', 'w-sargasso-sea', 'w-chukchi-sea'] },
    { id: 'gulfs', name: 'Gulfs & bays', items: ['w-gulf-of-california', 'w-chesapeake-bay', 'w-gulf-of-st-lawrence', 'w-bay-of-fundy', 'w-san-francisco-bay', 'w-james-bay', 'w-bay-of-campeche', 'w-gulf-of-maine', 'w-gulf-of-honduras', 'w-gulf-of-panama', 'w-gulf-of-tehuantepec', 'w-ungava-bay', 'w-foxe-basin', 'w-bristol-bay', 'w-cook-inlet', 'w-delaware-bay', 'w-massachusetts-bay', 'w-monterey-bay', 'w-gulf-of-fonseca'] },
    { id: 'straits', name: 'Straits, channels & sounds', items: ['w-bering-strait', 'w-straits-of-florida', 'w-yucatan-channel', 'w-puget-sound', 'w-davis-strait', 'w-hudson-strait', 'w-northwest-passage', 'w-long-island-sound', 'w-strait-of-juan-de-fuca', 'w-salish-sea', 'w-windward-passage', 'w-cabot-strait', 'w-strait-of-belle-isle', 'w-mona-passage', 'w-prince-william-sound', 'w-pamlico-sound', 'w-norton-sound'] },
  ] },
  { id: 'fresh', name: 'Rivers & lakes', children: [
    { id: 'great-lakes', name: 'The Great Lakes', items: ['l-lake-superior', 'l-lake-michigan', 'l-lake-huron', 'l-lake-erie', 'l-lake-ontario'] },
    { id: 'big-rivers', name: 'Great rivers', items: ['r-mississippi-river', 'r-missouri-river', 'r-rio-grande', 'r-colorado-river', 'r-st-lawrence-river', 'r-ohio-river', 'r-columbia-river', 'r-yukon-river', 'r-mackenzie-river', 'r-hudson-river', 'r-panama-canal'] },
    { id: 'border-rivers', name: 'Rivers that make borders', items: ['r-potomac-river', 'r-red-river', 'r-savannah-river', 'r-connecticut-river', 'r-niagara-river', 'r-ottawa-river', 'r-chattahoochee-river', 'r-wabash-river', 'r-snake-river', 'r-usumacinta-river', 'r-san-juan-river', 'r-coco-river', 'r-saint-john-river'] },
    { id: 'more-rivers', name: 'More rivers', items: ['r-arkansas-river', 'r-tennessee-river', 'r-sacramento-river', 'r-fraser-river', 'r-nelson-river', 'r-platte-river', 'r-susquehanna-river', 'r-yellowstone-river', 'r-peace-river', 'r-saskatchewan-river', 'r-san-joaquin-river', 'r-brazos-river', 'r-pecos-river', 'r-gila-river', 'r-willamette-river', 'r-churchill-river', 'r-athabasca-river', 'r-lempa-river'] },
    { id: 'lakes', name: 'More lakes', items: ['l-great-salt-lake', 'l-lake-tahoe', 'l-great-bear-lake', 'l-great-slave-lake', 'l-lake-winnipeg', 'l-lake-nicaragua', 'l-lake-okeechobee', 'l-lake-champlain', 'l-lake-mead', 'l-lake-powell', 'l-lake-chapala', 'l-lake-athabasca', 'l-lake-of-the-woods', 'l-gatun-lake', 'l-salton-sea', 'w-lake-pontchartrain', 'l-yellowstone-lake', 'l-georgian-bay', 'l-lake-st-clair', 'l-lake-manitoba', 'l-reindeer-lake', 'l-lake-nipigon', 'l-lake-managua', 'l-flathead-lake'] },
  ] },
  { id: 'land', name: 'Mountains & land', children: [
    { id: 'ranges', name: 'Mountain ranges', items: ['g-rocky-mountains', 'g-appalachian-mountains', 'g-sierra-nevada', 'g-cascade-range', 'g-sierra-madre-occidental', 'g-sierra-madre-oriental', 'g-alaska-range', 'g-coast-mountains', 'g-brooks-range', 'g-sierra-madre-del-sur', 'g-black-hills', 'g-adirondack-mountains', 'g-blue-ridge-mountains', 'g-mackenzie-mountains'] },
    { id: 'peaks', name: 'Great peaks', items: ['m-denali', 'm-mount-whitney', 'm-pico-de-orizaba', 'm-mount-logan', 'm-mount-rainier', 'm-popocatepetl', 'm-mauna-kea', 'm-mount-shasta', 'm-mount-elbert', 'm-tajumulco-volcano', 'm-pico-duarte', 'm-mount-hood', 'm-grand-teton', 'm-mount-robson', 'm-cerro-chirripo'] },
    { id: 'deserts', name: 'Deserts, plains & plateaus', items: ['g-great-plains', 'g-sonoran-desert', 'g-mojave-desert', 'g-chihuahuan-desert', 'g-great-basin', 'g-grand-canyon', 'g-death-valley', 'g-yellowstone', 'g-colorado-plateau', 'g-central-valley', 'g-canadian-shield', 'g-mexican-plateau', 'g-mississippi-delta', 'g-ozark-plateau', 'g-atlantic-and-gulf-coastal-plain'] },
    { id: 'peninsulas', name: 'Peninsulas & isthmuses', items: ['g-florida-peninsula', 'g-baja-california-peninsula', 'g-yucatan-peninsula', 'g-isthmus-of-panama', 'g-alaska-peninsula', 'g-labrador-peninsula', 'g-seward-peninsula', 'g-kenai-peninsula', 'g-isthmus-of-tehuantepec', 'g-mosquito-coast'] },
    { id: 'islands', name: 'Islands & archipelagos', items: ['g-hawaiian-islands', 'g-greater-antilles', 'g-lesser-antilles', 'g-hispaniola', 'g-baffin-island', 'g-newfoundland', 'g-vancouver-island', 'g-long-island', 'g-arctic-archipelago', 'g-ellesmere-island', 'g-victoria-island', 'g-kodiak-island', 'g-channel-islands', 'g-cape-breton-island', 'g-haida-gwaii', 'g-alexander-archipelago', 'g-devon-island'] },
  ] },
  { id: 'cities', name: 'Cities', children: [
    { id: 'cities-big', name: 'The biggest cities', items: ['city-new-york', 'city-mexico-city', 'city-los-angeles', 'city-chicago', 'city-toronto', 'city-houston', 'city-miami', 'city-philadelphia', 'city-dallas', 'city-atlanta', 'city-washington', 'city-boston', 'city-guadalajara', 'city-montreal', 'city-monterrey', 'city-phoenix', 'city-detroit', 'city-san-francisco', 'city-seattle', 'city-san-diego'] },
    { id: 'cities-more', name: 'More big cities', items: ['city-minneapolis', 'city-vancouver', 'city-denver', 'city-san-juan', 'city-havana', 'city-santo-domingo', 'city-puebla', 'city-port-au-prince', 'city-guatemala-city', 'city-las-vegas', 'city-tijuana', 'city-san-salvador', 'city-san-jose-cr', 'city-panama-city', 'city-ottawa', 'city-calgary', 'city-edmonton', 'city-kingston', 'city-tegucigalpa', 'city-managua'] },
    { id: 'cities-home', name: 'Close to home', items: ['city-grass-valley', 'city-nevada-city', 'city-sacramento', 'city-san-jose'] },
    { id: 'cities-culture', name: 'Famous cities of any size', items: ['city-new-orleans', 'city-quebec-city', 'city-santa-fe', 'city-honolulu', 'city-anchorage', 'city-nashville', 'city-merida', 'city-oaxaca', 'city-antigua-guatemala', 'city-nuuk', 'city-st-augustine', 'city-acapulco', 'city-halifax', 'city-charleston-sc', 'city-salt-lake-city', 'city-winnipeg'] },
  ] },
];

// The order new places are taught in a daily round, when no topic is chosen:
// a little of everything, biggest and most useful first.
window.PATH = ['big3', 'oceans', 'great-lakes', 'us-west', 'central-america', 'big-rivers', 'ranges', 'cities-big', 'cities-home', 'ca-provinces',
  'greater-antilles', 'us-south', 'gulfs', 'deserts', 'us-midwest', 'peaks', 'us-northeast', 'peninsulas', 'islands',
  'border-rivers', 'mx-center', 'lesser-antilles', 'far-north-atlantic', 'abc-islands', 'straits', 'mx-north', 'mx-south',
  'cities-more', 'lakes', 'more-rivers', 'cities-culture',
  'cuba', 'cr-provinces', 'pa-provinces', 'bz-districts', 'gt-depts', 'sv-depts', 'hn-depts', 'ni-depts'];

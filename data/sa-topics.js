// South America's topics, from big to small. Roots carry region: 'sa' (their children inherit it).
// hard: true marks the fine-grained ones (states and provinces): taught last, and only on Hard (or By age for grown-ups).
// extra: true marks the small countries' departments: off at every level unless ticked in Settings → Today's round.
window.TOPICS.push(
  { id: 'sa-countries', region: 'sa', name: 'Countries', children: [
    { id: 'sa-andean', name: 'The Andes countries', items: ['c-COL', 'c-VEN', 'c-ECU', 'c-PER', 'c-BOL'] },
    { id: 'sa-southern-cone', name: 'The Southern Cone', items: ['c-ARG', 'c-CHL', 'c-URY', 'c-PRY', 'c-FLK'] },
    { id: 'sa-brazil-guianas', name: 'Brazil & the Guianas', items: ['c-BRA', 'c-GUY', 'c-SUR', 'c-GUF'] },
  ] },
  { id: 'brazil', hard: true, region: 'sa', name: 'Brazil', children: [
    { id: 'br-southeast-south', name: 'The Southeast & South', items: ['s-BR-SP', 's-BR-RJ', 's-BR-MG', 's-BR-ES', 's-BR-PR', 's-BR-SC', 's-BR-RS'] },
    { id: 'br-northeast', name: 'The Northeast', items: ['s-BR-BA', 's-BR-PE', 's-BR-CE', 's-BR-MA', 's-BR-PI', 's-BR-RN', 's-BR-PB', 's-BR-AL', 's-BR-SE'] },
    { id: 'br-north', name: 'The North', items: ['s-BR-AM', 's-BR-PA', 's-BR-AC', 's-BR-RO', 's-BR-RR', 's-BR-AP', 's-BR-TO'] },
    { id: 'br-center-west', name: 'The Center-West', items: ['s-BR-MT', 's-BR-MS', 's-BR-GO', 's-BR-DF'] },
  ] },
  { id: 'argentina', hard: true, region: 'sa', name: 'Argentina', children: [
    { id: 'ar-center', name: 'Buenos Aires & the center', items: ['s-AR-C', 's-AR-B', 's-AR-X', 's-AR-S', 's-AR-E', 's-AR-M', 's-AR-J', 's-AR-D', 's-AR-L', 's-AR-F'] },
    { id: 'ar-north', name: 'The North', items: ['s-AR-Y', 's-AR-A', 's-AR-T', 's-AR-K', 's-AR-G', 's-AR-P', 's-AR-H', 's-AR-N', 's-AR-W'] },
    { id: 'ar-patagonia', name: 'Patagonia', items: ['s-AR-Q', 's-AR-R', 's-AR-U', 's-AR-Z', 's-AR-V'] },
  ] },
  { id: 'chile', hard: true, region: 'sa', name: 'Chile', children: [
    { id: 'cl-north', name: 'The North', items: ['s-CL-AP', 's-CL-TA', 's-CL-AN', 's-CL-AT', 's-CL-CO'] },
    { id: 'cl-center', name: 'The Center', items: ['s-CL-VS', 's-CL-RM', 's-CL-LI', 's-CL-ML', 's-CL-NB', 's-CL-BI'] },
    { id: 'cl-south', name: 'The South', items: ['s-CL-AR', 's-CL-LR', 's-CL-LL', 's-CL-AI', 's-CL-MA'] },
  ] },
  { id: 'colombia', hard: true, region: 'sa', name: 'Colombia', children: [
    { id: 'co-caribbean', name: 'The Caribbean coast', items: ['s-CO-LAG', 's-CO-MAG', 's-CO-ATL', 's-CO-BOL', 's-CO-SUC', 's-CO-COR', 's-CO-CES', 's-CO-SAP'] },
    { id: 'co-andes', name: 'The Andes', items: ['s-CO-ANT', 's-CO-CAL', 's-CO-RIS', 's-CO-QUI', 's-CO-TOL', 's-CO-CUN', 's-CO-DC', 's-CO-BOY', 's-CO-SAN', 's-CO-NSA', 's-CO-HUI'] },
    { id: 'co-pacific', name: 'The Pacific & southwest', items: ['s-CO-CHO', 's-CO-VAC', 's-CO-CAU', 's-CO-NAR', 's-CO-PUT'] },
    { id: 'co-east', name: 'The plains & the Amazon', items: ['s-CO-ARA', 's-CO-CAS', 's-CO-MET', 's-CO-VID', 's-CO-GUA', 's-CO-GUV', 's-CO-VAU', 's-CO-CAQ', 's-CO-AMA'] },
  ] },
  { id: 'peru', hard: true, region: 'sa', name: 'Peru', children: [
    { id: 'pe-coast', name: 'The coast', items: ['s-PE-TUM', 's-PE-PIU', 's-PE-LAM', 's-PE-LAL', 's-PE-LIM', 's-PE-LMA', 's-PE-CAL', 's-PE-ICA', 's-PE-ARE', 's-PE-MOQ', 's-PE-TAC'] },
    { id: 'pe-andes', name: 'The Andes', items: ['s-PE-CAJ', 's-PE-ANC', 's-PE-HUC', 's-PE-PAS', 's-PE-JUN', 's-PE-HUV', 's-PE-AYA', 's-PE-APU', 's-PE-CUS', 's-PE-PUN'] },
    { id: 'pe-amazon', name: 'The Amazon', items: ['s-PE-LOR', 's-PE-AMA', 's-PE-SAM', 's-PE-UCA', 's-PE-MDD'] },
  ] },
  { id: 'venezuela', hard: true, region: 'sa', name: 'Venezuela', children: [
    { id: 've-west', name: 'The west & the Andes', items: ['s-VE-V', 's-VE-I', 's-VE-K', 's-VE-U', 's-VE-T', 's-VE-L', 's-VE-S'] },
    { id: 've-center', name: 'Caracas & the center', items: ['s-VE-A', 's-VE-X', 's-VE-M', 's-VE-D', 's-VE-G', 's-VE-H', 's-VE-J', 's-VE-W'] },
    { id: 've-east', name: 'The east & the Orinoco', items: ['s-VE-B', 's-VE-R', 's-VE-O', 's-VE-N', 's-VE-Y', 's-VE-F', 's-VE-Z'] },
    { id: 've-plains', name: 'The plains', items: ['s-VE-C', 's-VE-E', 's-VE-P'] },
  ] },
  { id: 'ecuador', hard: true, extra: true, region: 'sa', name: 'Ecuador', children: [
    { id: 'ec-coast', name: 'The coast & Galápagos', items: ['s-EC-E', 's-EC-M', 's-EC-SE', 's-EC-G', 's-EC-R', 's-EC-O', 's-EC-SD', 's-EC-W'] },
    { id: 'ec-andes', name: 'The Andes', items: ['s-EC-C', 's-EC-I', 's-EC-P', 's-EC-X', 's-EC-T', 's-EC-H', 's-EC-B', 's-EC-F', 's-EC-A', 's-EC-L'] },
    { id: 'ec-amazon', name: 'The Amazon', items: ['s-EC-U', 's-EC-N', 's-EC-D', 's-EC-Y', 's-EC-S', 's-EC-Z'] },
  ] },
  { id: 'bolivia', hard: true, region: 'sa', name: 'Bolivia', items: ['s-BO-L', 's-BO-O', 's-BO-P', 's-BO-H', 's-BO-T', 's-BO-C', 's-BO-S', 's-BO-B', 's-BO-N'] },
  { id: 'paraguay', hard: true, extra: true, region: 'sa', name: 'Paraguay', children: [
    { id: 'py-east', name: 'The east', items: ['s-PY-ASU', 's-PY-11', 's-PY-3', 's-PY-9', 's-PY-12', 's-PY-8', 's-PY-7', 's-PY-6', 's-PY-4', 's-PY-5', 's-PY-10', 's-PY-14', 's-PY-13', 's-PY-2', 's-PY-1'] },
    { id: 'py-chaco', name: 'The Chaco', items: ['s-PY-15', 's-PY-19', 's-PY-16'] },
  ] },
  { id: 'uruguay', hard: true, extra: true, region: 'sa', name: 'Uruguay', items: ['s-UY-MO', 's-UY-CA', 's-UY-SJ', 's-UY-CO', 's-UY-SO', 's-UY-RN', 's-UY-PA', 's-UY-SA', 's-UY-AR', 's-UY-RV', 's-UY-TA', 's-UY-CL', 's-UY-TT', 's-UY-RO', 's-UY-MA', 's-UY-LA', 's-UY-FD', 's-UY-FS', 's-UY-DU'] },
  { id: 'guianas', hard: true, extra: true, region: 'sa', name: 'Guyana & Suriname', children: [
    { id: 'gy-regions', name: 'Guyana', items: ['s-GY-BA', 's-GY-PM', 's-GY-ES', 's-GY-DE', 's-GY-MA', 's-GY-EB', 's-GY-CU', 's-GY-PT', 's-GY-UT', 's-GY-UD'] },
    { id: 'sr-districts', name: 'Suriname', items: ['s-SR-PM', 's-SR-WA', 's-SR-CM', 's-SR-MA', 's-SR-PR', 's-SR-BR', 's-SR-SA', 's-SR-CR', 's-SR-NI', 's-SR-SI'] },
  ] },
  { id: 'sa-water', region: 'sa', name: 'Oceans, seas & lakes', children: [
    { id: 'sa-seas', name: 'Oceans, seas & straits', items: ['w-south-atlantic-ocean', 'w-south-pacific-ocean', 'w-scotia-sea', 'w-drake-passage', 'w-strait-of-magellan', 'w-beagle-channel', 'w-rio-de-la-plata', 'w-gulf-of-guayaquil', 'w-gulf-of-san-jorge', 'w-gulf-of-san-matias', 'w-gulf-of-penas', 'w-lake-maracaibo', 'w-lagoa-dos-patos'] },
    { id: 'sa-lakes', name: 'Lakes', items: ['l-lake-titicaca', 'l-lake-poopo', 'l-lake-argentino', 'l-lake-viedma', 'l-nahuel-huapi-lake', 'l-general-carrera-lake', 'l-lake-llanquihue', 'l-itaipu-reservoir', 'l-guri-reservoir', 'l-mirim-lagoon', 'l-mar-chiquita'] },
  ] },
  { id: 'sa-rivers', region: 'sa', name: 'Rivers', children: [
    { id: 'sa-big-rivers', name: 'Great rivers', items: ['r-amazon-river', 'r-orinoco-river', 'r-parana-river', 'r-uruguay-river', 'r-sao-francisco-river', 'r-madeira-river', 'r-rio-negro', 'r-magdalena-river', 'r-tocantins-river'] },
    { id: 'sa-amazon-branches', name: 'Rivers of the Amazon', items: ['r-araguaia-river', 'r-xingu-river', 'r-tapajos-river', 'r-purus-river', 'r-jurua-river', 'r-japura-river', 'r-putumayo-river', 'r-napo-river', 'r-maranon-river', 'r-ucayali-river', 'r-mamore-river', 'r-beni-river'] },
    { id: 'sa-more-rivers', name: 'More rivers', items: ['r-meta-river', 'r-apure-river', 'r-caroni-river', 'r-essequibo-river', 'r-courantyne-river', 'r-maroni-river', 'r-pilcomayo-river', 'r-parnaiba-river', 'r-colorado-river-argentina', 'r-negro-river-argentina', 'r-chubut-river', 'r-biobio-river'] },
  ] },
  { id: 'sa-land', region: 'sa', name: 'Mountains & land', children: [
    { id: 'sa-regions', name: 'Mountains, plains & deserts', items: ['g-andes', 'g-amazon-basin', 'g-guiana-highlands', 'g-brazilian-highlands', 'g-serra-do-mar', 'g-merida-range', 'g-altiplano', 'g-salar-de-uyuni', 'g-atacama-desert', 'g-caatinga', 'g-llanos', 'g-pantanal', 'g-gran-chaco', 'g-pampas', 'g-patagonia'] },
    { id: 'sa-wonders', name: 'Islands, capes & wonders', items: ['g-tierra-del-fuego', 'g-galapagos-islands', 'g-juan-fernandez-islands', 'g-chiloe-island', 'g-marajo-island', 'g-valdes-peninsula', 'g-guajira-peninsula', 'g-cape-horn', 'g-angel-falls', 'g-iguazu-falls', 'g-machu-picchu'] },
    { id: 'sa-peaks', name: 'Mountains & volcanoes', items: ['m-aconcagua', 'm-ojos-del-salado', 'm-huascaran', 'm-chimborazo', 'm-pico-cristobal-colon', 'm-pico-bolivar', 'm-mount-roraima', 'm-pico-da-neblina', 'm-mount-fitz-roy', 'm-torres-del-paine', 'm-sajama', 'm-illimani', 'm-llullaillaco', 'm-villarrica-volcano', 'm-nevado-del-ruiz'] },
  ] },
  { id: 'sa-cities', region: 'sa', name: 'Cities', children: [
    { id: 'sa-cities-big', name: 'The biggest cities', items: ['city-sao-paulo', 'city-buenos-aires', 'city-rio-de-janeiro', 'city-lima', 'city-bogota', 'city-santiago', 'city-belo-horizonte', 'city-caracas', 'city-brasilia', 'city-salvador', 'city-medellin', 'city-quito', 'city-montevideo'] },
    { id: 'sa-cities-more', name: 'More big cities', items: ['city-porto-alegre', 'city-recife', 'city-fortaleza', 'city-guayaquil', 'city-curitiba', 'city-cali', 'city-maracaibo', 'city-belem', 'city-manaus', 'city-asuncion', 'city-la-paz', 'city-cordoba', 'city-santa-cruz-bolivia'] },
    { id: 'sa-cities-famous', name: 'Famous cities of any size', items: ['city-cusco', 'city-cartagena', 'city-valparaiso', 'city-ushuaia', 'city-sucre', 'city-potosi', 'city-punta-arenas', 'city-iquitos', 'city-mendoza', 'city-arequipa', 'city-georgetown', 'city-paramaribo', 'city-cayenne', 'city-stanley'] },
  ] },
);
// The order new South American places are introduced in.
window.PATH.push('sa-andean', 'sa-southern-cone', 'sa-brazil-guianas', 'sa-seas', 'sa-big-rivers', 'sa-regions', 'sa-cities-big',
  'br-southeast-south', 'ar-center', 'cl-center', 'sa-wonders', 'sa-lakes', 'br-northeast', 'cl-north', 'sa-peaks', 'ar-patagonia',
  'br-north', 'cl-south', 'sa-amazon-branches', 'sa-cities-more', 'ar-north', 'br-center-west', 'sa-more-rivers', 'sa-cities-famous',
  'pe-coast', 'co-andes', 'co-caribbean', 'pe-andes', 'co-pacific', 'pe-amazon', 'co-east',
  'bolivia', 've-center', 'ec-andes', 've-west', 'ec-coast', 'uruguay', 've-east', 'ec-amazon', 'py-east', 've-plains', 'py-chaco', 'gy-regions', 'sr-districts');

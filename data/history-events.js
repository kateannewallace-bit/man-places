// "How the U.S. grew": stops on the time slider, who claimed the land around the U.S., and quiz items.
// U.S. state and territory shapes come from data/history.js (Newberry Library). Numbers like 73 are its record IDs.
// Dates are written yyyymmdd.

// Who could hold land, and the name a map key shows.
window.HIST_WHO = {
  us: 'United States', britain: 'Britain', canada: 'Canada', spain: 'Spain', france: 'France', mexico: 'Mexico',
  russia: 'Russia', indep: 'Independent country', shared: 'Shared by the U.S. and Britain',
  contested: 'Claimed by several countries', disputed: 'Disputed border',
};

// Land outside the U.S., drawn underneath it. Later entries paint over earlier ones; the U.S. paints over all.
// shape: 'nb:<record>' borrows a Newberry outline, 'geo:<id>' a country from the main map, 'box:<name>' a hand-drawn area.
window.HIST_CLAIMS = [
  { shape: 'geo:c-CAN', who: 'britain', from: 17830101, to: 18670630, name: 'British North America',
    note: 'British colonies and the Hudson’s Bay Company’s Rupert’s Land. Canada as a country began in 1867 with four provinces and grew to fill this area by 1949; this map colors it all one way.', src: ['Rupert\'s Land', 'British North America', 'Canadian Confederation'] },
  { shape: 'geo:c-CAN', who: 'canada', from: 18670701, to: 99999999, name: 'Canada',
    note: 'The Dominion of Canada began on July 1, 1867, with Ontario, Quebec, Nova Scotia and New Brunswick. Rupert’s Land joined in 1870, British Columbia in 1871 and Newfoundland only in 1949.', src: ['Canadian Confederation'] },
  { shape: 'nb:1', who: 'russia', from: 17830101, to: 18670329, name: 'Russian America',
    note: 'Russian fur traders worked the coasts from the 1740s; the Russian-American Company ran the colony from 1799. Russia never controlled most of the interior, which stayed in the hands of Alaska Native peoples.', src: ['Russian America', 'Russian-American Company'] },
  { shape: 'geo:c-MEX', who: 'spain', from: 17830101, to: 18210927, name: 'New Spain',
    note: 'The Viceroyalty of New Spain, ruled from Mexico City for three centuries.', src: ['New Spain', 'Mexican War of Independence'] },
  { shape: 'geo:c-MEX', who: 'mexico', from: 18210928, to: 99999999, name: 'Mexico',
    note: 'Mexico won independence from Spain in 1821.', src: ['Mexican War of Independence', 'Gadsden Purchase'] },
  { shape: ['geo:c-GTM', 'geo:c-SLV', 'geo:c-HND', 'geo:c-NIC', 'geo:c-CRI'], who: 'spain', from: 17830101, to: 18210927, name: 'Captaincy General of Guatemala',
    note: 'Spain’s Central American lands. They broke away in 1821, joined Mexico briefly, then formed the Federal Republic of Central America (1823–1841).', src: ['Captaincy General of Guatemala', 'Federal Republic of Central America'] },
  { shape: 'nb:114', who: 'spain', from: 17830101, to: 18210927, name: 'New Spain: California and New Mexico',
    note: 'Spain’s far north: missions and forts along the California coast (from 1769) and old settlements along the Rio Grande around Santa Fe (founded about 1610).', src: ['Spanish missions in California', 'Santa Fe de Nuevo México'] },
  { shape: 'nb:114', who: 'mexico', from: 18210928, to: 18480703, name: 'Mexico: Alta California and New Mexico',
    note: 'The northern part of Mexico, thinly settled by Mexicans; Native nations lived across most of it.', src: ['Alta California', 'Mexican Cession', 'Indigenous peoples of California'] },
  { shape: 'nb:45', who: 'spain', from: 17830101, to: 18210927, name: 'New Spain', note: '' },
  { shape: 'nb:45', who: 'mexico', from: 18210928, to: 18531229, name: 'Mexico', note: 'Sold to the United States in the Gadsden Purchase, 1853.', src: ['Mexican War of Independence', 'Gadsden Purchase'] },
  { shape: 'nb:165', who: 'spain', from: 17830101, to: 18210927, name: 'Spanish Texas', note: 'A thinly settled frontier province of New Spain.', src: ['Spanish Texas'] },
  { shape: 'nb:165', who: 'mexico', from: 18210928, to: 18360301, name: 'Mexican Texas',
    note: 'Part of the Mexican state of Coahuila y Tejas. Mexico invited American settlers in the 1820s; by 1835 they far outnumbered Mexican Tejanos.', src: ['Mexican Texas'] },
  { shape: 'nb:73', who: 'spain', from: 17830101, to: 18000930, name: 'Spanish Louisiana',
    note: 'France gave Louisiana to Spain in 1762. Spain held it until a secret treaty returned it to France in 1800.', src: ['Louisiana (New Spain)', 'Third Treaty of San Ildefonso'] },
  { shape: 'nb:73', who: 'france', from: 18001001, to: 18030429, name: 'French Louisiana',
    note: 'Napoleon got Louisiana back from Spain in a secret treaty in 1800, hoping to rebuild a French empire in America. Spanish officials kept running it until 1803.', src: ['Third Treaty of San Ildefonso', 'Louisiana Purchase'] },
  { shape: 'nb:41', who: 'spain', from: 17830903, to: 18190221, name: 'Spanish Florida',
    note: 'Spain held Florida from 1565 to 1763, gave it to Britain, and got it back in 1783.', src: ['Spanish Florida'] },
  { shape: 'box:west-florida', who: 'spain', from: 17830903, to: 18130415, name: 'Spanish West Florida',
    note: 'The Gulf coast between the Mississippi and Perdido rivers. The U.S. said it came with Louisiana; Spain disagreed. Americans took Baton Rouge in 1810 and Mobile in 1813.', src: ['West Florida'] },
  { shape: 'nb:150', who: 'contested', from: 17830101, to: 18041000, name: 'The Pacific Northwest',
    note: 'Spain, Britain, Russia and later the United States all claimed this coast. The people who actually lived there were Chinook, Coast Salish, Nez Perce, Cayuse and many other nations.', src: ['Oregon Country', 'Indigenous peoples of the Northwest Coast', 'Cayuse people'] },
  { shape: 'nb:169', who: 'disputed', from: 17830101, to: 18041000, name: 'The Red River country',
    note: 'Where Louisiana ended and British land began was unclear until 1818, when the 49th parallel was agreed. Ojibwe, Dakota, Cree and Métis people lived here.', src: ['Treaty of 1818', 'Red River of the North'] },
  { shape: 'nb:46', who: 'indep', from: 18100101, to: 18930116, name: 'Kingdom of Hawaii',
    note: 'Kamehameha I united the islands by 1810. The kingdom was an independent country with treaties and embassies abroad.', src: ['Kingdom of Hawaii', 'Kamehameha I'] },
  { shape: 'nb:46', who: 'indep', from: 18930117, to: 18980706, name: 'Republic of Hawaii',
    note: 'In 1893 American and European businessmen, backed by U.S. Marines, overthrew Queen Liliʻuokalani. They declared a republic in 1894 and asked to join the United States.', src: ['Overthrow of the Hawaiian Kingdom', 'Republic of Hawaii'] },
  { shape: 'geo:c-CUB', who: 'spain', from: 17830101, to: 18981209, name: 'Spanish Cuba', note: 'Spanish from 1511 to 1898.', src: ['Captaincy General of Cuba', 'Spanish–American War'] },
  { shape: 'geo:c-PRI', who: 'spain', from: 17830101, to: 18981209, name: 'Spanish Puerto Rico', note: 'Spanish from 1508 to 1898.', src: ['Puerto Rico'] },
  { shape: 'geo:c-PRI', who: 'us', from: 18981210, to: 99999999, name: 'Puerto Rico',
    note: 'Spain gave Puerto Rico to the United States after the Spanish–American War of 1898. Puerto Ricans have been U.S. citizens since 1917; it is a territory, not a state.', src: ['Puerto Rico', 'Spanish–American War'] },
];
// Hand-drawn areas ('box:') are defined in tools/build_history.py.
// How Newberry's "other" areas are shown.
window.HIST_OTHER = {
  150: date => date < 18181020 ? 'contested' : 'shared', // Oregon Country
  165: () => 'indep',   // Republic of Texas
  203: () => 'indep',   // Vermont Republic
  169: () => 'disputed',
  37: null,             // Deseret: a proposed state that overlaps Utah; left off
};

// Stops on the slider. The map is drawn as it stood on that date.
window.HIST_STOPS = [
  { date: 17830903, title: 'Treaty of Paris',
    src: ['Treaty of Paris (1783)', 'Royal Proclamation of 1763', 'Western Confederacy', 'Five Civilized Tribes'],
    text: 'Britain recognizes the United States. The new country reaches west to the Mississippi River. Spain holds Florida and everything west of the Mississippi; Britain keeps Canada.',
    people: 'Almost all the land west of the Appalachians was still Native country: Shawnee, Miami, Lenape (Delaware), Cherokee, Muscogee (Creek), Choctaw, Chickasaw and many more. The treaty was made without them.' },
  { date: 17870713, title: 'The Northwest Territory',
    src: ['Northwest Ordinance', 'Northwest Indian War', 'Treaty of Greenville', 'Constitution of the United States', 'Articles of Confederation'],
    text: 'Congress organizes the land north of the Ohio River and sets the rule that new states join as equals of the old ones. Slavery is banned there. In September, the Constitutional Convention in Philadelphia finishes the Constitution, which replaces the Articles of Confederation in 1789.',
    people: 'The Shawnee, Miami and their allies defeated U.S. armies in 1790 and 1791, then lost at Fallen Timbers in 1794 and gave up most of Ohio in the Treaty of Greenville.' },
  { date: 17910304, title: 'Vermont joins',
    src: ['Vermont Republic'],
    text: 'Vermont, an independent republic since 1777, becomes the 14th state: the first new one after the original thirteen.' },
  { date: 18001001, title: 'Louisiana goes back to France',
    src: ['Third Treaty of San Ildefonso'],
    text: 'In a secret treaty, Spain returns Louisiana to France. Napoleon dreams of a new French empire in America; Americans fear losing the port of New Orleans.' },
  { date: 18031220, title: 'The Louisiana Purchase',
    src: ['Louisiana Purchase', 'Lewis and Clark Expedition', 'Plains Indians', 'Cheyenne'],
    text: 'The United States buys Louisiana from France for $15 million, about 3 cents an acre, and doubles in size. Lewis and Clark set out to explore it in 1804.',
    people: 'France sold its claim, not the land itself. Osage, Lakota, Pawnee, Cheyenne, Crow and dozens of other nations lived there; the U.S. took the land from them, by treaty and by force, over the next century.' },
  { date: 18181020, title: 'The 49th parallel',
    src: ['Treaty of 1818'],
    text: 'The U.S. and Britain agree on a border along the 49th parallel from Lake of the Woods to the Rocky Mountains, and agree to share the Oregon Country.' },
  { date: 18190222, title: 'Spain gives up Florida',
    src: ['Adams–Onís Treaty', 'Seminole Wars', 'Seminole Tribe of Florida'],
    text: 'In the Adams–Onís Treaty, Spain gives Florida to the United States and a border is drawn all the way to the Pacific. The U.S. gives up its claim to Texas.',
    people: 'The Seminole fought three wars against removal from Florida. Some were never removed, and the Seminole Tribe of Florida is still there.' },
  { date: 18210928, title: 'Mexico is independent',
    src: ['Mexican War of Independence', 'Missouri Compromise'],
    text: 'Mexico wins its independence from Spain and inherits Spain’s lands from Texas to California. Missouri joins the U.S. the same summer as a slave state; under the Missouri Compromise, slavery is banned in the rest of the Louisiana Purchase north of 36°30′.' },
  { date: 18300528, title: 'The Indian Removal Act',
    src: ['Indian Removal Act', 'Trail of Tears'],
    text: 'Congress lets President Andrew Jackson force Native nations in the East to move west of the Mississippi, to Indian Territory (now Oklahoma).',
    people: 'The Cherokee, Muscogee (Creek), Seminole, Chickasaw and Choctaw were driven out of their homelands in the 1830s. Thousands died on the way, on what the Cherokee call the Trail of Tears.' },
  { date: 18360421, title: 'The Republic of Texas',
    src: ['Texas Revolution', 'Battle of the Alamo', 'Battle of San Jacinto', 'Republic of Texas'],
    text: 'Texas breaks away from Mexico. After the Alamo falls in March, Texans win at San Jacinto in April, and Texas becomes an independent country for nearly ten years.' },
  { date: 18451229, title: 'Texas joins the U.S.',
    src: ['Texas annexation'],
    text: 'Texas, where slavery is legal, becomes the 28th state. Mexico, which had outlawed slavery, had never accepted Texan independence, and a war follows within months.' },
  { date: 18460615, title: 'The Oregon Treaty',
    src: ['Oregon Treaty', 'Oregon Trail'],
    text: 'The U.S. and Britain split the Oregon Country along the 49th parallel to the Pacific. Settlers had been pouring in on the Oregon Trail.' },
  { date: 18480704, title: 'The Mexican Cession',
    src: ['Treaty of Guadalupe Hidalgo', 'Mexican Cession', 'California gold rush', 'Compromise of 1850', 'Indigenous peoples of California', 'Navajo', 'Paiute', 'Tohono Oʼodham'],
    text: 'After the Mexican–American War, Mexico gives up about half its land, including California, for $15 million. Gold had just been found in California. Whether slavery would spread into the new land split the country; in 1850 California joined as a free state.',
    people: 'Tens of thousands of Mexicans woke up in a new country. Diné (Navajo), Apache, Ute, Paiute, Tohono O’odham and many California peoples lived on most of this land.' },
  { date: 18531230, title: 'The Gadsden Purchase',
    src: ['Gadsden Purchase'],
    text: 'The U.S. buys a strip of desert from Mexico for $10 million, for a railroad route to California. The border with Mexico is now the one we know.' },
  { date: 18610302, title: 'Territories fill the West',
    src: ['Confederate States of America', 'Dakota Territory', 'Nevada Territory', 'Colorado Territory', 'Thirteenth Amendment to the United States Constitution', 'Slavery in the United States'],
    text: 'Seven slave states have left the Union and formed the Confederacy to protect slavery; four more will follow, and the Civil War begins in April. Congress creates the Dakota, Nevada and Colorado territories.' },
  { date: 18670701, title: 'Alaska, and Canada',
    src: ['Alaska Purchase', 'Canadian Confederation', 'Alaska Natives'],
    text: 'The U.S. buys Alaska from Russia for $7.2 million, about 2 cents an acre. Three months later, Canada becomes a country.',
    people: 'Iñupiat, Yup’ik, Unangax̂ (Aleut), Tlingit, Haida and Athabascan peoples had lived in Alaska for thousands of years; Russia controlled only a few coastal posts.' },
  { date: 18900710, title: 'Six new states',
    src: ['Admission to the Union', 'Oklahoma Territory', 'List of U.S. states by date of admission to the Union', 'Idaho', 'Wyoming'],
    text: 'North Dakota, South Dakota, Montana and Washington join in 1889; Idaho and Wyoming in 1890. Indian Territory is cut down to make Oklahoma Territory.' },
  { date: 18981210, title: '1898: Hawaii, and an empire',
    src: ['Newlands Resolution', 'Treaty of Paris (1898)'],
    text: 'The U.S. annexes Hawaii in July. After the Spanish–American War, Spain gives up Cuba and hands Puerto Rico, Guam and the Philippines to the United States.' },
  { date: 19120214, title: 'Forty-eight states',
    src: ['Admission to the Union'],
    text: 'New Mexico and Arizona become states, and the lower 48 are complete.' },
  { date: 19590821, title: 'Fifty states',
    src: ['Alaska Statehood Act', 'Hawaii Admission Act'],
    text: 'Alaska (January) and Hawaii (August) become the 49th and 50th states.' },
];

// Quiz items. 'where' = find it on the map as it stood on `date`; 'from' = who the U.S. got it from; 'year' = when.
// 'who' items ask who claimed a highlighted area on a date.
window.HIST_ITEMS = {
  'h-northwest-territory': { src: ['Northwest Territory', 'Northwest Ordinance', 'Western Confederacy', 'Council of Three Fires', 'Ho-Chunk', 'Meskwaki', 'Sauk people'], name: 'Northwest Territory', rec: 139, date: 17870713, year: 1787,
    sub: 'Organized 1787', skills: ['where', 'year'],
    facts: [
      ['history', 'Britain gave up this land in 1783. Virginia, New York, Massachusetts and Connecticut had claimed parts of it and handed their claims to Congress.'],
      ['law', 'The Northwest Ordinance of 1787 set the rule that new states would join as equals of the original thirteen, banned slavery here and encouraged public schools.'],
      ['now', 'Ohio, Indiana, Illinois, Michigan, Wisconsin and part of Minnesota.'],
      ['people', 'Shawnee, Miami, Lenape, Potawatomi, Ojibwe, Odawa, Wyandot, Ho-Chunk, Sauk and Meskwaki nations lived here and fought to keep it.'],
    ] },
  'h-louisiana': { src: ['Louisiana Purchase', 'Lewis and Clark Expedition', 'Sacagawea', 'Plains Indians', 'Cheyenne', 'Ioway'], name: 'Louisiana Purchase', rec: 73, date: 18031220, year: 1803, from: 'France',
    sub: 'Bought from France · 1803', skills: ['where', 'from', 'year'],
    facts: [
      ['price', '$15 million for about 828,000 square miles: roughly 3 cents an acre.'],
      ['history', 'Napoleon sold it after his army failed to retake Haiti and as war with Britain loomed. President Jefferson had only hoped to buy New Orleans.'],
      ['now', 'All or part of 15 states, from Louisiana to Montana.'],
      ['people', 'Osage, Lakota, Pawnee, Omaha, Kansa, Ioway, Cheyenne, Crow, Blackfeet and many other nations. France sold a claim; the land was still theirs.'],
      ['fact', 'Lewis and Clark’s expedition (1804–1806) crossed it and went on to the Pacific, guided in part by Sacagawea, a Lemhi Shoshone woman.'],
    ] },
  'h-florida': { src: ['Adams–Onís Treaty', 'Seminole Wars', 'Seminole Tribe of Florida'], name: 'Florida', rec: 41, date: 18190222, year: 1819, from: 'Spain',
    sub: 'From Spain · 1819', skills: ['where', 'from', 'year'],
    facts: [
      ['history', 'After Andrew Jackson’s army invaded in 1818, Spain gave up Florida in the Adams–Onís Treaty. The U.S. agreed to pay up to $5 million of its citizens’ claims against Spain.'],
      ['border', 'The same treaty drew a border all the way to the Pacific, and the U.S. gave up any claim to Texas.'],
      ['now', 'Florida, and the Gulf coast of Alabama and Mississippi taken earlier. Florida became a state in 1845.'],
      ['people', 'The Seminole fought three wars against removal. Some were never removed, and the Seminole Tribe of Florida is still there.'],
    ] },
  'h-indian-territory': { src: ['Indian Territory', 'Indian Removal Act', 'Trail of Tears', 'Oklahoma'], name: 'Indian Territory', rec: 64, date: 18400701, year: 1830,
    sub: 'Removal under the Act of 1830', skills: ['where', 'year'],
    facts: [
      ['history', 'The Indian Removal Act of 1830 let President Andrew Jackson force Native nations out of the Southeast to land west of Arkansas.'],
      ['people', 'The Cherokee, Muscogee (Creek), Seminole, Chickasaw and Choctaw. Thousands died on the forced marches; the Cherokee call theirs the Trail of Tears (1838–39).'],
      ['now', 'Eastern Oklahoma. The territory was cut down again and again, and became part of the state of Oklahoma in 1907.'],
      ['name', '“Oklahoma” comes from the Choctaw words okla humma, “red people.”'],
    ] },
  'h-texas': { src: ['Republic of Texas', 'Texas Revolution', 'Sam Houston', 'Texas annexation'], name: 'Republic of Texas', rec: 165, date: 18360421, year: 1836, from: 'Mexico',
    fromQ: 'Texas broke away from which country?', sub: 'Independent 1836–1845', skills: ['where', 'from', 'year'],
    facts: [
      ['history', 'Texas declared independence on March 2, 1836. The Alamo fell four days later; Texans won at San Jacinto on April 21.'],
      ['people', 'Most settlers had come from the U.S. South, many with enslaved people, and clashed with Mexico’s government over slavery, taxes and power. Tejanos fought on both sides.'],
      ['history', 'Texas was its own country for nearly ten years, with Sam Houston as its first president, and joined the U.S. on December 29, 1845.'],
      ['border', 'Texas claimed land all the way to the Rio Grande, including half of New Mexico. Mexico never agreed, and the dispute started the Mexican–American War.'],
    ] },
  'h-oregon-country': { src: ['Oregon Country', 'Treaty of 1818', 'Hudson\'s Bay Company', 'Fort Vancouver', 'Oregon boundary dispute', 'Cayuse people', 'Shoshone'], name: 'Oregon Country', rec: 150, date: 18300701, year: 1818,
    sub: 'Shared by the U.S. and Britain, 1818–1846', skills: ['where', 'shared', 'year'],
    facts: [
      ['history', 'Spain, Russia, Britain and the U.S. all claimed it. In 1818 the U.S. and Britain agreed to share it; Spain dropped out in 1819 and Russia in 1824.'],
      ['history', 'Britain’s Hudson’s Bay Company ran the fur trade from Fort Vancouver. From the 1840s American farmers arrived on the Oregon Trail.'],
      ['fact', '“Fifty-four forty or fight!” Some Americans wanted everything up to 54°40′ north. In the end the two countries split it at the 49th parallel.'],
      ['people', 'Chinook, Coast Salish, Nez Perce, Cayuse, Shoshone and many other nations.'],
    ] },
  'h-oregon': { src: ['Oregon Treaty', 'Oregon Territory', 'Plateau Indians', 'Cayuse people', 'Yakama', 'Indigenous peoples of the Northwest Coast'], name: 'Oregon Treaty land', rec: 154, date: 18460615, year: 1846, from: 'Britain',
    fromQ: 'Who split the Oregon Country with the U.S.?', sub: 'From the Oregon Treaty with Britain · 1846', skills: ['where', 'from', 'year'],
    facts: [
      ['history', 'The Oregon Treaty of June 15, 1846, ended the sharing. The U.S. got everything south of the 49th parallel except the tip of Vancouver Island.'],
      ['now', 'Oregon, Washington, Idaho, and parts of Montana and Wyoming.'],
      ['people', 'Nez Perce, Cayuse, Yakama, Chinook, Coast Salish and other nations, many of whom were later forced onto reservations.'],
    ] },
  'h-mexican-cession': { src: ['Treaty of Guadalupe Hidalgo', 'Mexican Cession', 'California gold rush', 'Indigenous peoples of California', 'Navajo', 'Paiute'], name: 'Mexican Cession', rec: 114, date: 18480704, year: 1848, from: 'Mexico',
    sub: 'From Mexico after the Mexican–American War · 1848', skills: ['where', 'from', 'year'],
    facts: [
      ['history', 'The Treaty of Guadalupe Hidalgo ended the Mexican–American War (1846–1848). Mexico lost about half its land, counting Texas.'],
      ['price', 'The U.S. paid $15 million and took on $3.25 million of Mexico’s debts to Americans.'],
      ['now', 'California, Nevada and Utah, most of Arizona, and parts of New Mexico, Colorado and Wyoming.'],
      ['fact', 'Gold was found at Sutter’s Mill in California nine days before the treaty was signed. Neither side knew.'],
      ['people', 'Tens of thousands of Mexicans, and Diné (Navajo), Apache, Ute, Paiute, Chumash, Miwok and many other nations.'],
    ] },
  'h-gadsden': { src: ['Gadsden Purchase'], name: 'Gadsden Purchase', rec: 45, date: 18531230, year: 1853, from: 'Mexico',
    sub: 'Bought from Mexico · 1853', skills: ['where', 'from', 'year'],
    facts: [
      ['price', '$10 million for about 30,000 square miles.'],
      ['history', 'The U.S. wanted flat land for a railroad to California along a southern route. James Gadsden, the American minister to Mexico, made the deal.'],
      ['now', 'Southern Arizona, including Tucson, and the southwest corner of New Mexico.'],
      ['people', 'The new border cut the Tohono O’odham homeland in two; it still does.'],
    ] },
  'h-alaska': { src: ['Alaska Purchase', 'Alaska Statehood Act', 'Alaska Natives'], name: 'Alaska Purchase', rec: 1, date: 18670701, year: 1867, from: 'Russia',
    sub: 'Bought from Russia · 1867', skills: ['where', 'from', 'year'],
    facts: [
      ['price', '$7.2 million: about 2 cents an acre.'],
      ['history', 'Russia found the colony hard to defend and less and less profitable. Secretary of State William Seward made the deal; critics called it “Seward’s Folly.”'],
      ['history', 'Gold was found in the 1890s, and Alaska became the 49th state on January 3, 1959.'],
      ['people', 'Iñupiat, Yup’ik, Unangax̂ (Aleut), Tlingit, Haida and Athabascan peoples. Russia had controlled only a few posts on the coast.'],
    ] },
  'h-hawaii': { src: ['Kingdom of Hawaii', 'Overthrow of the Hawaiian Kingdom', 'Newlands Resolution', 'Apology Resolution', 'Hawaii Admission Act'], name: 'Hawaii', rec: 46, date: 18981210, year: 1898, from: 'Hawaii, an independent country',
    fromQ: 'Before 1898, Hawaii belonged to…', sub: 'Annexed · 1898', skills: ['where', 'from', 'year'],
    facts: [
      ['history', 'Kamehameha I united the islands by 1810. In 1893 American and European businessmen, backed by U.S. Marines, overthrew Queen Liliʻuokalani.'],
      ['history', 'Congress annexed Hawaii on July 7, 1898, during the Spanish–American War. In 1993 Congress formally apologized for the overthrow.'],
      ['now', 'The 50th state, since August 21, 1959.'],
    ] },
  // Who claimed it?
  'h-who-louisiana-1790': { name: 'The land west of the Mississippi, 1790', shape: 'nb:73', date: 17900701, year: 1790, who: 'spain', skills: ['who'] },
  'h-who-ohio-1790': { name: 'The Ohio country, 1790', shape: 'nb:140', date: 17900701, year: 1790, who: 'us', skills: ['who'] },
  'h-who-louisiana-1802': { name: 'Louisiana, 1802', shape: 'nb:73', date: 18020701, year: 1802, who: 'france', skills: ['who'] },
  'h-who-florida-1810': { name: 'Florida, 1810', shape: 'nb:41', date: 18100701, year: 1810, who: 'spain', skills: ['who'] },
  'h-who-california-1800': { name: 'California, 1800', shape: 'nb:114', date: 18000701, year: 1800, who: 'spain', skills: ['who'] },
  'h-who-california-1840': { name: 'California, 1840', shape: 'nb:114', date: 18400701, year: 1840, who: 'mexico', skills: ['who'] },
  'h-who-texas-1830': { name: 'Texas, 1830', shape: 'nb:165', date: 18300701, year: 1830, who: 'mexico', skills: ['who'] },
  'h-who-alaska-1850': { name: 'Alaska, 1850', shape: 'nb:1', date: 18500701, year: 1850, who: 'russia', skills: ['who'] },
  'h-who-canada-1850': { name: 'Canada, 1850', shape: 'geo:c-CAN', date: 18500701, year: 1850, who: 'britain', skills: ['who'] },
};
// The order new items are taught.
window.HIST_PATH = ['h-who-louisiana-1790', 'h-northwest-territory', 'h-who-ohio-1790', 'h-louisiana', 'h-who-louisiana-1802',
  'h-who-florida-1810', 'h-florida', 'h-who-california-1800', 'h-who-texas-1830', 'h-indian-territory', 'h-texas', 'h-oregon-country',
  'h-who-california-1840', 'h-oregon', 'h-mexican-cession', 'h-gadsden', 'h-who-alaska-1850', 'h-who-canada-1850', 'h-alaska', 'h-hawaii'];

// ---------- Before 1783: the colonies, and the Civil War ----------
// No state-level outlines exist before 1783, so each colony is drawn with its state's later border (Newberry), from
// the year it was founded. At first only the coast was settled; the rest was Native land the colony claimed.
window.HIST_WHO.england = 'England';
window.HIST_WHO.netherlands = 'Dutch Republic';
window.HIST_WHO.sweden = 'Sweden';
window.HIST_WHO.csa = 'Confederate States';
(function () {
  const UNION = 17070501, INDEP = 17760704, END = 17830902;
  // [shapes, [[from, who, name], …], note, sources]. Each period runs to the next one; the last to 1783.
  const COLONIES = [
    [['nb:202', 'nb:218'], [[16070514, 'england', 'Virginia']],
      'Jamestown, founded in 1607, was the first permanent English settlement in the Americas. In 1619 Virginia’s House of Burgesses met, the first elected assembly in the Americas, and the first recorded Africans in English America arrived, about 20 people taken from a slave ship.',
      ['Jamestown, Virginia', 'Colony of Virginia', 'Slavery in the colonial history of the United States']],
    [['nb:80'], [[16201101, 'england', 'Massachusetts']],
      'Pilgrims from the Mayflower founded Plymouth Colony in 1620, helped by the Wampanoag leader Massasoit and by Squanto. Puritans founded the Massachusetts Bay Colony nearby in 1628; the two were joined in 1691.',
      ['Plymouth Colony', 'Massachusetts Bay Colony', 'Province of Massachusetts Bay']],
    [['nb:128'], [[16230101, 'england', 'New Hampshire']],
      'Settlers lived on the New Hampshire coast from 1623. It was named in 1629, after Hampshire in England, and became its own royal colony in 1679.',
      ['Province of New Hampshire']],
    [['nb:144'], [[16240501, 'netherlands', 'New Netherland'], [16640908, 'england', 'New York']],
      'The Dutch made New Netherland a province in 1624, with New Amsterdam on Manhattan. England took it in 1664 and renamed it New York, after the Duke of York.',
      ['New Netherland', 'New Amsterdam', 'Province of New York']],
    [['nb:129'], [[16240501, 'netherlands', 'New Netherland'], [16640908, 'england', 'New Jersey']],
      'Part of Dutch New Netherland until England took it in 1664; the Duke of York gave it to his supporters as New Jersey.',
      ['New Netherland', 'Province of New Jersey']],
    [['nb:82'], [[16340325, 'england', 'Maryland']],
      'Lord Baltimore’s first settlers landed on March 25, 1634.',
      ['Province of Maryland']],
    [['nb:25'], [[16360303, 'england', 'Connecticut']],
      'Founded in 1636 by Puritans from Massachusetts, led by Thomas Hooker.',
      ['Connecticut Colony']],
    [['nb:158'], [[16360601, 'england', 'Rhode Island']],
      'Founded in 1636 by Roger Williams on Narragansett land, as a haven for people with different religious beliefs.',
      ['Colony of Rhode Island and Providence Plantations']],
    [['nb:28'], [[16380329, 'sweden', 'New Sweden'], [16550901, 'netherlands', 'New Netherland'], [16640908, 'england', 'Delaware']],
      'Sweden’s only American colony, New Sweden (1638–1655), was on the Delaware River. The Dutch took it in 1655 and the English in 1664. From 1682 it was governed with Pennsylvania.',
      ['New Sweden', 'Delaware Colony']],
    [['nb:156'], [[16810304, 'england', 'Pennsylvania']],
      'King Charles II granted it to William Penn, a Quaker, in 1681.',
      ['Province of Pennsylvania']],
    [['nb:117', 'nb:159'], [[16630324, 'england', 'Carolina']],
      'Charles II granted Carolina to eight English noblemen in 1663. It was split into North and South Carolina in 1712.',
      ['Province of Carolina']],
    [['nb:44'], [[17320421, 'england', 'Georgia']],
      'James Oglethorpe received its charter in 1732 and founded Savannah in 1733. It completed the Thirteen Colonies.',
      ['Province of Georgia', 'Thirteen Colonies']],
  ];
  const out = [];
  for (const [shape, periods, note, src] of COLONIES) {
    const ps = [];
    periods.forEach(([from, who, name], i) => {
      const to = i + 1 < periods.length ? periods[i + 1][0] - 1 : END;
      // English colonies became British with the union of England and Scotland, then states in 1776.
      if (who === 'england' && to > UNION) {
        if (from < UNION) ps.push([from, UNION - 1, 'england', name]);
        ps.push([Math.max(from, UNION), INDEP - 1, 'britain', name]);
        ps.push([INDEP, END, 'us', name]);
      } else ps.push([from, to, who, name]);
    });
    for (const [from, to, who, name] of ps) {
      if (name === 'Carolina' && from >= 17120101) continue;
      out.push({ shape, who, from, to, name, note, src, colony: true });
    }
    if (periods[0][2] === 'Carolina') {
      // After the split, two colonies with their own names.
      for (const [s, n] of [['nb:117', 'North Carolina'], ['nb:159', 'South Carolina']]) {
        out.push({ shape: s, who: 'britain', from: 17120101, to: INDEP - 1, name: n, note, src, colony: true });
        out.push({ shape: s, who: 'us', from: INDEP, to: END, name: n, note, src, colony: true });
      }
      const i = out.findIndex(c => c.name === 'Carolina' && c.who === 'britain');
      if (i >= 0) out[i].to = 17111231;
    }
  }
  const C = window.HIST_CLAIMS;
  // Older claims around the colonies, drawn first.
  C.unshift(
    { shape: 'geo:c-CAN', who: 'france', from: 16080703, to: 17630209, name: 'New France',
      note: 'Samuel de Champlain founded Quebec in 1608. By 1754 only about 69,000 French settlers lived in all of New France; this map colors all of today’s Canada one way.',
      src: ['Quebec City', 'New France'] },
    { shape: 'nb:73', who: 'france', from: 16820409, to: 17621102, name: 'French Louisiana',
      note: 'La Salle canoed down the Mississippi to the Gulf in 1682 and claimed its whole basin for France, naming it Louisiana. France gave the land west of the river to Spain in 1762.',
      src: ['René-Robert Cavelier, Sieur de La Salle', 'Louisiana (New France)'] },
    { shape: 'nb:41', who: 'spain', from: 16070101, to: 17630209, name: 'Spanish Florida',
      note: 'Spain founded St. Augustine in 1565, the oldest town founded by Europeans in what is now the lower 48 states.',
      src: ['St. Augustine, Florida', 'Spanish Florida'] },
    { shape: 'nb:41', who: 'britain', from: 17630210, to: 17830902, name: 'British Florida',
      note: 'Spain gave Florida to Britain in the Treaty of Paris of 1763, and got it back in 1783.',
      src: ['Treaty of Paris (1763)', 'Spanish Florida'] },
  );
  C.push(...out);
  // Spain's and Britain's lands reach back before 1783.
  const back = (name, who, from) => C.filter(c => c.name === name && c.who === who && c.from === 17830101).forEach(c => { c.from = from; });
  back('New Spain', 'spain', 16070101);
  back('Captaincy General of Guatemala', 'spain', 16070101);
  back('New Spain: California and New Mexico', 'spain', 16070101);
  back('Spanish Texas', 'spain', 16900326);
  back('Spanish Louisiana', 'spain', 17621103);
  back('British North America', 'britain', 17630210);
  back('Spanish Cuba', 'spain', 16070101);
  back('Spanish Puerto Rico', 'spain', 16070101);
  C.filter(c => c.shape === 'nb:45' && c.who === 'spain').forEach(c => { c.from = 16070101; });
})();

// The Confederacy: states from the day they seceded until spring 1865. Dates from the Confederacy's own list.
window.HIST_CSA = {
  'South Carolina': 18601220, Mississippi: 18610109, Florida: 18610110, Alabama: 18610111, Georgia: 18610119,
  Louisiana: 18610126, Texas: 18610201, Virginia: 18610417, Arkansas: 18610506, Tennessee: 18610507, 'North Carolina': 18610520,
};
window.HIST_CSA_END = 18650509;

window.HIST_STOPS.push(
  { date: 16070514, title: 'Jamestown',
    text: 'English colonists found Jamestown in Virginia, the first permanent English settlement in the Americas. Spain has held St. Augustine in Florida since 1565.',
    people: 'Jamestown was built in the land of the Powhatan. Relations soon broke down into war.',
    src: ['Jamestown, Virginia', 'St. Augustine, Florida'] },
  { date: 16080703, title: 'Quebec',
    text: 'Samuel de Champlain founds Quebec, the start of New France.', src: ['Quebec City', 'New France'] },
  { date: 16190830, title: '1619',
    text: 'The first recorded Africans in English America, about 20 people taken from a slave ship, arrive in Virginia. The same summer, Virginia’s House of Burgesses meets: the first elected assembly in the Americas.',
    src: ['Slavery in the colonial history of the United States', 'Colony of Virginia'] },
  { date: 16201221, title: 'The Mayflower',
    text: 'Pilgrims from the Mayflower found Plymouth Colony in Massachusetts.',
    people: 'They settled on Wampanoag land. A treaty with the Wampanoag leader Massasoit, and help from Squanto, kept the colony alive.',
    src: ['Plymouth Colony', 'Mayflower'] },
  { date: 16240501, title: 'New Netherland',
    text: 'The Dutch make New Netherland a province, with New Amsterdam on Manhattan as its town.', src: ['New Netherland', 'New Amsterdam'] },
  { date: 16640908, title: 'New Amsterdam becomes New York',
    text: 'England takes New Netherland from the Dutch and renames it New York, after the Duke of York.',
    src: ['Province of New York', 'New Netherland'] },
  { date: 16820409, title: 'Louisiana',
    text: 'La Salle canoes down the Mississippi to the Gulf of Mexico and claims its whole basin for France, naming it Louisiana. A year earlier, William Penn received Pennsylvania.',
    src: ['René-Robert Cavelier, Sieur de La Salle', 'Province of Pennsylvania'] },
  { date: 17330212, title: 'Thirteen colonies',
    text: 'Georgia, chartered in 1732, completes the Thirteen Colonies. In 1707 England and Scotland joined, so the colonies are now British.',
    src: ['Province of Georgia', 'Thirteen Colonies', 'Acts of Union 1707'] },
  { date: 17630210, title: 'France loses North America',
    text: 'After the French and Indian War (1754–1763), France gives Canada and the land east of the Mississippi to Britain, and Spain gives Florida to Britain. France had already given western Louisiana to Spain. A royal proclamation bars colonists from settling west of the Appalachians.',
    people: 'The land beyond the Appalachians was Native land, and the proclamation set it aside as an Indian Reserve. Settlers soon pushed past the line anyway.',
    src: ['French and Indian War', 'Treaty of Paris (1763)', 'Louisiana (New France)', 'Royal Proclamation of 1763'] },
  { date: 17731216, title: 'The Boston Tea Party',
    text: 'Protesting a tax law they had no say in, the Sons of Liberty dump about 340 chests of tea into Boston Harbor. “No taxation without representation.”',
    src: ['Boston Tea Party'] },
  { date: 17750419, title: 'The Revolution begins',
    text: 'British soldiers and colonial militias fight at Lexington and Concord in Massachusetts: the first battles of the American Revolutionary War.',
    src: ['Battles of Lexington and Concord', 'American Revolutionary War'] },
  { date: 17760704, title: 'Independence',
    text: 'Congress adopts the Declaration of Independence, written mostly by Thomas Jefferson. The thirteen colonies call themselves states.',
    src: ['United States Declaration of Independence'] },
  { date: 17811019, title: 'Yorktown',
    text: 'George Washington’s army, with French soldiers and a French fleet, forces the British army at Yorktown to surrender. It is the last big battle of the war.',
    src: ['Siege of Yorktown'] },
  { date: 18490701, title: 'The gold rush',
    text: 'Gold was found at Sutter’s Mill in January 1848. About 300,000 people rush to California; 1849 is the peak year, so they are called forty-niners. Nevada City is settled in 1849, and gold is found at Grass Valley in 1850; its Empire Mine became one of California’s richest.',
    people: 'For Native Californians the gold rush was a disaster: whole tribes were driven off their land, and many people died from disease, hunger and attacks.',
    src: ['California gold rush', 'Sutter\'s Mill', 'Nevada City, California', 'Grass Valley, California', 'Empire Mine State Historic Park'] },
  { date: 18500909, title: 'California, a free state',
    text: 'California becomes the 31st state, as a free state, in the Compromise of 1850. The same deal forces people in free states to help return those who escaped slavery. People still escape on the Underground Railroad, secret routes and safe houses leading to the free North and Canada; one estimate says about 100,000 had escaped this way by 1850. Harriet Tubman led others out of slavery along it.',
    src: ['California gold rush', 'Compromise of 1850', 'Fugitive Slave Act of 1850', 'Underground Railroad'] },
  { date: 18601220, title: 'Lincoln, and secession',
    text: 'Abraham Lincoln, whose party opposes the spread of slavery, is elected president in November. In December South Carolina declares that it is leaving the Union.',
    src: ['1860 United States presidential election', 'Ordinances of Secession'] },
  { date: 18630704, title: '1863',
    text: 'On January 1, Lincoln’s Emancipation Proclamation declares more than 3.5 million enslaved people in the Confederate states free. In July the Union wins at Gettysburg, the war’s bloodiest battle. West Virginia splits from Virginia and joins the Union.',
    src: ['Emancipation Proclamation', 'Battle of Gettysburg', 'West Virginia'] },
  { date: 18650619, title: 'The war ends',
    text: 'Lee surrenders at Appomattox on April 9. Five days later Lincoln is shot. On June 19, the order freeing enslaved people is enforced in Texas: Juneteenth. In December the 13th Amendment ends slavery everywhere in the country; about 4 million people had been enslaved. About 700,000 soldiers died in the war.',
    src: ['Battle of Appomattox Court House', 'Assassination of Abraham Lincoln', 'Juneteenth', 'Thirteenth Amendment to the United States Constitution', 'Slavery in the United States', 'American Civil War'] },
);
// Added Dec 2026, from the California grade 5 and 8 history standards.
window.HIST_STOPS.push(
  { date: 16360601, title: 'Colonies of faith',
    text: 'Roger Williams, exiled from the Massachusetts Bay Colony, founds Providence: Rhode Island becomes a haven for religious freedom. Massachusetts Bay, settled from 1630 under Governor John Winthrop, is Puritan. Maryland, granted in 1632 to Cecil Calvert, Lord Baltimore, is meant as a refuge for Catholics.',
    people: 'About 20,000 people moved to New England in the 1630s. Providence was built on Narragansett land.',
    src: ['Colony of Rhode Island and Providence Plantations', 'Massachusetts Bay Colony', 'Province of Maryland'] },
  { date: 17650322, title: 'The Stamp Act',
    text: 'Britain’s Parliament taxes printed papers in the colonies. Most colonists say only their own assemblies can tax them: “No taxation without representation.” The Stamp Act Congress meets in New York City to protest, and Parliament repeals the act in 1766, but new taxes follow.',
    src: ['Stamp Act 1765'] },
  { date: 18540530, title: 'Bleeding Kansas',
    text: 'The Kansas–Nebraska Act creates the Kansas and Nebraska territories and lets each territory’s settlers decide on slavery, undoing the Missouri Compromise. Fighting over slavery breaks out in Kansas, known as “Bleeding Kansas.”',
    src: ['Kansas–Nebraska Act'] },
  { date: 18700203, title: 'Reconstruction',
    text: 'After the war, the 14th Amendment (1868) guarantees citizenship and equal protection under the law, above all for the freed slaves, and the 15th (1870) forbids denying the vote “on account of race, color, or previous condition of servitude.” Violent groups such as the Ku Klux Klan use terror against the new Reconstruction governments. In 1877 the last federal troops leave the South; white officials then take away Black citizens’ votes and impose Jim Crow laws.',
    src: ['Reconstruction era', 'Fourteenth Amendment to the United States Constitution', 'Fifteenth Amendment to the United States Constitution'] },
);
window.HIST_STOPS.sort((a, b) => a.date - b.date);

// Quiz cards for the new years. 'year' items mark a place; 'who' items ask who claimed an area.
Object.assign(window.HIST_ITEMS, {
  'h-jamestown': { name: 'Jamestown', shape: 'nb:202', date: 16070514, year: 1607, sub: 'Virginia · 1607', skills: ['year', 'where'], pt: [649.6, 442.8],
    facts: [['history', 'The first permanent English settlement in the Americas, founded in Virginia in 1607.'], ['people', 'It was built in the land of the Powhatan.']],
    src: ['Jamestown, Virginia'] },
  'h-1619': { name: 'The first Africans in Virginia', shape: 'nb:202', date: 16190830, year: 1619, sub: 'Virginia · 1619', skills: ['year', 'where'], pt: [653.2, 443.6], whereQ: 'Find <b>Point Comfort</b>, where the first Africans in Virginia landed',
    facts: [['history', 'About 20 Africans, taken from a slave ship, arrived at Point Comfort in Virginia in August 1619: the first recorded Africans in English America.']],
    src: ['Slavery in the colonial history of the United States'] },
  'h-plymouth': { name: 'Plymouth Colony', shape: 'nb:80', date: 16201221, year: 1620, sub: 'Massachusetts · 1620', skills: ['year', 'where'], pt: [675.7, 389.8], whereQ: 'Find <b>Plymouth</b>, where the Pilgrims landed',
    facts: [['history', 'Founded by Pilgrims from the Mayflower in 1620, on Wampanoag land.']], src: ['Plymouth Colony'] },
  'h-who-newyork-1650': { name: 'New York, 1650', shape: 'nb:144', date: 16500701, year: 1650, who: 'netherlands', skills: ['who'] },
  'h-who-canada-1700': { name: 'Canada, 1700', shape: 'geo:c-CAN', date: 17000701, year: 1700, who: 'france', skills: ['who'] },
  'h-who-florida-1770': { name: 'Florida, 1770', shape: 'nb:41', date: 17700701, year: 1770, who: 'britain', skills: ['who'] },
  'h-independence': { name: 'The Declaration of Independence', shape: 'nb:156', date: 17760704, year: 1776, sub: 'Philadelphia · July 4, 1776', skills: ['year', 'where'], pt: [653.6, 416.4], whereQ: 'Find <b>Philadelphia</b>, where the Declaration of Independence was adopted',
    facts: [['history', 'Adopted by the Second Continental Congress in Philadelphia, mostly written by Thomas Jefferson.']],
    src: ['United States Declaration of Independence'] },
  'h-gold-rush': { name: 'The California gold rush', shape: 'nb:114', date: 18490701, year: 1849, sub: 'California · 1848–1855', skills: ['year', 'where'], pt: [349.8, 433.5], whereQ: 'Find <b>Sutter’s Mill</b>, where gold was found in 1848',
    facts: [['history', 'Gold was found at Sutter’s Mill in January 1848. About 300,000 people came; 1849 was the peak year, hence forty-niners.'],
      ['fact', 'Nevada City was settled in 1849, and gold was found at Grass Valley in 1850.'],
      ['people', 'Whole Native tribes were driven off their land.']],
    src: ['California gold rush', 'Nevada City, California', 'Grass Valley, California'] },
  'h-who-georgia-1862': { name: 'Georgia, 1862', shape: 'nb:44', date: 18620701, year: 1862, who: 'csa', skills: ['who'] },
  'h-emancipation': { name: 'The Emancipation Proclamation', shape: 'nb:44', date: 18630704, year: 1863, sub: 'January 1, 1863', skills: ['year'],
    facts: [['history', 'Lincoln declared more than 3.5 million enslaved people in the Confederate states free.'], ['now', 'Slavery ended everywhere with the 13th Amendment in December 1865.']],
    src: ['Emancipation Proclamation', 'Thirteenth Amendment to the United States Constitution'] },
});
window.HIST_PATH.unshift('h-jamestown', 'h-1619', 'h-plymouth', 'h-who-newyork-1650', 'h-who-canada-1700', 'h-who-florida-1770', 'h-independence');
window.HIST_PATH.push('h-gold-rush', 'h-who-georgia-1862', 'h-emancipation');
// Added Dec 2026 with the stops from the California standards. Ids are keys, so order here doesn't affect saved progress.
Object.assign(window.HIST_ITEMS, {
  'h-rhode-island': { name: 'Rhode Island, a haven for religious freedom', shape: 'nb:158', date: 16360601, year: 1636, sub: 'Founded by Roger Williams', skills: ['year', 'where'], pt: [671.6, 392.6], whereQ: 'Find <b>Providence</b>, the town Roger Williams founded',
    facts: [['history', 'Roger Williams, exiled from the Massachusetts Bay Colony, founded Providence on former Narragansett land in 1636.']],
    src: ['Colony of Rhode Island and Providence Plantations'] },
  'h-stamp-act': { name: 'The Stamp Act', shape: 'nb:144', date: 17650322, year: 1765, sub: 'Passed by Parliament · March 22, 1765', skills: ['where'], pt: [658.9, 407.6],
    whereQ: 'Find <b>New York City</b>, where the Stamp Act Congress met',
    facts: [['history', 'A British tax on printed papers in the colonies. Colonists answered “No taxation without representation,” and the Stamp Act Congress met in New York City. It was repealed in 1766.']],
    src: ['Stamp Act 1765'] },
  'h-constitution': { name: 'The Constitution', shape: 'nb:156', date: 17870917, year: 1787, sub: 'Philadelphia · September 17, 1787', skills: ['where'], pt: [653.6, 416.4],
    whereQ: 'Find <b>Philadelphia</b>, where the Constitution was written',
    facts: [['history', 'Written at the Constitutional Convention in Philadelphia, May 25 to September 17, 1787. It replaced the Articles of Confederation on March 4, 1789.']],
    src: ['Constitution of the United States'] },
  'h-kansas-nebraska': { name: 'The Kansas–Nebraska Act', rec: 69, date: 18540530, year: 1854, sub: 'Signed May 30, 1854', skills: ['year', 'where'], whereQ: 'Find the new <b>Kansas Territory</b>',
    facts: [['history', 'It let each territory’s settlers decide on slavery, undoing the Missouri Compromise. Fighting followed: “Bleeding Kansas.”']],
    src: ['Kansas–Nebraska Act'] },
});
window.HIST_PATH.splice(window.HIST_PATH.indexOf('h-plymouth') + 1, 0, 'h-rhode-island');
window.HIST_PATH.splice(window.HIST_PATH.indexOf('h-independence'), 0, 'h-stamp-act');
window.HIST_PATH.splice(window.HIST_PATH.indexOf('h-independence') + 1, 0, 'h-constitution');
window.HIST_PATH.splice(window.HIST_PATH.indexOf('h-gold-rush') + 1, 0, 'h-kansas-nebraska');
// Added Dec 2026: places to find on the map (geography over time). Each is a spot, not a whole state.
Object.assign(window.HIST_ITEMS, {
  'h-lexington': { name: 'Lexington and Concord', shape: 'nb:80', date: 17750419, year: 1775, sub: 'Massachusetts · April 19, 1775', skills: ['where'], pt: [670.9, 387.0], pts: [[670.9, 387.0, 'Lexington'], [670.1, 387.2, 'Concord']],
    whereQ: 'Find <b>Lexington</b>, where the Revolutionary War began',
    facts: [['history', 'British soldiers and colonial militias fought in the towns of Lexington and Concord: the first battles of the American Revolutionary War.']],
    src: ['Battles of Lexington and Concord'] },
  'h-yorktown': { name: 'Yorktown', shape: 'nb:202', date: 17811019, year: 1781, sub: 'Virginia · 1781', skills: ['where'], pt: [651.3, 442.0],
    whereQ: 'Find <b>Yorktown</b>, where the British army surrendered in 1781',
    facts: [['history', 'George Washington’s army, with French soldiers and a French fleet, made the British army surrender here: the last major land battle of the Revolutionary War.']],
    src: ['Siege of Yorktown'] },
  'h-gettysburg': { name: 'Gettysburg', shape: 'nb:156', date: 18630701, year: 1863, sub: 'Pennsylvania · July 1–3, 1863', skills: ['where'], pt: [640.7, 421.4],
    whereQ: 'Find <b>Gettysburg</b>, where the Union army stopped Lee’s invasion of the North',
    facts: [['history', 'The Union army stopped Robert E. Lee’s invasion of the North here. The battle is seen as the turning point of the Civil War.']],
    src: ['Battle of Gettysburg'] },
  'h-golden-spike': { name: 'The golden spike', shape: 'nb:194', date: 18690510, year: 1869, sub: 'Promontory Summit, Utah Territory · May 10, 1869', skills: ['where'], pt: [408.8, 420.7],
    whereQ: 'Find <b>Promontory Summit</b>, where the first railroad across the country was joined',
    facts: [['history', 'A gold spike joined the Central Pacific line from Sacramento to the Union Pacific line from Omaha, finishing the first transcontinental railroad.']],
    src: ['Golden spike'] },
});
window.HIST_PATH.splice(window.HIST_PATH.indexOf('h-independence'), 0, 'h-lexington');
window.HIST_PATH.splice(window.HIST_PATH.indexOf('h-independence') + 1, 0, 'h-yorktown');
window.HIST_PATH.splice(window.HIST_PATH.indexOf('h-emancipation') + 1, 0, 'h-gettysburg', 'h-golden-spike');
Object.assign(window.HIST_ITEMS, {
  'h-fort-sumter': { name: 'Fort Sumter', shape: 'nb:159', date: 18610412, year: 1861, sub: 'Charleston Harbor, South Carolina · April 12–13, 1861', skills: ['where'], pt: [637.3, 486.5],
    whereQ: 'Find <b>Fort Sumter</b>, where the Civil War began',
    facts: [['history', 'South Carolina troops fired on this U.S. Army fort in Charleston Harbor, and it surrendered. That began the Civil War.']],
    src: ['Battle of Fort Sumter'] },
  'h-appomattox': { name: 'Appomattox Court House', shape: 'nb:202', date: 18650409, year: 1865, sub: 'Virginia · April 9, 1865', skills: ['where'], pt: [635.8, 445.1],
    whereQ: 'Find <b>Appomattox Court House</b>, where Lee surrendered to Grant',
    facts: [['history', 'Robert E. Lee surrendered his army here to Ulysses S. Grant, near the end of the Civil War.']],
    src: ['Battle of Appomattox Court House'] },
});
window.HIST_PATH.splice(window.HIST_PATH.indexOf('h-emancipation'), 0, 'h-fort-sumter');
window.HIST_PATH.splice(window.HIST_PATH.indexOf('h-gettysburg') + 1, 0, 'h-appomattox');
Object.assign(window.HIST_ITEMS, {
  'h-erie-canal': { name: 'The Erie Canal', shape: 'nb:143', date: 18251026, year: 1825, sub: 'New York · 1825', skills: ['where'], pt: [623.5, 398.4],
    whereQ: 'Find <b>Buffalo</b>, where the Erie Canal met Lake Erie',
    facts: [['history', 'Finished in 1825, the canal ran 363 miles (584 km) from Albany on the Hudson River to Buffalo on Lake Erie, joining the Atlantic to the Great Lakes.']],
    src: ['Erie Canal'] },
  'h-seneca-falls': { name: 'Seneca Falls', shape: 'nb:143', date: 18480719, year: 1848, sub: 'New York · July 19–20, 1848', skills: ['where'], pt: [636.2, 394.5],
    whereQ: 'Find <b>Seneca Falls</b>, where the first women’s rights convention met',
    facts: [['history', 'The first women’s rights convention met in this New York town in 1848. Elizabeth Cady Stanton, Lucretia Mott and local Quaker women organized it.']],
    src: ['Seneca Falls Convention'] },
  'h-little-bighorn': { name: 'Little Bighorn', shape: 'nb:113', date: 18760625, year: 1876, sub: 'Montana Territory · June 25–26, 1876', skills: ['where'], pt: [445.0, 390.5],
    whereQ: 'Find the <b>Little Bighorn</b>, where the Lakota and Cheyenne defeated Custer',
    facts: [['history', 'Lakota, Northern Cheyenne and Arapaho warriors defeated the U.S. Army’s 7th Cavalry, led by George Custer, along the Little Bighorn River. The Lakota call it the Battle of the Greasy Grass.']],
    src: ['Battle of the Little Bighorn'] },
  'h-ellis-island': { name: 'Ellis Island', shape: 'nb:144', date: 18920101, year: 1892, sub: 'New York Harbor · 1892–1954', skills: ['where'], pt: [658.7, 407.8],
    whereQ: 'Find <b>Ellis Island</b>, where millions of immigrants arrived',
    facts: [['history', 'From 1892 to 1954, about 12 million immigrants arriving at New York were checked in on this island in New York Harbor.']],
    src: ['Ellis Island'] },
  'h-kitty-hawk': { name: 'Kitty Hawk', shape: 'nb:117', date: 19031217, year: 1903, sub: 'North Carolina · December 17, 1903', skills: ['where'], pt: [659.7, 450.7],
    whereQ: 'Find <b>Kitty Hawk</b>, where the Wright brothers first flew',
    facts: [['history', 'The Wright brothers made the first controlled, powered airplane flight here on December 17, 1903, at what is now Kill Devil Hills, south of Kitty Hawk.']],
    src: ['Wright brothers'] },
});
// Each goes into the path in date order.
['h-erie-canal', 'h-seneca-falls', 'h-little-bighorn', 'h-ellis-island', 'h-kitty-hawk'].forEach(id => {
  const d = window.HIST_ITEMS[id].date, P = window.HIST_PATH;
  const at = P.findIndex(x => window.HIST_ITEMS[x] && window.HIST_ITEMS[x].date > d);
  P.splice(at < 0 ? P.length : at, 0, id);
});

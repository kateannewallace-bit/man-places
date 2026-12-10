// Cards for the empires and kingdoms on the history maps, keyed by the name in the map data.
// One card can cover several names (the same empire under different names): list them in `as`.
// sub: what it was, with dates. facts: [tag, text], 'where' first. Written to be true at every date the name appears.
(function () {
  const C = window.HIST_CARDS = {};
  const card = (names, sub, facts, extra) => { for (const n of [].concat(names)) C[n] = Object.assign({ sub, facts }, extra || {}); };

  // ---------- the ancient world ----------
  card('Indus valley civilization', 'Cities of the Indus, about 2600–1900 BCE', [['where', 'Along the Indus River, in what is now Pakistan and northwest India.'], ['fact', 'Its cities, like Mohenjo-daro, had straight streets, brick houses and drains. Its writing has never been read.']]);
  card(['Egypt'], 'Kingdom on the Nile', [['where', 'Along the Nile, from the Mediterranean up to the first waterfalls.'], ['history', 'United about 3100 BCE, it lasted under pharaohs for about 3,000 years.']]);
  card(['Achaemenid Empire', 'Persian Empire'], 'Persian empire, 550–330 BCE', [['where', 'From Egypt and Türkiye to India, with its heart in what is now Iran.'], ['history', 'Founded by Cyrus the Great; Alexander the Great conquered it.']]);
  card('Empire of Alexander', 'Macedonian empire, 336–323 BCE', [['where', 'From Greece and Egypt to India.'], ['history', 'Alexander built it in about ten years and never lost a battle. His generals split it when he died.']]);
  card(['Seleucid Kingdom', 'Seleucid Empire'], 'Greek kingdom, 312–63 BCE', [['where', 'From Syria to Iran at its biggest.'], ['history', 'Founded by Seleucus, one of Alexander’s generals. Rome took what was left.']]);
  card(['Ptolemaic Kingdom', 'Ptolemaic Egypt'], 'Greek kingdom in Egypt, 305–30 BCE', [['where', 'Egypt, ruled from Alexandria.'], ['history', 'Founded by Ptolemy, one of Alexander’s generals. Cleopatra was its last queen.']]);
  card(['Carthaginian Empire', 'Carthage'], 'Trading empire, about 650–146 BCE', [['where', 'Ruled from Carthage, near today’s Tunis, and across the western Mediterranean.'], ['history', 'Fought Rome in three wars. Rome destroyed the city in 146 BCE.']]);
  card(['Roman Empire', 'Roman Republic', 'Rome'], 'Rome: a republic, then an empire', [['where', 'At its biggest, all around the Mediterranean, from Britain to Mesopotamia.'], ['history', 'Rome grew from one city in Italy. The western half fell in 476 CE.'], ['lang', 'Latin, which became Italian, French, Spanish, Portuguese and Romanian.']]);
  card('Western Roman Empire', 'The western half of Rome, 395–476 CE', [['where', 'Italy, Gaul, Spain and North Africa.'], ['history', 'It ended in 476 when a Germanic general removed the last emperor.']]);
  card(['Eastern Roman Empire', 'Byzantine Empire'], 'The eastern Roman Empire, 395–1453', [['where', 'Ruled from Constantinople, now Istanbul. At its biggest, from Italy to Egypt and Syria.'], ['lang', 'Greek. Its people called themselves Romans.'], ['history', 'It lasted 1,000 years after Rome fell, until the Ottomans took Constantinople in 1453.']]);
  card(['Parthian Empire'], 'Empire in Iran, 247 BCE–224 CE', [['where', 'What is now Iran and Iraq.'], ['history', 'Rome’s great rival in the east, famous for horse archers.']]);
  card(['Sasanian Empire', 'Sassanid Empire'], 'Persian empire, 224–651', [['where', 'From Iraq to Afghanistan.'], ['history', 'Rome’s and Byzantium’s rival for 400 years. The Arab conquests ended it.']]);
  card(['Mauryan Empire', 'Maurya Empire'], 'Indian empire, about 322–185 BCE', [['where', 'Most of India, ruled from Pataliputra, now Patna.'], ['history', 'Its emperor Ashoka turned to Buddhism and carved messages of peace on stone pillars.']]);
  card('Gupta Empire', 'Indian empire, about 320–550', [['where', 'Northern India.'], ['fact', 'A golden age: Indian mathematicians of this time used zero and the numbers we write today.']]);
  card('Kushan Empire', 'Empire of Central Asia and India, about 30–375', [['where', 'From Afghanistan to northern India.'], ['trade', 'It sat in the middle of the Silk Road, between Rome, Persia and China.']]);
  card(['Xiongnu', 'Southern Xiongnu'], 'Horse peoples’ empire, about 209 BCE–100 CE', [['where', 'The grasslands of Mongolia, north of China.'], ['history', 'China’s Great Wall was built and extended partly to keep them out.']]);
  card(['Zhou states', 'Zhou'], 'Chinese kingdoms, about 1046–256 BCE', [['where', 'Along the Yellow and Yangtze rivers.'], ['history', 'The Zhou kings slowly lost power to rival states. Confucius lived in this time.']]);
  card('Qin', 'Chinese kingdom, then empire, to 206 BCE', [['where', 'Western China at first, then all of it.'], ['history', 'In 221 BCE its king united China and called himself the First Emperor. China’s name may come from Qin.'], ['fact', 'The First Emperor was buried with an army of 8,000 clay soldiers.']]);
  card(['Han', 'Han Empire'], 'Chinese empire, 202 BCE–220 CE', [['where', 'China, and west along the Silk Road.'], ['people', 'Most Chinese people still call themselves Han.'], ['fact', 'Paper was invented in this time.']]);
  card(['Meroe', 'Kush'], 'Kingdom of Kush on the upper Nile', [['where', 'Up the Nile from Egypt, in what is now Sudan.'], ['history', 'Its kings ruled Egypt as pharaohs for about 80 years. Later its capital was Meroë.'], ['fact', 'Sudan has more pyramids than Egypt.']]);
  card(['Axum', 'Aksum'], 'Kingdom in the Horn of Africa, about 100–940', [['where', 'What is now northern Ethiopia and Eritrea.'], ['history', 'A Red Sea trading power with its own coins. It became Christian in the 300s.']]);

  card('Persia', 'Persia: the old name for Iran', [['where', 'What is now Iran.'], ['name', 'Europeans called it Persia; its own people called it Iran, which became its official name in 1935.']]);
  card('Mongols', 'Mongol tribes after the empire', [['where', 'Mongolia.'], ['history', 'After the Yuan dynasty fell in 1368, the Mongols went back to the steppe, split into rival tribes.']]);

  // ---------- Europe ----------
  card(['Kingdom of France', 'France', 'West Francia'], 'France', [
    ['where', 'Western Europe, between the Atlantic, the Mediterranean, the Rhine and the Alps.'],
    ['name', 'From the Franks, the Germanic people who took over Roman Gaul.'],
    ['gov', 'A kingdom for about 1,300 years, until the revolution of 1792. Since then France has had five republics and two empires, numbered in order: each time a government fell or was rewritten, the next one took the next number. Today’s is the Fifth Republic, since 1958.']], { modern: true });
  card('Holy Roman Empire', 'Empire of central Europe, 800/962–1806', [['where', 'Mostly what is now Germany, Austria, Czechia and northern Italy.'], ['gov', 'Hundreds of small states under one elected emperor.'], ['fact', 'A French writer joked it was neither holy, nor Roman, nor an empire.']]);
  card(['Frankish Kingdom', 'Frankish Empire', 'Carolingian Empire', 'Franks'], 'Kingdom of the Franks, about 481–843', [['where', 'France, the Low Countries and western Germany.'], ['history', 'Charlemagne, its greatest king, was crowned emperor in 800. France is named after the Franks.']]);
  card(['Kievan Rus', 'Kyivan Rus'], 'State of the East Slavs, about 880–1240', [['where', 'From Kyiv north to Novgorod: parts of today’s Ukraine, Belarus and Russia.'], ['history', 'Founded by Vikings and Slavs. The Mongols destroyed it in 1240.']]);
  card('Novgorod', 'Merchant republic, 1136–1478', [['where', 'Northwest Russia, ruling the forests to the Arctic.'], ['gov', 'A republic whose citizens met in an assembly. Moscow took it over in 1478.']]);
  card(['Grand Duchy of Moscow', 'Tsardom of Muscovy', 'Muscovy'], 'Russian state, 1283–1721', [['where', 'Around Moscow, growing in every direction.'], ['history', 'It threw off Mongol rule in 1480. Ivan the Terrible was its first tsar, in 1547, and it spread across Siberia.']]);
  card('Russian Empire', 'Empire, 1721–1917', [['where', 'From Poland to the Pacific: the biggest country on Earth.'], ['history', 'Peter the Great named it an empire. The revolution of 1917 ended it.']]);
  card(['USSR', 'Soviet Union'], 'The Soviet Union, 1922–1991', [['where', 'Russia and 14 other republics, from Estonia to Tajikistan.'], ['gov', 'A communist state ruled by one party.'], ['history', 'It broke up in 1991 into 15 countries.']]);
  card('White Russia', 'Anti-communist Russian forces, 1918–1922', [['where', 'Siberia and other parts of Russia.'], ['history', 'The “Whites” fought the communist “Reds” in Russia’s civil war, and lost.']]);
  card(['Kalmar Union'], 'Union of the Nordic kingdoms, 1397–1523', [['where', 'Denmark, Norway and Sweden, with Iceland, Greenland and Finland.'], ['history', 'One queen, Margaret I of Denmark, united them. Sweden left in 1523.']]);
  card(['Denmark-Norway'], 'Joint kingdom, 1524–1814', [['where', 'Denmark and Norway, with Iceland and Greenland.']]);
  card(['Poland-Lithuania', 'Polish–Lithuanian Commonwealth', 'Lithuanian Commonwealth'], 'Joint kingdom, 1569–1795', [['where', 'From the Baltic almost to the Black Sea: Poland, Lithuania, Belarus and much of Ukraine.'], ['gov', 'Its nobles elected the king.'], ['history', 'Russia, Prussia and Austria split it up by 1795.']]);
  card('Austrian Empire', 'Empire, 1804–1867', [['where', 'Austria, Hungary, Czechia and more of central Europe.'], ['history', 'Ruled by the Habsburgs. In 1867 it became Austria-Hungary.']]);
  card(['Austria-Hungary', 'Austro-Hungarian Empire'], 'Double monarchy, 1867–1918', [['where', 'Central Europe, from the Alps to the Carpathians.'], ['history', 'The killing of its heir in 1914 started World War I. It broke up when the war ended.']]);
  card('Prussia', 'Kingdom, 1701–1918', [['where', 'Northern Germany and what is now northern Poland.'], ['history', 'It united Germany in 1871.']]);
  card(['Golden Horde', 'Khanate of the Golden Horde'], 'Mongol khanate, about 1242–1502', [['where', 'The grasslands of Ukraine and southern Russia.'], ['history', 'For 200 years Russian princes paid it tribute.']]);
  card(['Volga Bulgars', 'Bulgar Khanate'], 'Kingdom on the Volga, about 700–1236', [['where', 'The middle Volga, near today’s Kazan.']]);
  card('Khazars', 'Khaganate of the steppe, about 650–969', [['where', 'Between the Black Sea and the Caspian Sea.'], ['fact', 'Its rulers became Jewish.']]);
  card(['Cuman-Kipchak confederation', 'Cuman Khanates', 'Kimek-Kipchak khaganate'], 'Turkic horse peoples, about 900–1240', [['where', 'The grasslands from the Danube to Kazakhstan.'], ['history', 'The Mongols conquered them.']]);
  card('Teutonic Knights', 'Crusader state, 1230–1525', [['where', 'The Baltic coast, in what is now Poland, Russia and the Baltic countries.']]);
  card(['Venice'], 'Merchant republic, 697–1797', [['where', 'Venice, the Adriatic coast and Greek islands.'], ['trade', 'Its ships carried spices and silk from the east for 1,000 years.']]);
  card('Papal States', 'Lands ruled by the Pope, 756–1870', [['where', 'Central Italy, around Rome.'], ['history', 'Italy took them in 1870. Today only Vatican City is left.']]);

  // ---------- the Islamic world and the Middle East ----------
  card(['Umayyad Caliphate', 'Caliphate of Cordoba', 'Umayyad Emirate'], 'Caliphate, 661–750 (and in Spain to 1031)', [['where', 'From Spain to Central Asia, ruled from Damascus.'], ['history', 'The first great Muslim dynasty. Its last prince fled to Spain and ruled from Córdoba.']]);
  card('Abbasid Caliphate', 'Caliphate, 750–1258', [['where', 'From North Africa to Central Asia, ruled from Baghdad.'], ['fact', 'Baghdad’s House of Wisdom gathered books from Greece, Persia and India. The Mongols destroyed the city in 1258.']]);
  card('Fatimid Caliphate', 'Caliphate, 909–1171', [['where', 'North Africa, Egypt and Syria.'], ['history', 'It founded Cairo in 969.']]);
  card(['Mamluke Sultanate', 'Mamluk Sultanate'], 'Sultanate, 1250–1517', [['where', 'Egypt and Syria, ruled from Cairo.'], ['history', 'Mamluks were soldiers who had been enslaved as boys and then took power. They stopped the Mongols in 1260.']]);
  card(['Seljuk Empire', 'Great Seljuk Empire', 'Seljuk Sultanate', 'Sultanate of Rum'], 'Turkish empire, 1037–1194', [['where', 'From Türkiye to Central Asia.'], ['history', 'Their wars with Byzantium led to the Crusades.']]);
  card('Ottoman Empire', 'Empire, about 1299–1922', [['where', 'At its biggest, from Hungary to Iraq and around the Mediterranean to Algeria, ruled from Istanbul.'], ['history', 'It took Constantinople in 1453. It fell after World War I, and Türkiye took its place.']]);
  card('Safavid Empire', 'Persian empire, 1501–1736', [['where', 'Iran and its neighbors.'], ['history', 'It made Shia Islam Iran’s religion. Its capital, Isfahan, was one of the world’s most beautiful cities.']]);
  card(['Timurid Empire', 'Timurid Emirates'], 'Empire of Timur, 1370–1507', [['where', 'From Türkiye to India, ruled from Samarkand.'], ['history', 'Timur, also called Tamerlane, conquered it in a few brutal decades.']]);
  card(['Ilkhanate'], 'Mongol khanate, 1256–1335', [['where', 'Iran and Iraq.'], ['history', 'Founded by Genghis Khan’s grandson Hulagu, who destroyed Baghdad in 1258.']]);
  card(['Ghaznavid Emirate'], 'Turkish empire, 977–1186', [['where', 'Afghanistan, Iran and northern India.']]);
  card(['Buwayhid Emirates'], 'Persian dynasty, 934–1062', [['where', 'Iran and Iraq. Its emirs ruled Baghdad in the caliph’s name.']]);
  card(['Arabs', 'Arabia'], 'Arabian Peninsula', [['where', 'The Arabian Peninsula.'], ['history', 'Islam began here in the 600s.']]);
  card('Hejaz', 'Kingdom, 1916–1925', [['where', 'The Red Sea coast of Arabia, with Mecca and Medina.'], ['history', 'Saudi Arabia took it over.']]);

  // ---------- Asia ----------
  card(['Mongol Empire'], 'Empire, 1206–about 1294', [['where', 'At its biggest, from Korea to Hungary’s border: the largest connected land empire ever.'], ['history', 'Founded by Genghis Khan. After about 1260 it split into four khanates.']]);
  card(['Great Khanate', 'Great Khanate (Yuan China)', 'Yuan', 'Yuan Empire'], 'Mongol khanate and Chinese dynasty (Yuan), 1271–1368', [['where', 'China and Mongolia, ruled from Beijing.'], ['history', 'Kublai Khan, Genghis Khan’s grandson, founded it. Marco Polo visited.']]);
  card(['Chagatai Khanate'], 'Mongol khanate, 1225–1680s', [['where', 'Central Asia, between Iran and China.']]);
  card(['White Horde', 'Blue Horde'], 'Part of the Golden Horde', [['where', 'The steppes of Kazakhstan and southern Russia.']]);
  card(['Quazaq Khanate', 'Kazakh Khanate'], 'Kazakh khanate, 1465–1847', [['where', 'What is now Kazakhstan.'], ['history', 'Russia took it over in the 1800s.']]);
  card(['central Asian khanates', 'Khiva Khanate'], 'Khanates of Central Asia', [['where', 'What is now Uzbekistan and Turkmenistan: Khiva, Bukhara, Kokand.'], ['history', 'Russia conquered them in the 1860s–70s.']]);
  card(['Göktürks', 'Turkic Khaganate'], 'Turkic empire, 552–744', [['where', 'From Mongolia to the Black Sea.'], ['fact', 'The first people to call themselves Türk.']]);
  card(['Uyghurs', 'Uyghur Khaganate'], 'Turkic khaganate, 744–840', [['where', 'Mongolia, and later what is now Xinjiang in China.']]);
  card(['Ruanruan', 'Rouran'], 'Khaganate of the steppe, about 330–555', [['where', 'Mongolia.']]);
  card(['Kara Khitai Khaganate', 'Liao'], 'Khitan empire', [['where', 'Northern China and Mongolia; later Central Asia.'], ['name', 'The Khitans gave China one of its old names, Cathay.']]);
  card(['Jin', 'Jin Empire'], 'Jurchen empire in north China, 1115–1234', [['where', 'Northern China and Manchuria.'], ['history', 'The Mongols conquered it.']]);
  card(['Xixia', 'Western Xia'], 'Tangut kingdom, 1038–1227', [['where', 'Northwest China.'], ['history', 'Genghis Khan died during his war against it.']]);
  card(['Tibetan Empire', 'Tufan Empire'], 'Tibetan empire, about 618–842', [['where', 'Tibet and the lands around it, from Nepal to China.']]);
  card('Tibet', 'Tibet', [['where', 'The high plateau north of the Himalayas.'], ['history', 'Ruled by the Dalai Lamas from the 1600s. China has ruled it since 1950.']]);
  card(['Sui Empire', 'Sui'], 'Chinese empire, 581–618', [['where', 'All of China.'], ['history', 'It united China again after 300 years, and built the Grand Canal.']]);
  card(['Tang Empire', 'Tang'], 'Chinese empire, 618–907', [['where', 'China and west into Central Asia.'], ['fact', 'A golden age of poetry. Its capital, Chang’an, had about a million people.']]);
  card(['Song Empire', 'Song'], 'Chinese empire, 960–1279', [['where', 'China; after 1127 only the south.'], ['fact', 'It had printed books, paper money, compasses and gunpowder. The Mongols conquered it.']]);
  card(['Ming Empire', 'Ming Chinese Empire'], 'Chinese empire, 1368–1644', [['where', 'China, ruled from Beijing.'], ['history', 'It built most of the Great Wall you can see today, and the Forbidden City. Zheng He’s treasure ships sailed to Africa.']]);
  card(['Manchu Empire', 'Qing Empire', 'Qing'], 'Chinese empire, 1644–1912', [['where', 'China, Mongolia, Tibet and Taiwan.'], ['history', 'The Manchus from the northeast ruled China. China’s last emperor, Puyi, gave up the throne at six.']]);
  card(['Chinese Warlords', 'Chinese warlords', 'Post-Ming warlords'], 'China split among generals', [['where', 'China.'], ['history', 'Generals ruled parts of China when no government was strong enough to rule it all.']]);
  card(['Manchuria'], 'Northeast China', [['where', 'Northeast China.'], ['history', 'Japan ruled it as “Manchukuo” from 1932 to 1945.']]);
  card(['Empire of Japan'], 'Japan, 1868–1947', [['where', 'Japan, and at its biggest Korea, Taiwan and much of East Asia and the Pacific.'], ['history', 'It lost everything outside Japan in World War II.']]);
  card(['Shogun Japan (Kamakura)', 'Kamakura Shogunate'], 'Japan under the shoguns, 1185–1333', [['where', 'Japan.'], ['gov', 'Military rulers called shoguns ruled while the emperor stayed in Kyoto. It drove off two Mongol invasions.']]);
  card(['Tokugawa Shogunate', 'Tokugawa shogunate'], 'Japan under the Tokugawa shoguns, 1603–1868', [['where', 'Japan, ruled from Edo, now Tokyo.'], ['history', '250 years of peace, with Japan mostly closed to foreigners.']]);
  card(['Sultanate of Delhi'], 'Sultanate, 1206–1526', [['where', 'Northern India, ruled from Delhi.'], ['history', 'It held off the Mongols. Babur defeated it and founded the Mughal Empire.']]);
  card('Mughal Empire', 'Empire, 1526–1857', [['where', 'Most of India, Pakistan and Bangladesh.'], ['fact', 'The emperor Shah Jahan built the Taj Mahal for his wife.']]);
  card('Maratha Confederacy', 'Indian empire, 1674–1818', [['where', 'Western and central India.'], ['history', 'It took over much of the Mughal Empire, then lost to the British.']]);
  card(['British Raj'], 'British rule in India, 1858–1947', [['where', 'What is now India, Pakistan, Bangladesh and Myanmar.'], ['history', 'It ended with independence in 1947.']]);
  card(['Rajput kingdoms'], 'Kingdoms of Rajasthan', [['where', 'Northwest India.'], ['fact', 'Famous for their desert forts.']]);
  card(['Vijayanagara'], 'South Indian empire, 1336–1646', [['where', 'Southern India.'], ['fact', 'Its capital’s ruins, at Hampi, cover about 40 km² (15 square miles).']]);
  card(['Chola Empire'], 'South Indian empire, about 848–1279', [['where', 'Southern India; its navy reached Sri Lanka and Southeast Asia.']]);
  card(['Khmer Empire'], 'Empire, 802–1431', [['where', 'Cambodia and much of Southeast Asia.'], ['fact', 'It built Angkor Wat, the biggest religious building in the world.']]);
  card(['Srivijaya Empire'], 'Sea empire, about 650–1275', [['where', 'Sumatra and the Malay Peninsula.'], ['trade', 'It controlled the sea route between India and China.']]);
  card(['Majapahit', 'Majapahit Empire'], 'Sea empire, 1293–about 1527', [['where', 'Java and much of Indonesia.']]);
  card(['Ayutthaya', 'Rattanakosin Kingdom'], 'Kingdom of Siam (Thailand)', [['where', 'What is now Thailand.'], ['history', 'Ayutthaya was the capital from 1351 to 1767; then Bangkok. Siam was never a European colony.']]);
  card(['Đại Việt'], 'Vietnamese kingdom', [['where', 'Northern Vietnam.']]);
  card(['Dutch East Indies', 'Netherlands Indies'], 'Dutch colony, 1800–1949', [['where', 'What is now Indonesia.'], ['history', 'It became independent Indonesia.']]);

  // ---------- Africa ----------
  card(['Empire of Ghana', 'Ghana'], 'West African empire, about 300–1200', [['where', 'What is now Mauritania and Mali, north of today’s Ghana, which is named after it.'], ['trade', 'Rich from gold traded across the Sahara.']]);
  card('Mali', 'West African empire, about 1235–1600', [['where', 'Along the Niger River.'], ['history', 'Its king Mansa Musa, maybe the richest person ever, gave away so much gold on his trip to Mecca in 1324 that gold lost value in Egypt.']]);
  card('Songhai', 'West African empire, about 1430–1591', [['where', 'Along the Niger River, ruled from Gao.'], ['history', 'Timbuktu, with its scholars and libraries, was one of its cities. Moroccan soldiers with guns defeated it.']]);
  card(['Kanem-Bornu', 'Kanem'], 'Empire around Lake Chad, about 700–1893', [['where', 'Around Lake Chad.'], ['fact', 'One of the longest-lasting kingdoms in history.']]);
  card(['Hausa States'], 'City-states', [['where', 'Northern Nigeria.'], ['trade', 'Known for weaving, leather and trade across the Sahara.']]);
  card(['Benin'], 'Kingdom of Benin, about 1180–1897', [['where', 'Southern Nigeria (not today’s country of Benin).'], ['fact', 'Famous for its bronze sculptures. Britain looted them in 1897.']]);
  card(['Oyo'], 'Yoruba empire, about 1400–1836', [['where', 'Southwest Nigeria.']]);
  card(['Asante', 'Ashanti'], 'Kingdom, 1701–1901', [['where', 'What is now Ghana.'], ['fact', 'Its kings sat on the Golden Stool, said to hold the people’s soul.']]);
  card('Great Zimbabwe', 'Kingdom, about 1220–1450', [['where', 'What is now Zimbabwe, named after it.'], ['fact', 'Its city had great stone walls built without mortar.']]);
  card(['Makkura', 'Makuria', 'Alwa'], 'Christian kingdoms of Nubia, about 400–1500', [['where', 'Along the Nile in what is now Sudan.']]);
  card(['Ethiopia', 'Abyssinia'], 'Ethiopia', [['where', 'The highlands of the Horn of Africa.'], ['history', 'One of the oldest countries in the world, and one of only two in Africa never colonized.']]);
  card(['Almoravid dynasty', 'Almohad Caliphate', 'Hafsid Caliphate'], 'Berber dynasties of North Africa', [['where', 'Morocco, Algeria, Tunisia and, for a time, Spain.']]);
  card(['Luba', 'Lunda'], 'Central African kingdom', [['where', 'What is now southern Congo.']]);
  card(['Merina Kingdom'], 'Kingdom of Madagascar, about 1540–1897', [['where', 'Madagascar.'], ['history', 'France took it over in 1897.']]);
  card(['French West Africa'], 'French colonies, 1895–1958', [['where', 'Eight colonies, from Senegal to Niger.'], ['history', 'They became eight independent countries.']]);
  card(['French Equatorial Africa'], 'French colonies, 1910–1958', [['where', 'Today’s Gabon, Congo, Central African Republic and Chad.']]);
  card(['Belgian Congo', 'Zaire (Belgium)'], 'Belgian colony, 1908–1960', [['where', 'What is now the Democratic Republic of the Congo.'], ['history', 'Before that it was the private property of Belgium’s king, Leopold II, whose rule killed millions.']]);
  card(['Anglo-Egyptian Sudan'], 'British–Egyptian rule, 1899–1956', [['where', 'What is now Sudan and South Sudan.']]);
  card(['Union of South Africa'], 'British dominion, 1910–1961', [['where', 'What is now South Africa.']]);

  // ---------- the Americas ----------
  card(['Inca Empire'], 'Empire of the Andes, about 1438–1533', [['where', 'Along the Andes, from Ecuador to Chile.'], ['name', 'In Quechua, Tawantinsuyu, “the four parts together.”'], ['fact', 'Its roads ran 40,000 km (25,000 miles) through the mountains. It had no writing, but kept records with knotted strings.']]);
  card(['Aztec Empire'], 'Empire of central Mexico, 1428–1521', [['where', 'Central Mexico, ruled from Tenochtitlan, where Mexico City is now.'], ['gov', 'Three cities in an alliance; the Mexica of Tenochtitlan led it.'], ['history', 'Spain conquered it in 1521.']]);
  card(['Toltec Empire'], 'Mexican state, about 900–1150', [['where', 'Central Mexico, ruled from Tula.']]);
  card(['Maya city-states', 'Mayas', 'Maya'], 'Maya cities', [['where', 'Southern Mexico, Guatemala and Belize.'], ['fact', 'The Maya had the only full writing system of the ancient Americas, and a calendar more exact than Europe’s.']]);
  card(['Teotihuacan'], 'City and state, about 100 BCE–550 CE', [['where', 'Near Mexico City.'], ['fact', 'One of the world’s biggest cities in its time, with the Pyramid of the Sun.']]);
  card(['Tiahuanaco Empire', 'Tiwanaku'], 'Andean state, about 500–1000', [['where', 'Around Lake Titicaca, in Bolivia and Peru.']]);
  card(['Huari Empire', 'Wari'], 'Andean empire, about 600–1000', [['where', 'The Andes of Peru.']]);
  card(['Viceroyalty of New Spain'], 'Spanish colony, 1521–1821', [['where', 'Mexico, Central America, the Caribbean and much of the U.S. West, plus the Philippines.']]);
  card(['Viceroyalty of Peru'], 'Spanish colony, 1542–1824', [['where', 'At first almost all of Spanish South America, ruled from Lima.']]);
  card(['Viceroyalty of New Granada'], 'Spanish colony, 1717–1819', [['where', 'Colombia, Venezuela, Ecuador and Panama.']]);
  card(['Viceroyalty of the Río de la Plata'], 'Spanish colony, 1776–1814', [['where', 'Argentina, Uruguay, Paraguay and Bolivia, ruled from Buenos Aires.']]);
  card(['Viceroyalty of Brazil', 'Kingdom of Brazil'], 'Portuguese Brazil, 1500–1822', [['where', 'Brazil.'], ['history', 'Portugal’s king moved here in 1808 to escape Napoleon. Brazil became independent in 1822.']]);
  card(["Rupert's Land"], 'Fur-trading lands, 1670–1870', [['where', 'Everything that drains into Hudson Bay: much of Canada.'], ['history', 'Owned by the Hudson’s Bay Company until Canada bought it in 1870.']]);
  card(['Anasazi', 'Ancestral Puebloans'], 'Ancestral Puebloan peoples, about 100–1300', [['where', 'The Four Corners of the U.S. Southwest.'], ['fact', 'They built cliff houses like those at Mesa Verde.']]);
  card(['Thule', 'Dorset'], 'Arctic peoples', [['where', 'Arctic Canada and Greenland.'], ['history', 'The Thule, ancestors of the Inuit, spread east from Alaska about 1000 CE; the older Dorset people disappeared.']]);
  card(['Iroquois', 'Haudenosaunee'], 'Confederacy of nations', [['where', 'Upstate New York and around Lake Ontario.'], ['gov', 'Five, later six, nations joined in one league with a shared council.']]);
  card(['Comanche'], 'Nation of the southern Plains', [['where', 'Texas, Oklahoma and nearby.'], ['fact', 'Among the greatest horse riders in history.']]);
  card(['Očhéthi Šakówiŋ'], 'The Sioux nations', [['where', 'The northern Great Plains.'], ['name', 'Means “Seven Council Fires.”']]);
  card(['Michif Piyii (Métis)'], 'Métis homeland', [['where', 'The Canadian prairies.'], ['people', 'A people of mixed First Nations and European ancestry, with their own language, Michif.']]);

  // ---------- Oceania ----------
  card(["Tuʻi Tonga Empire"], 'Tongan sea empire, about 950–1865', [['where', 'Tonga, and at times Samoa, Fiji and other islands.']]);
})();

// ---------- second pass: the next most-seen names ----------
(function () {
  const C = window.HIST_CARDS;
  const card = (names, sub, facts) => { for (const n of [].concat(names)) if (!C[n]) C[n] = { sub, facts }; };
  // The Americas, the Arctic and Siberia
  card(['Athabaskan', 'Athabascan', "T'atsaot'ine", 'Dënéndeh', 'Denendeh (Dënësųłinë́ Nëné)', 'Sahtu'], 'Dene (Athabaskan) nations', [['where', 'The forests of northwest Canada and Alaska.'], ['lang', 'Athabaskan languages; the Navajo and Apache, far to the south, speak related ones.']]);
  card(['Inupiaq', "Yup'ik & Cup'ik", 'Eyaq'], 'Peoples of Alaska', [['where', 'The coasts of Alaska.'], ['people', 'Hunters of seals, walrus and whales, related to the Inuit.']]);
  card(['Cree'], 'Cree nation', [['where', 'From Quebec to Alberta, across Canada’s forests and plains.'], ['people', 'One of the largest First Nations in Canada.']]);
  card(['Innu', 'Naskapi Innu', 'Montagnais Innu', 'Nitassinan (Innu)'], 'Innu nation', [['where', 'Labrador and eastern Quebec.']]);
  card(['Beothuk'], 'Beothuk people', [['where', 'Newfoundland.'], ['history', 'The last known Beothuk, Shanawdithit, died in 1829.']]);
  card(["Mi'kma'ki"], 'Mi’kmaq homeland', [['where', 'Nova Scotia, New Brunswick and nearby.']]);
  card(['Shoshoni', 'Ute', 'Northern Paiute'], 'Great Basin nations', [['where', 'The deserts and mountains between the Rockies and the Sierra Nevada.']]);
  card(['Arapaho', 'Cheyenne', 'Crow', 'Kiowa', 'Assiniboin', 'Teton', 'Osage', 'Wichita', 'Caddo', 'Illinois', 'Apache'], 'Nation of the Plains and prairies', [['where', 'The Great Plains and the prairies around them.'], ['history', 'Horses, brought by the Spanish, changed Plains life after the 1600s.']]);
  card(['Anasazi', 'Mogollon'], 'Ancient peoples of the Southwest', [['where', 'Arizona, New Mexico and nearby.'], ['fact', 'They farmed corn in the desert and built towns of stone and adobe.']]);
  card(['Point Peninsula'], 'Ancient culture of the Great Lakes', [['where', 'Around Lake Ontario and the St. Lawrence.']]);
  card(['Taino'], 'Taíno people', [['where', 'The Caribbean islands: Cuba, Hispaniola, Puerto Rico, Jamaica.'], ['history', 'The first people Columbus met, in 1492. Words like hammock, canoe and hurricane come from their language.']]);
  card(['Tupis'], 'Tupi peoples', [['where', 'The Atlantic coast of Brazil.']]);
  card(['Chorrera'], 'Ancient culture of Ecuador', [['where', 'The coast of Ecuador.']]);
  card(['Norte Chico'], 'The oldest civilization of the Americas', [['where', 'The coast of Peru, north of Lima.'], ['fact', 'Its city Caral had pyramids about 4,500 years ago, as old as Egypt’s.']]);
  card(['Aymara kingdoms'], 'Aymara kingdoms', [['where', 'Around Lake Titicaca, in Bolivia and Peru.'], ['history', 'The Incas conquered them in the 1400s.']]);
  card(['Quebec'], 'Province of Quebec, 1763–1791', [['where', 'The St. Lawrence valley and, for a time, the Great Lakes.'], ['history', 'France’s colony until Britain took it in 1763.']]);
  card(['Dominion of Newfoundland'], 'British dominion, 1907–1949', [['where', 'Newfoundland and Labrador.'], ['history', 'It joined Canada in 1949.']]);
  card(['Portuguese Brazil'], 'Portuguese colony', [['where', 'Brazil.']]);
  card(['United Provinces of the Río de la Plata'], 'Early Argentina, 1810–1831', [['where', 'What became Argentina.'], ['history', 'It declared independence from Spain in 1816.']]);
  card(['Florida (Spain)'], 'Spanish Florida', [['where', 'Florida and the Gulf coast.'], ['history', 'Spain sold it to the United States in 1819. St. Augustine, founded 1565, is the oldest European town in the U.S.']]);
  card(['Chukchi', 'Koryaks', 'Nganasan', 'Samoyèdes'], 'Peoples of Arctic Siberia', [['where', 'The far north and northeast of Siberia.'], ['people', 'Reindeer herders and sea hunters.']]);
  card(['Tungus'], 'Tungusic peoples', [['where', 'The forests of eastern Siberia and Manchuria.'], ['people', 'Ancestors of the Evenks and the Manchus.']]);
  card(['Far Eastern SSR', 'Far Eastern Republic'], 'Far Eastern Republic, 1920–1922', [['where', 'Russia’s Pacific coast and the land around Lake Baikal.'], ['history', 'A short-lived buffer state, then joined to Soviet Russia.']]);
  card(['Khanate of Sibir'], 'Tatar khanate, about 1490–1598', [['where', 'Western Siberia.'], ['name', 'Siberia is named after it.'], ['history', 'Cossacks led by Yermak conquered it for Russia.']]);
  card(['Ryazan'], 'Russian principality, 1129–1521', [['where', 'Southeast of Moscow.']]);
  card(['Nogai Horde'], 'Nomad horde, about 1440–1634', [['where', 'The steppes north of the Caspian Sea.']]);
  card(['Crimean Khanate'], 'Tatar khanate, 1441–1783', [['where', 'Crimea and the steppes north of the Black Sea.'], ['history', 'Under the Ottomans from 1475. Russia took it over in 1783.']]);
  card(['Oirat Confederation'], 'Western Mongols', [['where', 'Western Mongolia and nearby.']]);
  card(['Sámi', 'Samis'], 'Sámi people', [['where', 'The far north of Norway, Sweden, Finland and Russia.'], ['people', 'Reindeer herders and the only Indigenous people of the EU.']]);
  // Europe and the steppe
  card(['Hunnic Empire'], 'Empire of the Huns, about 370–469', [['where', 'From the steppes to the middle of Europe, ruled from what is now Hungary.'], ['history', 'Attila the Hun led it at its height, 434–453.']]);
  card(['Avars'], 'Avar khaganate, 567–about 822', [['where', 'The plains of Hungary.'], ['history', 'Charlemagne destroyed it in the 790s.']]);
  card(['Sarmates', 'Sarmatians'], 'Sarmatian peoples', [['where', 'The steppes north of the Black Sea.']]);
  card(['Rome (Diocletianus)', 'Rome (Maximian)'], 'The Roman Empire, split among emperors', [['where', 'Around the Mediterranean.'], ['gov', 'Emperor Diocletian split the work of ruling: he took the east, Maximian the west.']]);
  card(['Andronovo', 'Afanasevo'], 'Bronze Age cultures of the steppe', [['where', 'The steppes of Central Asia and southern Siberia.'], ['fact', 'Among the first people to use chariots.']]);
  card(['Oghuz Turks', 'Karluks', 'Western Gokturk Khaganate', 'Karkhanids'], 'Turkic peoples of Central Asia', [['where', 'The grasslands of Central Asia.'], ['history', 'Turkic peoples spread west from here; the Oghuz are ancestors of the Turks of Türkiye.']]);
  card(['Saka Kingdom', 'Yuezhi'], 'Horse peoples of Central Asia', [['where', 'Central Asia and northwest India.']]);
  card(['Bactria'], 'Greek kingdom, about 256–120 BCE', [['where', 'Northern Afghanistan.'], ['history', 'Founded by Greeks who came with Alexander.']]);
  card(['Samanid Empire'], 'Persian empire, 819–999', [['where', 'Central Asia and eastern Iran, ruled from Bukhara.']]);
  card(['Saffarids'], 'Persian dynasty, 861–1003', [['where', 'Eastern Iran and Afghanistan.']]);
  card(['Turan'], 'Turan', [['where', 'Central Asia, north of Iran.'], ['name', 'An old Persian name for the lands of the Turkic peoples.']]);
  card(['Emirate of the White Sheep Turks'], 'Aq Qoyunlu, 1378–1501', [['where', 'Eastern Türkiye, Iraq and western Iran.']]);
  card(['Seljuk Caliphate'], 'Seljuk Sultanate of Rum', [['where', 'Central Türkiye.']]);
  // the Middle East and Africa
  card(['Semites'], 'Semitic-speaking peoples', [['where', 'The Middle East and Arabia.'], ['lang', 'Their languages became Arabic, Hebrew, Aramaic and Akkadian.']]);
  card(['Ur'], 'Sumerian city-state', [['where', 'Southern Iraq, near the Euphrates.'], ['fact', 'One of the world’s first cities. Its great stepped temple, the ziggurat, still stands.']]);
  card(['Hittites'], 'Hittite kingdom, about 1650–1180 BCE', [['where', 'The middle of what is now Türkiye.'], ['fact', 'Among the first to make iron.']]);
  card(['Elam'], 'Kingdom in southwest Iran, about 3200–539 BCE', [['where', 'Southwest Iran.']]);
  card(['Parthia'], 'Parthian Empire, 247 BCE–224 CE', [['where', 'Iran and Iraq.']]);
  card(['Suren Kingdom'], 'Indo-Parthian kingdom', [['where', 'Eastern Iran, Afghanistan and Pakistan.']]);
  card(['Hadramaut'], 'Kingdom in southern Arabia', [['where', 'Southern Yemen.'], ['trade', 'Rich from frankincense.']]);
  card(['Himyarite Kingdom'], 'Kingdom, 110 BCE–525 CE', [['where', 'Yemen.']]);
  card(['Bedouins'], 'Bedouin peoples', [['where', 'The deserts of Arabia, Syria and North Africa.'], ['people', 'Desert herders of camels, sheep and goats.']]);
  card(['Nejd', 'Arabia (Nejd)', 'Emirate of Bin Shal’an', "Emirate of Bin Shal'an"], 'Central Arabia', [['where', 'The middle of the Arabian Peninsula.'], ['history', 'The Saud family came from here and founded Saudi Arabia in 1932.']]);
  card(['Mesopotamia (GB)'], 'British Mandate, 1920–1932', [['where', 'What is now Iraq.']]);
  card(['Touareg', 'Tuaregs'], 'Tuareg people', [['where', 'The middle of the Sahara.'], ['people', 'Desert traders and camel herders. Tuareg men wear an indigo veil.']]);
  card(['Mandes'], 'Mande peoples', [['where', 'West Africa, around the upper Niger.'], ['history', 'They founded the empires of Ghana and Mali.']]);
  card(['Oromo'], 'Oromo people', [['where', 'Southern and central Ethiopia.'], ['people', 'Ethiopia’s largest people today.']]);
  card(['Darfur'], 'Sultanate of Darfur, about 1603–1916', [['where', 'Western Sudan.']]);
  card(['Mossi States'], 'Mossi kingdoms, about 1500–1896', [['where', 'What is now Burkina Faso.']]);
  card(['Sokoto Caliphate'], 'Caliphate, 1804–1903', [['where', 'Northern Nigeria and nearby.'], ['history', 'Founded by the scholar Usman dan Fodio. Britain conquered it.']]);
  card(['Kaarta'], 'Bambara kingdom, about 1650–1854', [['where', 'Western Mali.']]);
  card(['Algiers'], 'Regency of Algiers, 1516–1830', [['where', 'The coast of Algeria.'], ['history', 'Under the Ottomans; its ships raided the Mediterranean. France conquered it in 1830.']]);
  card(['Aghlabid Emirate'], 'Emirate, 800–909', [['where', 'Tunisia and eastern Algeria; it conquered Sicily.']]);
  card(['Idrisid Caliphate'], 'Idrisid dynasty, 788–974', [['where', 'Morocco.'], ['history', 'It founded the city of Fez.']]);
  card(['Mwenemutapa'], 'Mutapa Empire, about 1430–1760', [['where', 'Zimbabwe and Mozambique.'], ['trade', 'Rich from gold traded with Swahili and Portuguese merchants.']]);
  card(['Islamic city-states'], 'Swahili city-states', [['where', 'The East African coast: Mombasa, Zanzibar, Kilwa.'], ['trade', 'Ports that traded across the Indian Ocean.']]);
  card(['Cape Colony'], 'Cape Colony, 1652–1910', [['where', 'The southern tip of Africa.'], ['history', 'Dutch, then British from 1806.']]);
  card(['Rhodesia', 'Northern Rhodesia'], 'British colonies', [['where', 'What are now Zimbabwe (Southern Rhodesia) and Zambia (Northern Rhodesia).'], ['name', 'Named after Cecil Rhodes.']]);
  card(['Vazimba', 'Malagasy'], 'Early peoples of Madagascar', [['where', 'Madagascar.'], ['people', 'Its first settlers sailed from Borneo, more than 6,000 km (3,700 miles) away.']]);
  card(['Azandes'], 'Zande people', [['where', 'Where South Sudan, Congo and the Central African Republic meet.']]);
  // South and Southeast Asia
  card(['Hindu kingdoms', 'Hindu kingdoms and republics', 'minor Hindu kingdoms', 'Hindu states', 'minor Hindu and Buddhist states', 'Islamic and Hindu states'], 'Kingdoms of India', [['where', 'India.'], ['gov', 'Many small kingdoms at once, too many to name on this map.']]);
  card(['Magadha'], 'Indian kingdom, about 600–320 BCE', [['where', 'Northeast India, along the Ganges.'], ['history', 'The Buddha taught here. It grew into the Maurya Empire.']]);
  card(['Satavahanihara'], 'Satavahana dynasty, about 100 BCE–220 CE', [['where', 'The Deccan, in central India.']]);
  card(['Kalinga'], 'Kalinga', [['where', 'Odisha, on India’s east coast.'], ['history', 'Ashoka’s bloody war here made him turn to Buddhism.']]);
  card(['Palas'], 'Pala Empire, about 750–1160', [['where', 'Bengal and Bihar.'], ['fact', 'Buddhist kings who supported the great university at Nalanda.']]);
  card(['Gurjara Pratihara'], 'Pratihara Empire, about 730–1036', [['where', 'Northern India.']]);
  card(['Chalukyas'], 'Chalukya dynasty', [['where', 'The Deccan, in central and southern India.']]);
  card(['Bengal'], 'Bengal', [['where', 'Where the Ganges meets the sea: Bangladesh and eastern India.']]);
  card(['Ahmadnagar'], 'Sultanate, 1490–1636', [['where', 'Western India.']]);
  card(['Zhangzhung Kingdom'], 'Zhangzhung, about 500 BCE–625 CE', [['where', 'Western Tibet.']]);
  card(['Thai', 'Mon-Khmer', 'Tibeto-Burmanese'], 'Peoples of Southeast Asia', [['where', 'Southeast Asia and southern China.']]);
  card(['Malays', 'Malay', 'Malaysian Islamic states'], 'Malay peoples and states', [['where', 'The Malay Peninsula, Sumatra and Borneo.']]);
  card(['Malaya'], 'British Malaya', [['where', 'The Malay Peninsula.'], ['history', 'It became Malaysia.']]);
  card(['Pagan', 'Burmese kingdoms', 'Ava', 'Shan states'], 'Kingdoms of Burma', [['where', 'Myanmar.'], ['fact', 'Pagan’s kings built over 10,000 Buddhist temples; about 2,000 still stand.']]);
  card(['Sukhothai'], 'Thai kingdom, 1238–1438', [['where', 'Central Thailand.'], ['history', 'The first Thai kingdom; it gave Thai its alphabet.']]);
  card(['Champa'], 'Cham kingdoms, 192–1832', [['where', 'Central and southern Vietnam.']]);
  card(['Annam', 'French Indochina', 'French Indo-China'], 'Vietnam under China, then France', [['where', 'Vietnam, and in French Indochina also Laos and Cambodia.'], ['history', 'France ruled Indochina from 1887 to 1954.']]);
  card(['Nan Chao', 'Nanzhao'], 'Kingdom, 738–902', [['where', 'Yunnan, in southwest China.']]);
  // East Asia
  card(['Jōmon'], 'Jōmon culture, about 14,000–300 BCE', [['where', 'Japan.'], ['fact', 'They made some of the oldest pottery in the world.']]);
  card(['Koguryo'], 'Goguryeo, 37 BCE–668 CE', [['where', 'Northern Korea and Manchuria.'], ['name', 'Korea is named after a later kingdom, Goryeo, which took its name from Goguryeo.']]);
  card(['Toba Wei', 'Sixteen Kingdoms'], 'Northern China, split', [['where', 'Northern China.'], ['history', 'After the Han fell, many short-lived kingdoms ruled the north.']]);
  card(['Post-Ming Warlords'], 'After the Ming fell', [['where', 'Southern China.'], ['history', 'Ming loyalists held out against the Qing for years.']]);
  card(['Xinjiang'], 'Xinjiang', [['where', 'Far western China.'], ['people', 'Home of the Uyghurs.']]);
  // Oceania
  card(['Māori'], 'Māori', [['where', 'New Zealand.'], ['history', 'Polynesian voyagers who settled New Zealand about 1300.']]);
  card(['Western Australia (UK)', 'Queensland (UK)', 'Northern Territory (UK)', 'South Australia (UK)', 'New South Wales', 'New South Wales (UK)'], 'British colony in Australia', [['where', 'Australia.'], ['history', 'Six British colonies joined as Australia in 1901.']]);
})();

// ---------- third pass ----------
(function () {
  const C = window.HIST_CARDS;
  const card = (names, sub, facts) => { for (const n of [].concat(names)) if (!C[n]) C[n] = { sub, facts }; };
  // Groups the maps use for many small states at once
  card(['minor states', 'city-states', 'Islamic states', 'minor states under Indian influence', 'minor Hindu and Buddhist kingdoms'], 'Many small states', [['gov', 'Lots of small kingdoms or cities, each ruling itself, too many to name on this map.']]);
  card(['state societies and Aramaean kingdoms'], 'Aramaean kingdoms', [['where', 'Syria and nearby.'], ['lang', 'Their language, Aramaic, became the everyday language of the Middle East; Jesus spoke it.']]);
  card(['Kingdom of David and Solomon'], 'Kingdom of Israel', [['where', 'Israel and Palestine.'], ['history', 'The Bible tells of Kings David and Solomon, who ruled from Jerusalem about 3,000 years ago.']]);
  // Ancient Middle East, Mediterranean and Central Asia
  card(['Urartu'], 'Kingdom, about 860–590 BCE', [['where', 'Around Lake Van, in eastern Türkiye and Armenia.']]);
  card(['Hurrian Kingdoms'], 'Hurrian kingdoms', [['where', 'Northern Syria and Iraq.']]);
  card(['Assyria'], 'Assyrian Empire', [['where', 'Northern Iraq, and at its height the whole Middle East.'], ['history', 'Its capital Nineveh had one of the first great libraries.']]);
  card(['Babylonia'], 'Babylonia', [['where', 'Southern Iraq, ruled from Babylon.'], ['history', 'King Hammurabi wrote one of the first sets of laws, about 1750 BCE.']]);
  card(['Qataban', 'Maan', 'Saba'], 'Kingdom of southern Arabia', [['where', 'Yemen.'], ['trade', 'Rich from the incense trade. Saba is the biblical Sheba.']]);
  card(['Nabatean Kingdom'], 'Nabataean Kingdom', [['where', 'Jordan and northwest Arabia.'], ['fact', 'They carved the city of Petra out of red rock.']]);
  card(['Kingdom of Antigonus'], 'Antigonid kingdom', [['where', 'Macedonia and Greece.'], ['history', 'One of the kingdoms left when Alexander’s empire split.']]);
  card(['Cappadocia'], 'Kingdom of Cappadocia', [['where', 'Central Türkiye.']]);
  card(['Atropatene'], 'Kingdom of Atropatene', [['where', 'Northwest Iran.'], ['name', 'Azerbaijan is named after it.']]);
  card(['Greek city-states'], 'Greek city-states', [['where', 'Greece and the Aegean.'], ['gov', 'Each city ruled itself: Athens, Sparta, Corinth and hundreds more.']]);
  card(['Mauretania', 'Numidia', 'Kingdom of Syphax'], 'Berber kingdom', [['where', 'North Africa: Morocco and Algeria.'], ['history', 'Rome made these kingdoms into provinces.']]);
  card(['Kerma', 'Kushites', 'Cushites', 'Nobatia'], 'Kingdom of Nubia', [['where', 'Sudan, along the Nile south of Egypt.'], ['fact', 'Nubia has more pyramids than Egypt.']]);
  card(['Oxus', 'Namazga'], 'Bronze Age culture of Central Asia', [['where', 'Turkmenistan, Uzbekistan and Afghanistan.']]);
  card(['Saces'], 'Saka people', [['where', 'Central Asia.']]);
  card(['Khwarazmian dynasty'], 'Khwarazmian Empire, 1077–1231', [['where', 'Central Asia and Iran.'], ['history', 'Destroyed by Genghis Khan after its governor killed his envoys.']]);
  card(['Buyid Emirate', 'Buyid dynasty'], 'Buyid dynasty, 934–1062', [['where', 'Iran and Iraq; they controlled the caliphs in Baghdad.']]);
  card(['Sasanian dependencies'], 'Under Sasanian Persia', [['where', 'Lands ruled by Persia’s Sasanian kings.']]);
  card(['Bukara Khanate'], 'Khanate of Bukhara', [['where', 'Uzbekistan.']]);
  card(['Kazan Khanate'], 'Khanate of Kazan, 1438–1552', [['where', 'The middle Volga.'], ['history', 'Ivan the Terrible conquered it; St Basil’s Cathedral in Moscow celebrates the win.']]);
  card(['Hail', 'Emirate of Bin Shal\'an'], 'Emirate in Arabia', [['where', 'Northern Arabia.'], ['history', 'Taken into Saudi Arabia in the 1920s.']]);
  card(['Muscat', 'Mascat', 'Mahra'], 'Southern Arabia', [['where', 'Oman and eastern Yemen.']]);
  card(['Georgia'], 'Kingdom of Georgia', [['where', 'The Caucasus, between the Black and Caspian Seas.'], ['history', 'Strongest under Queen Tamar, about 1200.']]);
  // Europe
  card(['Funnel-Beaker', 'Beaker', 'Early combware', 'Narva', 'Volga-Kamm'], 'Stone Age culture', [['where', 'Northern Europe.'], ['name', 'Named by archaeologists for the shape or decoration of their pots.']]);
  card(['Peshemegs'], 'Pechenegs', [['where', 'The steppes north of the Black Sea.'], ['people', 'Turkic nomads.']]);
  card(['Magyars'], 'Hungarians', [['where', 'Moving west across the steppes, then into Hungary in 895.']]);
  card(['Bulgars'], 'Bulgars', [['where', 'The steppes, then the Volga and the Danube.'], ['history', 'One group founded Bulgaria.']]);
  card(['Bashkirs', 'Finns', 'Veps', 'Kryvichs', 'Khanty', 'Nenets', 'Itelmen'], 'People of northern Europe or Siberia', [['where', 'The forests and tundra of the north.']]);
  card(['Sami'], 'Sámi people', [['where', 'The far north of Norway, Sweden, Finland and Russia.'], ['people', 'Reindeer herders and the only Indigenous people of the EU.']]);
  card(['Swedes', 'Swedes and Goths', 'Danes', 'Northmen', 'Norsemen', 'Kingdom of Norway'], 'Scandinavians', [['where', 'Scandinavia.'], ['history', 'The Vikings came from here, from about 793.']]);
  card(['Icelandic Commonwealth'], 'Iceland, 930–1262', [['where', 'Iceland.'], ['gov', 'No king: chiefs met each summer at the Althing, one of the oldest parliaments.']]);
  card(['Saxons'], 'Saxons', [['where', 'Northern Germany, and from the 400s England.']]);
  card(['Vandals'], 'Vandal kingdom, 435–534', [['where', 'Tunisia and nearby.'], ['history', 'They sacked Rome in 455.']]);
  card(['Lombard principalities'], 'Lombard duchies', [['where', 'Southern Italy.']]);
  card(['Emirate of Córdoba', 'Caliphate of Córdoba'], 'Al-Andalus, 756–1031', [['where', 'Most of Spain and Portugal.'], ['fact', 'Córdoba was one of the biggest cities in the world, with its Great Mosque.']]);
  card(['León'], 'Kingdom of León', [['where', 'Northwest Spain.'], ['history', 'Joined with Castile for good in 1230.']]);
  card(['Britany'], 'Brittany', [['where', 'Northwest France.'], ['lang', 'Its Breton language is close to Cornish.']]);
  card(['Burgandy'], 'Burgundy', [['where', 'Eastern France.']]);
  card(['Celtic kingdoms'], 'Celtic kingdoms', [['where', 'Ireland, Wales and Scotland.']]);
  card(['Swiss Confederation'], 'Switzerland', [['where', 'The Alps.'], ['history', 'Began in 1291, when three valleys swore to help each other.']]);
  card(['Other Rus Principalities', 'Principality of Vladimir-Suzdal', 'Principality of Galicia-Volhynia', 'Principality of Novgorod'], 'Russian principality', [['where', 'Western Russia and Ukraine.'], ['history', 'Kyivan Rus split into many princedoms; the Mongols conquered most in 1237–40.']]);
  card(['Czechoslovakia'], 'Czechoslovakia, 1918–1992', [['where', 'Today’s Czechia and Slovakia.'], ['history', 'It split peacefully on 1 January 1993.']]);
  card(['Byelarus'], 'Belarus', [['where', 'Eastern Europe.']]);
  card(['Republic of Turkey'], 'Türkiye', [['history', 'Founded by Atatürk in 1923.']]);
  // Africa
  card(['Funj'], 'Funj Sultanate, 1504–1821', [['where', 'Sudan, along the Blue Nile.']]);
  card(['Ifat', 'Adal', 'Awsa'], 'Muslim sultanate of the Horn', [['where', 'Ethiopia, Djibouti and Somalia.'], ['history', 'Adal’s leader Ahmad Gragn nearly conquered Ethiopia in the 1530s.']]);
  card(['Segu'], 'Bambara Empire, about 1712–1861', [['where', 'Mali, along the Niger.']]);
  card(['Fulani Empire', 'Tukular Caliphate'], 'Fulani state', [['where', 'West Africa.'], ['history', 'Founded by Fulani religious leaders in the 1800s.']]);
  card(['Air'], 'Sultanate of Aïr', [['where', 'The Aïr Mountains of Niger, ruled from Agadez.']]);
  card(['Wadai', 'Wadai Empire', 'Bagirmi'], 'Sultanate in Chad', [['where', 'Chad.']]);
  card(['Watassid Morocco', 'Wattasid Caliphate', 'Zayyanid Caliphate', 'Tunis'], 'North African kingdom', [['where', 'Morocco, Algeria or Tunisia.']]);
  card(['Zanzibar', 'Sultanate of Zanzibar'], 'Sultanate of Zanzibar', [['where', 'Zanzibar and the East African coast.'], ['trade', 'Cloves, ivory and, cruelly, enslaved people. The shortest war ever, in 1896, ended here in under an hour.']]);
  card(['Portuguese East Africa'], 'Portuguese colony', [['where', 'Mozambique.']]);
  card(['Lozi', 'Rozwi', 'Kong Empire', 'Akan', 'Bunyoro', 'Imerina', 'Yeke', 'Sultanate of Utetera', 'Mirambo Unyanyembe Ukimbu', 'Rift Valley States', 'Borgu States'], 'African kingdom', [['where', 'Africa, south of the Sahara.'], ['gov', 'One of many African kingdoms before Europeans took over in the 1880s.']]);
  card(['Transvaal'], 'South African Republic, 1852–1902', [['where', 'Northeast South Africa.'], ['history', 'A Boer republic; Britain won it in the Boer War.']]);
  // South Asia
  card(['Kanauj'], 'Harsha’s empire', [['where', 'Northern India, ruled from Kannauj.']]);
  card(['Simhala', 'Ceylon'], 'Sri Lanka', [['where', 'The island of Sri Lanka.'], ['name', 'Ceylon was its English name until 1972.']]);
  card(['Kashmir and Ladakh'], 'Kashmir and Ladakh', [['where', 'The mountains of far northern India.']]);
  card(['British East India Company'], 'British East India Company', [['where', 'India.'], ['gov', 'A trading company with its own army that ruled much of India until 1858.']]);
  card(['Rajput Clans and Small States', 'Rajastan', 'Rajputana', 'Rajputs', 'Bundelkhand'], 'Rajput kingdoms', [['where', 'Rajasthan, in northwest India.'], ['fact', 'Warrior kings famous for their desert forts.']]);
  card(['Orissa'], 'Odisha', [['where', 'India’s east coast.']]);
  card(['Western Chalukyas', 'Chalukya Empire'], 'Chalukya dynasty', [['where', 'The Deccan, in central and southern India.']]);
  card(['Rashtrakuta', 'Rashtrakuta state'], 'Rashtrakuta Empire, 753–982', [['where', 'The Deccan.'], ['fact', 'They carved the Kailasa temple at Ellora out of one rock.']]);
  card(['Pratiharas'], 'Pratihara Empire', [['where', 'Northern India.']]);
  card(['Vakataka'], 'Vakataka dynasty', [['where', 'Central India.'], ['fact', 'The Ajanta cave paintings date from their time.']]);
  card(['Pallavas'], 'Pallava dynasty', [['where', 'Southeast India.'], ['fact', 'They built the stone temples at Mamallapuram.']]);
  card(['Cholas', 'Chola'], 'Chola Empire', [['where', 'Southern India, and by sea as far as Sumatra.']]);
  card(['Pandya state'], 'Pandya dynasty', [['where', 'The southern tip of India.']]);
  card(['Mahratta states'], 'Maratha Confederacy', [['where', 'Western and central India.'], ['history', 'The Marathas took most of India from the Mughals in the 1700s.']]);
  card(['Sikhs', 'Lahore'], 'Sikh Empire, 1799–1849', [['where', 'The Punjab.'], ['history', 'Founded by Maharaja Ranjit Singh.']]);
  card(['Kingdom of Sind', 'Sind', 'Sindh', 'Soomra Emirate', 'Multan'], 'Sindh', [['where', 'Southern Pakistan, along the Indus.']]);
  card(['Golkonda', 'Bijapur'], 'Deccan sultanate', [['where', 'Central India.'], ['fact', 'Golkonda’s mines produced famous diamonds, like the Koh-i-Noor.']]);
  card(['Mysore'], 'Kingdom of Mysore', [['where', 'Southern India.'], ['history', 'Tipu Sultan fought the British here until 1799.']]);
  card(['Assam', 'Kamarupa'], 'Assam', [['where', 'Northeast India, along the Brahmaputra.']]);
  card(['Senas', 'Shaskanka'], 'Bengal kingdom', [['where', 'Bengal.']]);
  card(['Maitraka Kingdom', 'Vallabhi', 'Solankis'], 'Gujarat kingdom', [['where', 'Gujarat, western India.']]);
  card(['Hindu Shahis', 'Kushan Principalities'], 'Kingdom of the northwest', [['where', 'Afghanistan and Pakistan.']]);
  card(['Banas'], 'Bana dynasty', [['where', 'Southern India.']]);
  card(['Gharra'], 'Garha kingdom', [['where', 'Central India.']]);
  // Southeast and East Asia
  card(['Kingdom of Sukhotai', 'Thai Kingdoms', 'Lan Na', 'Harapunchai', 'Dvaravati', 'Siam'], 'Thai kingdom', [['where', 'Thailand.'], ['name', 'Thailand was called Siam until 1939.']]);
  card(['Laotian states', 'Laos'], 'Lan Xang and the Lao kingdoms', [['where', 'Laos.'], ['name', 'Lan Xang means “a million elephants.”']]);
  card(['Funan', 'Chen-La'], 'Early Khmer kingdom', [['where', 'Cambodia and southern Vietnam.'], ['history', 'Before the Khmer Empire built Angkor.']]);
  card(['Arakan', 'Pegu', 'Mon state', 'Pyu state', 'Bagan', 'Kingdom of Pagan'], 'Kingdom of Burma', [['where', 'Myanmar.']]);
  card(['Malacca'], 'Sultanate of Malacca, 1400–1511', [['where', 'The Malay Peninsula.'], ['history', 'The great trading port of Southeast Asia until Portugal took it.']]);
  card(['Aceh'], 'Sultanate of Aceh', [['where', 'Northern Sumatra.']]);
  card(['Mataram', 'Kediri', 'East Java'], 'Javanese kingdom', [['where', 'Java.'], ['fact', 'Javanese kings built Borobudur, the largest Buddhist temple in the world.']]);
  card(['Papuan'], 'Papuan peoples', [['where', 'New Guinea.']]);
  card(['Zhoa', 'Wu'], 'Early Chinese kingdom', [['where', 'China.'], ['history', 'The Zhou kings ruled China for about 800 years, the longest dynasty.']]);
  card(['Xia'], 'Xia dynasty', [['where', 'The Yellow River.'], ['history', 'China’s first dynasty in the old histories.']]);
  card(['Min-Yue', 'Nan-Yue', 'Yueban', 'Han Zhao', 'Nan-Zhao'], 'Kingdom in or near China', [['where', 'China.']]);
  card(['Gojoseon'], 'Gojoseon', [['where', 'Northern Korea and Manchuria.'], ['history', 'The first Korean kingdom in the old histories.']]);
  card(['Silla'], 'Silla, 57 BCE–935 CE', [['where', 'Korea.'], ['history', 'It united most of Korea in 668.']]);
  card(['Paekche'], 'Baekje, 18 BCE–660 CE', [['where', 'Southwest Korea.']]);
  card(['Balhae', 'Parhae'], 'Balhae, 698–926', [['where', 'Manchuria and northern Korea.']]);
  card(['Yamato'], 'Yamato Japan', [['where', 'Japan.'], ['history', 'Japan’s emperors descend from the Yamato rulers.']]);
  card(['Imperial Japan'], 'Empire of Japan', [['where', 'Japan and the lands it conquered.']]);
  card(['Ainus'], 'Ainu people', [['where', 'Hokkaido and nearby islands.']]);
  // The Americas before 1492
  card(['Maya states'], 'Maya city-states', [['where', 'Southern Mexico and Guatemala.'], ['fact', 'They had the most complete writing system in the Americas.']]);
  card(['Monte Albán', 'Zapotec Empire'], 'Zapotec civilization', [['where', 'Oaxaca, Mexico.']]);
  card(['Mixtec Empire'], 'Mixtec kingdoms', [['where', 'Oaxaca, Mexico.'], ['fact', 'Famous for their goldwork and painted books.']]);
  card(['Olmec'], 'Olmec civilization', [['where', 'Mexico’s Gulf coast.'], ['fact', 'They carved giant stone heads, some as tall as a grown-up and a half.']]);
  card(['Veracruz civilization'], 'Classic Veracruz', [['where', 'Mexico’s Gulf coast.']]);
  card(['Chavin', 'Moche', 'El Paraiso', 'Valdivia'], 'Ancient Andean culture', [['where', 'Peru and Ecuador.']]);
  card(['Ciboney'], 'Ciboney people', [['where', 'Western Cuba.']]);
  card(['Boethuk'], 'Beothuk people', [['where', 'Newfoundland.']]);
  card(['Copena', 'Porter', 'Miller'], 'Ancient culture of the American Southeast', [['where', 'The southeastern United States.'], ['fact', 'Mound builders.']]);
})();

// ---------- fourth pass: the rest ----------
(function () {
  const C = window.HIST_CARDS;
  const card = (names, sub, facts) => { for (const n of [].concat(names)) if (!C[n]) C[n] = { sub, facts }; };
  // Stone and Bronze Age cultures, named by archaeologists
  card(['Sintashta', 'Kelteminar', 'Únětice', 'Dimini', 'Ubaid', 'Amuq D', 'Ghassul', 'Naquada I', 'Nemay', 'Wankarani', 'Hövsgöl Nuur', 'Lake Vygozero', 'Lake Segozerskoye', 'Cycladic'], 'Ancient culture', [['name', 'Named by archaeologists after a place where its remains were found.'], ['gov', 'No written records: we know these people from what they left in the ground.']]);
  card(['Minoan'], 'Minoan Crete', [['where', 'Crete.'], ['fact', 'They built the palace of Knossos, home of the Minotaur legend.']]);
  card(['Canaan'], 'Canaan', [['where', 'Israel, Palestine, Lebanon and western Syria.']]);
  // Ancient Mediterranean and India
  card(['Macedon and Hellenic League', 'Kingdom of Kassander', 'Kingdom of Lysimachus'], 'Kingdom after Alexander', [['where', 'Macedonia, Greece and Thrace.'], ['history', 'Alexander’s generals split his empire after he died in 323 BCE.']]);
  card(['Pergamon', 'Bithynia'], 'Hellenistic kingdom', [['where', 'Western Türkiye.'], ['fact', 'Pergamon had a library second only to Alexandria’s; parchment is named after it.']]);
  card(['Colchis'], 'Colchis', [['where', 'Western Georgia, on the Black Sea.'], ['fact', 'In Greek myth, Jason sailed here for the Golden Fleece.']]);
  card(['Dardania', 'Kingdom of Gala', 'Damot'], 'Ancient kingdom', [['where', 'On the edges of the Mediterranean world.']]);
  card(['Crete'], 'Crete', [['where', 'The island of Crete.']]);
  card(['Kuru', 'Pancala', 'Kosala', 'Kasi', 'Avanti', 'Surasena', 'Malla', 'Vatsa', 'Gandhāra'], 'One of the great kingdoms of ancient India', [['where', 'Northern India and Pakistan.'], ['history', 'Sixteen great kingdoms, the Mahajanapadas, ruled northern India in the Buddha’s time.']]);
  card(['Yue'], 'Kingdom of Yue', [['where', 'Southeast China.']]);
  card(['Boihaenum'], 'Kingdom of the Marcomanni', [['where', 'Bohemia, in Czechia.'], ['name', 'Bohemia is named after the Boii, Celts who lived there first.']]);
  card(['Heruli', 'Suebi', 'Geats', 'West Getaes', 'East Getaes', 'Sabirs', 'Chuds', 'Kurs', 'Ests', 'Mari', 'Polanes', 'Leks', 'Guta', 'Karakalpaks', 'Pechenegs', 'Oghuz', 'Durdzuks'], 'A people of Europe or the steppe', [['where', 'Europe and the steppes.'], ['gov', 'Tribes, each ruled by its own chiefs.']]);
  // Europe, early Middle Ages
  card(['Mercia', 'Northumbria', 'Essex', 'Kent', 'Cantia', 'Anglo-Saxons'], 'Anglo-Saxon kingdom', [['where', 'England.'], ['history', 'England had seven main kingdoms before Wessex united them in the 900s.']]);
  card(['Welsh', 'Dumnonia'], 'Brittonic kingdom', [['where', 'Wales and Cornwall.']]);
  card(['Irlanda'], 'Ireland', [['where', 'Ireland.'], ['gov', 'Many small kingdoms under a High King.']]);
  card(['Broërec', 'Armorica'], 'Brittany', [['where', 'Northwest France.'], ['history', 'Britons from Cornwall and Wales settled here in the 400s–500s; Breton is still close to Cornish.']]);
  card(['Asturias'], 'Kingdom of Asturias, 718–924', [['where', 'Northern Spain.'], ['history', 'The Christian kingdom that began the Reconquista.']]);
  card(['Basques'], 'Basques', [['where', 'The western Pyrenees.'], ['lang', 'Basque is related to no other language on earth.']]);
  card(['Granada'], 'Emirate of Granada, 1238–1492', [['where', 'Southern Spain.'], ['history', 'The last Muslim kingdom in Spain; it built the Alhambra.']]);
  card(['Emirate of Sicily'], 'Emirate of Sicily, 831–1091', [['where', 'Sicily.']]);
  card(['Duchy of Benevento', 'Lombard duchies'], 'Lombard duchy', [['where', 'Southern Italy.']]);
  card(['Sardinia', 'Corsica'], 'Mediterranean island', [['where', 'Sardinia or Corsica.']]);
  card(['Great Moravia'], 'Great Moravia, 833–about 907', [['where', 'Czechia, Slovakia and Hungary.'], ['history', 'Saints Cyril and Methodius came here and made the first Slavic alphabet.']]);
  card(['Croatian kingdom'], 'Kingdom of Croatia', [['where', 'Croatia.'], ['history', 'Joined to Hungary in 1102.']]);
  card(['Danube Bulgars'], 'First Bulgarian Empire', [['where', 'Bulgaria and nearby.']]);
  card(['Raška'], 'Serbia', [['where', 'Serbia.']]);
  card(['Principality of Wallachia'], 'Wallachia', [['where', 'Southern Romania.'], ['history', 'Vlad the Impaler, who inspired Dracula, ruled here.']]);
  card(['Principality of Kyiv', 'Principality of Polotsk', 'Chelmia'], 'Rus principality', [['where', 'Ukraine and Belarus.']]);
  card(['Trebizond'], 'Empire of Trebizond, 1204–1461', [['where', 'Türkiye’s Black Sea coast.'], ['history', 'A piece of Byzantium that outlasted Constantinople by eight years.']]);
  card(['Beylik of Aydin'], 'Turkish beylik', [['where', 'Western Türkiye.']]);
  card(['Republic of Kraków'], 'Free City of Kraków, 1815–1846', [['where', 'Kraków, Poland.']]);
  card(['Danzig'], 'Free City of Danzig, 1920–1939', [['where', 'Gdańsk, Poland.'], ['history', 'Germany’s attack here began World War II in Europe.']]);
  card(['East Prussia'], 'East Prussia', [['where', 'Cut off from the rest of Germany by Poland, 1920–1945.'], ['history', 'Split between Poland and the Soviet Union after 1945.']]);
  card(['Macedonia'], 'North Macedonia', [['history', 'Renamed North Macedonia in 2019.']]);
  // Caucasus
  card(['Kingdom of Georgia', 'Georgian Kingdom', 'Kakheti-Hereti', 'Emirate of Tiflis', 'Tashir', 'Syunik', 'Artsakh', 'Goghtn', 'Arran', 'Shirvan', 'Derbent', 'Khundzi', 'Caucasian Albania'], 'Kingdom of the Caucasus', [['where', 'Georgia, Armenia, Azerbaijan or Dagestan.'], ['gov', 'The Caucasus had many small kingdoms, Christian and Muslim, between the empires.']]);
  // Central and South Asia
  card(['Kwarezm'], 'Khwarazm', [['where', 'The Amu Darya delta, in Uzbekistan.']]);
  card(['Northern Liang'], 'Northern Liang, 397–439', [['where', 'Gansu, in northwest China.']]);
  card(['Kingdom of Kapisa', 'Kingdom of Zunbil'], 'Kingdom of Afghanistan', [['where', 'Afghanistan.']]);
  card(['Kingdom of Kashmir'], 'Kashmir', [['where', 'The Kashmir valley.']]);
  card(['Mazun', 'Maskat'], 'Oman', [['where', 'Oman.']]);
  card(['Chandellas'], 'Chandela dynasty', [['where', 'Central India.'], ['fact', 'They built the temples of Khajuraho.']]);
  card(['Paramas', 'Klachuris', 'Somvamsis', 'Vishnu-Kundins', 'Kadambas', 'Western Gangas', 'Cheras', 'Pandyas', 'Pallava state', 'Pallava', 'Vengi', 'Kali', 'Ambur'], 'Indian dynasty', [['where', 'India.'], ['gov', 'One of many royal families that ruled parts of India.']]);
  card(['Sinhalese kingdom', 'Lambakannas'], 'Sri Lankan kingdom', [['where', 'Sri Lanka.']]);
  card(['Haripunjaya', 'Lavo', 'Lopburi Kingdom', 'Mon States'], 'Mon kingdom', [['where', 'Thailand and Myanmar.']]);
  card(['Champa City States'], 'Champa', [['where', 'Central Vietnam.']]);
  card(['Bega', 'Silia', 'Luva'], 'Small state', [['where', 'On the edge of the empires shown here.']]);
  card(['Goryeo'], 'Goryeo, 918–1392', [['where', 'Korea.'], ['name', 'Korea is named after it.']]);
  card(['Gaya'], 'Gaya confederacy', [['where', 'Southern Korea.']]);
  card(['Hokuzan', 'Chūzan', 'Nanzan'], 'Kingdom of Okinawa', [['where', 'Okinawa.'], ['history', 'Three kingdoms, joined as the Ryukyu Kingdom in 1429.']]);
  // Africa
  card(['Dahomey'], 'Kingdom of Dahomey, about 1600–1894', [['where', 'Benin.'], ['fact', 'Famous for its army of women soldiers.']]);
  card(['Tripolitania', 'Cyrenaica'], 'Ottoman Libya', [['where', 'Libya.']]);
  card(['Africa'], 'Ottoman Tunisia', [['where', 'Tunisia.'], ['name', 'Rome’s province of Africa was here; the whole continent is named after it.']]);
  card(['Merinides', 'Abdelouadides'], 'North African dynasty', [['where', 'Morocco and Algeria.']]);
  card(['Ibadites'], 'Ibadi Muslims', [['where', 'The Algerian Sahara.']]);
  card(['Takrur', 'Tekrur', 'Futa Toro', 'Futa Jalon'], 'Fula state', [['where', 'Senegal and Guinea.']]);
  card(['Shoa'], 'Shewa', [['where', 'Central Ethiopia, around Addis Ababa.']]);
  card(['Arma'], 'Arma of Timbuktu', [['where', 'Timbuktu, Mali.'], ['history', 'Descendants of the Moroccan soldiers who conquered Songhai in 1591.']]);
  card(['First Samori Empire', 'Second Samori Empire', 'Wassoulou Empire'], 'Wassoulou Empire, 1878–1898', [['where', 'Guinea, Mali and Côte d’Ivoire.'], ['history', 'Samori Touré fought the French for years.']]);
  card(['Ndongo'], 'Kingdom of Ndongo', [['where', 'Angola.'], ['history', 'Queen Nzinga fought the Portuguese here; Angola is named after its kings’ title, ngola.']]);
  card(['Sotho', 'Teke', 'Yaka', 'Mbailundu', 'Kuba', 'Ovimbundu', 'Ibadan', 'Dendi Kingdom', 'Sultanate of Damagaram', 'Fante', 'Imbangala', 'Calabar', 'Opobo', 'Ato trading confederacy', 'Kong'], 'African kingdom', [['where', 'Africa, south of the Sahara.'], ['gov', 'One of many African kingdoms before Europeans took over in the 1880s.']]);
  card(['Accra', 'Lagos', 'Cotonou'], 'Colonial port', [['where', 'The West African coast.']]);
  card(['Portuguese Guinea'], 'Portuguese colony', [['where', 'Guinea-Bissau.']]);
  // The Americas before 1492
  card(['Chimú Empire'], 'Chimú Empire, about 900–1470', [['where', 'The north coast of Peru.'], ['fact', 'Its capital Chan Chan was the largest adobe city in the world. The Incas conquered it.']]);
  card(['Mixtecs', 'Zapotec'], 'Mesoamerican people', [['where', 'Oaxaca, Mexico.']]);
  card(['Arawaks', 'Guanahatabeyes', 'Kalinago'], 'Caribbean people', [['where', 'The Caribbean and northern South America.']]);
})();

// Who ruled the kingdoms of Europe: one line of ruling houses per kingdom, under every name the history maps use for it.
// A card shows the house in power in that map's year. Years are reigns, so a map's year can fall in a gap (no line then).
(function () {
  const R = window.HIST_RULERS = [];
  const add = (names, reigns) => R.push({ names, reigns });

  // France in detail: since 1792 it has had five republics and two empires, numbered in order.
  add(['Franks', 'Frankish Kingdom', 'Neustria', 'West Francia', 'Kingdom of France', 'France'], [
    [481, 751, 'the Merovingians', 'Clovis, the first of them, made the Franks Christian. Later the real power passed to their chief ministers, the “mayors of the palace.”'],
    [751, 987, 'the Carolingians', 'Pepin the Short, then his son Charlemagne.'],
    [987, 1328, 'the Capetians', 'Hugh Capet’s family, father to son for over 300 years.'],
    [1328, 1498, 'the House of Valois', 'Cousins of the Capetians. They fought England in the Hundred Years’ War (1337–1453), when Joan of Arc helped Charles VII.'],
    [1498, 1515, 'the Valois-Orléans branch', 'King Louis XII.'],
    [1515, 1589, 'the Valois-Angoulême branch', 'Francis I, who brought Leonardo da Vinci to France.'],
    [1589, 1792, 'the Bourbons', 'Henry IV, then Louis XIII to Louis XVI. Louis XIV, the Sun King, built Versailles.'],
    [1792, 1795, 'the First Republic: the National Convention', 'The revolution ended the monarchy. Louis XVI was executed in 1793, and the Reign of Terror followed.'],
    [1795, 1799, 'the First Republic: the Directory', 'Five directors shared power.'],
    [1799, 1804, 'the First Republic: the Consulate', 'Napoleon Bonaparte ruled as First Consul.'],
    [1804, 1814, 'the First Empire', 'Napoleon I, emperor.'],
    [1814, 1815, 'the Bourbon Restoration', 'Louis XVIII, Louis XVI’s brother. In 1815 Napoleon came back for the “Hundred Days,” until Waterloo.'],
    [1815, 1830, 'the Bourbon Restoration', 'Louis XVIII, then his brother Charles X.'],
    [1830, 1848, 'the July Monarchy', 'King Louis-Philippe, from the Orléans branch of the Bourbons, after the July Revolution of 1830.'],
    [1848, 1852, 'the Second Republic', 'Its president, Louis-Napoléon Bonaparte, made himself emperor.'],
    [1852, 1870, 'the Second Empire', 'Napoleon III, Napoleon’s nephew, until France lost its war with Prussia.'],
    [1870, 1940, 'the Third Republic', 'The longest-lasting French government since the revolution.'],
    [1940, 1944, 'the Vichy regime', 'In World War II Germany occupied France, and Marshal Pétain led a government that worked with the Nazis. De Gaulle led the Free French from London.'],
    [1944, 1946, 'the Provisional Government', 'Led at first by Charles de Gaulle, after the liberation.'],
    [1946, 1958, 'the Fourth Republic', 'Governments changed often; it fell during the war in Algeria.'],
    [1958, 2100, 'the Fifth Republic', 'De Gaulle’s republic, with a strong president. It is France’s government today.']]);
  add(['Carolingian Empire'], [[800, 888, 'the Carolingians', 'Charlemagne was crowned emperor in Rome on Christmas Day, 800.'], [888, 987, 'the Carolingians, now split among rival kings']]);
  add(['East Francia'], [[843, 911, 'the Carolingians'], [911, 919, 'Conrad I'], [919, 1024, 'the Ottonians']]);
  add(['Holy Roman Empire'], [
    [962, 1024, 'the Ottonians', 'Otto the Great was the first emperor.'],
    [1024, 1125, 'the Salians'],
    [1138, 1254, 'the Hohenstaufen', 'Frederick Barbarossa was one of them.'],
    [1273, 1292, 'the Habsburgs', 'Rudolf I, the first Habsburg king.'],
    [1298, 1308, 'the Habsburgs'],
    [1400, 1410, 'the Wittelsbachs', 'King Rupert.'],
    [1410, 1437, 'the House of Luxembourg'],
    [1438, 1740, 'the Habsburgs', 'From 1438 nearly every emperor was a Habsburg.'],
    [1742, 1745, 'the Wittelsbachs'],
    [1745, 1806, 'the Habsburgs (Habsburg-Lorraine)', 'Maria Theresa’s family.']]);
  add(['Austrian Empire', 'Austria Hungary', 'Austro-Hungarian Empire', 'Austria-Hungary'], [[1804, 1918, 'the Habsburgs (Habsburg-Lorraine)', 'Franz Joseph ruled for 68 years, 1848–1916.']]);
  add(['Austria'], [[1918, 1938, 'no king: a republic'], [1938, 1945, 'Nazi Germany, which took it over in 1938'], [1945, 2100, 'no king: a republic']]);
  add(['Hungary', 'Kingdom of Hungary', 'Imperial Hungary'], [
    [1000, 1301, 'the Árpáds', 'Stephen I, its first king, was crowned in 1000.'],
    [1308, 1387, 'the Angevins (House of Anjou)'],
    [1387, 1437, 'the House of Luxembourg', 'King Sigismund.'],
    [1458, 1490, 'Matthias Corvinus (the Hunyadis)'],
    [1490, 1526, 'the Jagiellons'],
    [1526, 1918, 'the Habsburgs'],
    [1920, 1944, 'Admiral Horthy, as regent of a kingdom with no king']]);

  add(['Wessex', 'England', 'English territory', 'Angevin Empire', 'England and Ireland', 'Kingdom of Ireland', 'United Kingdom', 'United Kingdom of Great Britain and Ireland'], [
    [802, 1016, 'the House of Wessex', 'Alfred the Great was one of them.'],
    [1016, 1042, 'Danish kings', 'Cnut the Great ruled England, Denmark and Norway.'],
    [1042, 1066, 'the House of Wessex again', 'Edward the Confessor.'],
    [1066, 1154, 'the Normans', 'William the Conqueror won at Hastings in 1066.'],
    [1154, 1399, 'the Plantagenets', 'Henry II and his sons, including Richard the Lionheart and King John of the Magna Carta.'],
    [1399, 1461, 'the House of Lancaster'],
    [1461, 1485, 'the House of York', 'Lancaster and York fought the Wars of the Roses.'],
    [1485, 1603, 'the Tudors', 'Henry VIII and his daughter Elizabeth I.'],
    [1603, 1649, 'the Stuarts', 'James I, already king of Scotland, united the two crowns.'],
    [1649, 1660, 'no king: the Commonwealth', 'Charles I was executed in 1649, and Oliver Cromwell ruled.'],
    [1660, 1689, 'the Stuarts again'],
    [1689, 1702, 'William III of Orange', 'He ruled with his wife Mary II, a Stuart, until she died in 1694.'],
    [1702, 1714, 'Queen Anne, the last Stuart', 'England and Scotland became one kingdom, Great Britain, in 1707.'],
    [1714, 1901, 'the House of Hanover', 'German princes; Queen Victoria was the last of them.'],
    [1901, 1917, 'the House of Saxe-Coburg and Gotha'],
    [1917, 2100, 'the House of Windsor', 'The same family, renamed during World War I.']]);
  add(['Scotland', 'Scots'], [
    [843, 1034, 'the House of Alpin', 'Kenneth MacAlpin united the Scots and Picts.'],
    [1034, 1286, 'the House of Dunkeld', 'Macbeth was a real king in this time (1040–1057).'],
    [1306, 1371, 'the House of Bruce', 'Robert the Bruce won Scotland’s freedom from England at Bannockburn in 1314.'],
    [1371, 1689, 'the Stewarts (Stuarts)', 'Mary, Queen of Scots, was one of them.'],
    [1689, 1702, 'William III of Orange'],
    [1702, 1707, 'Queen Anne, the last Stuart']]);

  add(['Castilla', 'Castile', 'Castille'], [[1126, 1369, 'the House of Burgundy (Ivrea)'], [1369, 1555, 'the Trastámaras', 'Queen Isabella, who sent Columbus west, was one.']]);
  add(['Aragón'], [[1164, 1410, 'the House of Barcelona'], [1412, 1516, 'the Trastámaras', 'King Ferdinand married Isabella of Castile, joining their kingdoms into Spain.']]);
  add(['Spain'], [
    [1479, 1516, 'Ferdinand and Isabella (the Trastámaras)'],
    [1516, 1700, 'the Habsburgs', 'Charles V ruled Spain, the Holy Roman Empire and the Americas at once.'],
    [1700, 1808, 'the Bourbons', 'A grandson of France’s Louis XIV.'],
    [1808, 1813, 'Joseph Bonaparte', 'Napoleon put his brother on the throne.'],
    [1813, 1868, 'the Bourbons again'],
    [1874, 1931, 'the Bourbons again'],
    [1931, 1939, 'no king: the Second Republic'],
    [1939, 1975, 'Francisco Franco, a dictator'],
    [1975, 2100, 'the Bourbons again']]);
  add(['Portugal'], [
    [1139, 1383, 'the House of Burgundy', 'Afonso I, the first king.'],
    [1385, 1580, 'the House of Aviz', 'Prince Henry the Navigator, who sent ships down Africa, was one.'],
    [1580, 1640, 'the Habsburgs', 'Spain’s kings.'],
    [1640, 1910, 'the House of Braganza'],
    [1910, 1932, 'no king: a republic'],
    [1932, 1974, 'Salazar’s dictatorship'],
    [1974, 2100, 'no king: a republic']]);

  add(['Kyivan Rus', 'Kievan Rus', "Rus' Khaganate"], [[862, 1240, 'the Rurikids', 'Descended from Rurik, a Viking leader.']]);
  add(['Grand Duchy of Moscow', 'Tsardom of Muscovy', 'Russian Empire'], [
    [1283, 1598, 'the Rurikids', 'Ivan the Terrible was one of the last.'],
    [1598, 1605, 'Boris Godunov'],
    [1613, 1917, 'the Romanovs', 'Peter the Great and Catherine the Great; Nicholas II was the last tsar.']]);
  add(['USSR'], [[1922, 1991, 'the Communist Party', 'Lenin, then Stalin (1924–1953).']]);

  add(['Sweden', 'Sweden–Norway'], [
    [1523, 1654, 'the House of Vasa', 'Gustav Vasa freed Sweden from the Kalmar Union.'],
    [1654, 1720, 'the House of Palatinate-Zweibrücken'],
    [1751, 1818, 'the House of Holstein-Gottorp'],
    [1818, 2100, 'the Bernadottes', 'Founded by one of Napoleon’s French marshals.']]);
  add(['Kalmar Union'], [[1397, 1412, 'Queen Margaret I', 'She united the three crowns.'], [1412, 1523, 'kings chosen by the three kingdoms']]);
  add(['Denmark', 'Denmark-Norway'], [[1448, 1863, 'the House of Oldenburg'], [1863, 2100, 'the House of Glücksburg']]);
  add(['Norway'], [[1905, 2100, 'the House of Glücksburg', 'Haakon VII, a Danish prince, became king when Norway left Sweden in 1905.']]);

  add(['Poland'], [[960, 1299, 'the Piasts', 'Mieszko I, the first ruler, became Christian in 966.'], [1300, 1305, 'Wenceslaus II, king of Bohemia'], [1306, 1370, 'the Piasts'], [1370, 1399, 'the Angevins (House of Anjou)'],
    [1764, 1795, 'King Stanisław August Poniatowski, the last king'], [1918, 1939, 'no king: a republic']]);
  add(['Poland-Lithuania', 'Polish–Lithuanian Commonwealth'], [
    [1386, 1572, 'the Jagiellons', 'Lithuania’s Grand Duke Jogaila married Poland’s Queen Jadwiga.'],
    [1587, 1668, 'the House of Vasa', 'Elected kings, from Sweden’s royal family.'],
    [1697, 1763, 'the Wettins of Saxony', 'Elected kings, also rulers of Saxony.'],
    [1764, 1795, 'King Stanisław August Poniatowski, the last king']]);
  add(['Lithuania'], [[1295, 1440, 'the Gediminids']]);
  add(['Brandenburg', 'Prussia'], [[1415, 1918, 'the Hohenzollerns', 'Frederick the Great was one.']]);
  add(['German Empire', 'Germany'], [[1871, 1918, 'the Hohenzollerns', 'The kings of Prussia became German emperors (Kaisers).'], [1918, 1933, 'no king: the Weimar Republic'], [1933, 1945, 'Hitler’s Nazi dictatorship']]);
  add(['Bavaria'], [[1180, 1918, 'the Wittelsbachs']]);
  add(['Saxony'], [[1089, 1918, 'the Wettins']]);
  add(['Hanover'], [[1692, 1866, 'the House of Hanover', 'From 1714 to 1837 the same kings ruled Britain.']]);

  add(['Kingdom of Italy', 'Italy'], [[1861, 1946, 'the House of Savoy', 'Victor Emmanuel II united Italy.'], [1922, 1943, 'Mussolini’s Fascist dictatorship, under the Savoy king']]);
  add(['Kingdom of Sardinia'], [[1720, 1861, 'the House of Savoy']]);
  add(['Naples', 'Kingdom of the Two Sicilies'], [[1504, 1707, 'the Spanish Habsburgs'], [1734, 1861, 'the Bourbons']]);
  add(['Sicily'], [[1266, 1282, 'the Angevins (House of Anjou)'], [1282, 1409, 'the House of Barcelona (Aragon)']]);
  add(['Tuscany'], [[1569, 1737, 'the Medici', 'The banking family of Florence.'], [1737, 1859, 'the Habsburgs (Habsburg-Lorraine)']]);
  add(['Papal States'], [[756, 1870, 'the Popes', 'Elected by the cardinals; not a family.']]);
  add(['Venice'], [[697, 1797, 'the Doges', 'Elected leaders, not a family.']]);

  add(['Eastern Roman Empire', 'Byzantine Empire'], [
    [457, 518, 'the Leonids'], [518, 602, 'the Justinian dynasty', 'Justinian built the great church of Hagia Sophia.'], [610, 711, 'the Heraclians'],
    [717, 802, 'the Isaurians', 'Empress Irene ruled alone, 797–802.'], [867, 1056, 'the Macedonians'], [1081, 1185, 'the Komnenoi'],
    [1185, 1204, 'the Angeloi', 'Crusaders captured Constantinople in 1204.'], [1259, 1453, 'the Palaiologoi', 'The last Byzantine dynasty.']]);
  add(['Ottoman Empire', 'Ottoman Sultanate'], [[1299, 1922, 'the House of Osman', 'Every sultan was a descendant of Osman I.']]);
  add(['Visigoths', 'Visigothic Kingdom'], [[418, 531, 'the Balthi family'], [531, 711, 'elected Visigothic kings']]);
  add(['Ostrogoths'], [[493, 553, 'the Amals', 'Theodoric the Great ruled Italy from Ravenna.']]);

  add(['Netherlands', 'Dutch Republic'], [[1815, 2100, 'the House of Orange-Nassau']]);
  add(['Belgium'], [[1831, 2100, 'the House of Saxe-Coburg and Gotha']]);
  add(['Greece'], [[1863, 1924, 'the House of Glücksburg'], [1924, 1935, 'no king: a republic'], [1935, 1973, 'the House of Glücksburg']]);
  add(['Romania'], [[1866, 1947, 'the Hohenzollern-Sigmaringens']]);
  add(['Bulgaria'], [[1879, 1886, 'Alexander of Battenberg'], [1887, 1946, 'the House of Saxe-Coburg and Gotha']]);
  add(['Serbia'], [[1858, 1903, 'the Obrenović family'], [1903, 1918, 'the Karađorđević family']]);
  add(['Yugoslavia'], [[1918, 1941, 'the Karađorđević family'], [1945, 1980, 'Tito, a communist leader']]);
  add(['Montenegro'], [[1696, 1918, 'the Petrović-Njegoš family']]);
})();

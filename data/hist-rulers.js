// Who ruled the kingdoms of Europe: one line of ruling houses per kingdom, under every name the history maps use for it.
// A card shows the house in power in that map's year. Years are reigns, so a map's year can fall in a gap (no line then).
// Generated from the checked list: each line was checked against the Wikipedia article(s) in src.
(function () {
  const R = window.HIST_RULERS = [];
  const add = (names, reigns, src) => R.push({ names, reigns, src });

  add(["Franks", "Frankish Kingdom", "Neustria", "West Francia", "Kingdom of France", "France"], [
    [481, 751, "the Merovingians", "Clovis I united most of Gaul. Later the real power passed to the kings’ chief ministers, the “mayors of the palace.”"],
    [751, 987, "the Carolingians", "Frankish power reached its height under Charlemagne."],
    [987, 1328, "the Capetians", "Founded by Hugh Capet. The crown passed from father to son until the 1300s."],
    [1328, 1498, "the House of Valois", "A cadet branch of the Capetians. Their claim to the throne led to the Hundred Years’ War with England, when Joan of Arc fought the English."],
    [1498, 1515, "the Valois-Orléans branch", "King Louis XII."],
    [1515, 1589, "the Valois-Angoulême branch", "Francis I."],
    [1589, 1792, "the Bourbons", "Henry IV, then Louis XIII to Louis XVI. Louis XIV moved the royal court to Versailles, which he greatly expanded."],
    [1792, 1795, "the First Republic: the National Convention", "The revolution ended the monarchy. Louis XVI was executed in January 1793, and the Reign of Terror followed."],
    [1795, 1799, "the First Republic: the Directory", "Five directors shared power."],
    [1799, 1804, "the First Republic: the Consulate", "Napoleon Bonaparte ruled as First Consul."],
    [1804, 1814, "the First Empire", "Napoleon I, emperor."],
    [1814, 1815, "the Bourbon Restoration", "Louis XVIII, Louis XVI’s younger brother. In 1815 Napoleon came back for the “Hundred Days,” until his defeat at Waterloo."],
    [1815, 1830, "the Bourbon Restoration", "Two younger brothers of Louis XVI in turn: Louis XVIII, then Charles X."],
    [1830, 1848, "the July Monarchy", "King Louis Philippe, of the House of Bourbon-Orléans, the last Capetian to rule France."],
    [1848, 1852, "the Second Republic"],
    [1852, 1870, "the Second Empire", "Napoleon III. It ended with France’s defeat in the Franco-Prussian War."],
    [1870, 1940, "the Third Republic", "A more lasting republic. It ended when Nazi Germany conquered France in 1940."],
    [1940, 1944, "the Vichy regime", "In World War II Germany occupied most of France, and the Vichy government worked with the Nazis. Charles de Gaulle led the Free French from London."],
    [1944, 1946, "the Provisional Government", "Set up by Charles de Gaulle after the liberation."],
    [1946, 1958, "the Fourth Republic", "It ended in the Algerian crisis of 1958."],
    [1958, 2100, "the Fifth Republic", "Set up by Charles de Gaulle in 1958, with a strengthened presidency. It is France’s government today."],
  ], ["List of French monarchs", "History of France", "Carolingian dynasty"]);
  add(["Carolingian Empire"], [
    [800, 888, "the Carolingians", "Pope Leo III crowned Charlemagne emperor at Rome in 800."],
    [888, 987, "the Carolingians, losing ground to other families"],
  ], ["Carolingian dynasty"]);
  add(["East Francia"], [
    [843, 911, "the Carolingians", "Set up by the Treaty of Verdun in 843."],
    [911, 919, "Conrad I", "The nobles elected one of their own dukes."],
    [919, 1024, "the Ottonians", "Saxon kings."],
  ], ["East Francia"]);
  add(["Holy Roman Empire"], [
    [962, 1024, "the Ottonians", "Otto the Great was crowned emperor in 962."],
    [1027, 1125, "the Salians"],
    [1138, 1254, "the Hohenstaufen", "Frederick I Barbarossa was one of them."],
    [1312, 1313, "the House of Luxembourg"],
    [1328, 1347, "the Wittelsbachs"],
    [1355, 1437, "the House of Luxembourg"],
    [1438, 1740, "the Habsburgs", "After 1438 the title stayed with the Habsburgs, with one short break."],
    [1742, 1745, "the Wittelsbachs", "Emperor Charles VII."],
    [1745, 1765, "the House of Lorraine"],
    [1765, 1806, "the Habsburgs (Habsburg-Lorraine)", "Francis II ended the empire in 1806, after Napoleon defeated him at Austerlitz."],
  ], ["List of Holy Roman emperors"]);
  add(["Austrian Empire", "Austria Hungary", "Austro-Hungarian Empire", "Austria-Hungary"], [
    [1804, 1918, "the Habsburgs (Habsburg-Lorraine)", "Francis II proclaimed the Austrian Empire in 1804. It became Austria-Hungary in 1867 and broke up in 1918."],
  ], ["Austrian Empire", "Austria-Hungary"]);
  add(["Austria"], [
    [1918, 1938, "no king: a republic"],
    [1938, 1945, "Nazi Germany, which annexed it in 1938"],
    [1945, 2100, "no king: a republic", "Fully independent again from 1955."],
  ], ["History of Austria"]);
  add(["Hungary", "Kingdom of Hungary", "Imperial Hungary"], [
    [1000, 1301, "the Árpáds", "Stephen I was crowned in 1000 as its first king."],
    [1308, 1387, "the Angevins (House of Anjou)"],
    [1387, 1437, "the House of Luxembourg"],
    [1458, 1490, "Matthias Corvinus (the Hunyadis)"],
    [1490, 1526, "the Jagiellons"],
    [1526, 1918, "the Habsburgs"],
    [1920, 1946, "no one: a kingdom without a king"],
  ], ["List of Hungarian monarchs"]);
  add(["Wessex", "England", "English territory", "Angevin Empire", "England and Ireland", "Kingdom of Ireland", "United Kingdom", "United Kingdom of Great Britain and Ireland"], [
    [886, 1013, "the House of Wessex", "Alfred the Great, the first of them to rule as king of the Anglo-Saxons."],
    [1013, 1014, "Danish kings", "Sweyn Forkbeard invaded in 1013."],
    [1014, 1016, "the House of Wessex again"],
    [1016, 1042, "Danish kings", "Cnut the Great was the first to call himself “King of England.”"],
    [1042, 1066, "the House of Wessex again", "Edward the Confessor."],
    [1066, 1135, "the Normans", "Harold died at the Battle of Hastings in 1066, and William of Normandy took the throne."],
    [1135, 1154, "the House of Blois", "King Stephen."],
    [1154, 1485, "the Plantagenets, then their branches Lancaster and York", "Lancaster and York fought over the throne in the Wars of the Roses (1455–1485)."],
    [1485, 1603, "the Tudors", "The last was Elizabeth I."],
    [1603, 1649, "the Stuarts", "James VI of Scotland became James I of England, joining the two crowns."],
    [1649, 1660, "no king", "Charles I was executed in 1649, and no monarch reigned until 1660."],
    [1660, 1707, "the Stuarts again", "In 1689 Parliament made Mary II and William III joint rulers. Under Queen Anne, England and Scotland joined as Great Britain in 1707."],
    [1707, 1714, "Queen Anne", "The first monarch of Great Britain."],
  ], ["List of English monarchs", "List of British monarchs"]);
  add(["Scotland", "Scots"], [
    [848, 1034, "the House of Alpin", "Kenneth I MacAlpin was the first king of a united kingdom of most of what became Scotland."],
    [1034, 1040, "the House of Dunkeld"],
    [1040, 1058, "the House of Moray", "Macbeth, a real king, killed Duncan I in battle in 1040 and had a long reign."],
    [1058, 1286, "the House of Dunkeld again"],
    [1306, 1371, "the House of Bruce", "Robert the Bruce was chosen king in 1306."],
    [1371, 1651, "the Stewarts (Stuarts)", "Mary, Queen of Scots, was one of them."],
    [1660, 1707, "the Stuarts again", "Queen Anne was the last monarch of Scotland and the first of Great Britain."],
  ], ["List of Scottish monarchs"]);
  add(["Castilla", "Castile", "Castille"], [
    [1126, 1369, "the House of Burgundy (Ivrea)"],
    [1369, 1555, "the Trastámaras", "Henry of Trastámara won the throne in 1369."],
  ], ["List of monarchs of Castile"]);
  add(["Aragón"], [
    [1164, 1410, "the House of Barcelona"],
    [1412, 1516, "the Trastámaras"],
  ], ["List of Aragonese monarchs"]);
  add(["Spain"], [
    [1479, 1516, "Ferdinand and Isabella (the Trastámaras)"],
    [1516, 1700, "the Habsburgs", "The first, Charles I, was also Holy Roman Emperor as Charles V."],
    [1700, 1808, "the Bourbons", "The first, Philip V, was a grandson of France’s Louis XIV."],
    [1808, 1813, "Joseph Bonaparte", "His brother Napoleon put him on the throne."],
    [1813, 1868, "the Bourbons again"],
    [1870, 1873, "the House of Savoy", "King Amadeo."],
    [1874, 1931, "the Bourbons again"],
    [1931, 1939, "no king: the Second Republic"],
    [1939, 1975, "Francisco Franco, a dictator"],
    [1975, 2100, "the Bourbons again"],
  ], ["List of Spanish monarchs"]);
  add(["Portugal"], [
    [1139, 1383, "the House of Burgundy", "Afonso Henriques made himself the first king of Portugal in 1139."],
    [1385, 1580, "the House of Aviz", "John I won the throne in 1385. His son Prince Henry the Navigator sent captains out into the Atlantic."],
    [1580, 1640, "the Habsburgs", "Spain’s kings, in a union of the two crowns."],
    [1640, 1910, "the House of Braganza", "John IV won Portugal back from Spain in 1640."],
    [1910, 1926, "no king: the First Republic"],
    [1926, 1974, "a dictatorship", "From 1933 it was António de Oliveira Salazar’s Estado Novo."],
    [1974, 2100, "no king: a republic"],
  ], ["History of Portugal"]);
  add(["Kyivan Rus", "Kievan Rus", "Rus' Khaganate"], [
    [862, 1240, "the Rurikids", "Descended, by tradition, from Rurik, a Varangian (Viking) prince who settled at Novgorod in 862."],
  ], ["Rurik dynasty"]);
  add(["Grand Duchy of Moscow", "Tsardom of Muscovy", "Russian Empire"], [
    [1263, 1598, "the Rurikids", "Ivan IV, “the Terrible,” became the first tsar in 1547."],
    [1598, 1605, "Boris Godunov", "The first tsar not from Rurik’s family."],
    [1613, 1917, "the Romanovs", "Peter the Great proclaimed the Russian Empire in 1721; Catherine the Great ruled later. Nicholas II, the last, gave up the throne in 1917."],
  ], ["List of Russian monarchs", "Grand Duchy of Moscow"]);
  add(["USSR"], [
    [1922, 1991, "the Communist Party", "Led first by Lenin. After Lenin died in 1924, Stalin took full power and ruled until his death in 1953."],
  ], ["Soviet Union"]);
  add(["Sweden", "Sweden–Norway"], [
    [1523, 1654, "the House of Vasa", "Gustav I led Sweden out of the Kalmar Union in 1523."],
    [1654, 1720, "the House of Palatinate-Zweibrücken"],
    [1720, 1751, "the House of Hesse"],
    [1751, 1818, "the House of Holstein-Gottorp"],
    [1818, 2100, "the Bernadottes", "Sweden’s royal family today."],
  ], ["List of Swedish monarchs"]);
  add(["Kalmar Union"], [
    [1397, 1523, "one monarch over Denmark, Sweden and Norway", "Queen Margaret I of Denmark designed the union."],
  ], ["Kalmar Union"]);
  add(["Denmark", "Denmark-Norway"], [
    [1448, 1863, "the House of Oldenburg"],
    [1863, 2100, "the House of Glücksburg"],
  ], ["List of Danish monarchs"]);
  add(["Norway"], [
    [1905, 2100, "the House of Glücksburg", "Norway left its union with Sweden in 1905 and chose Prince Carl of Denmark, who became King Haakon VII."],
  ], ["List of Norwegian monarchs"]);
  add(["Poland"], [
    [966, 1138, "the Piasts", "Duke Mieszko I became a Christian in 966."],
    [1138, 1300, "rival Piast dukes, with Poland split"],
    [1300, 1305, "Wenceslaus II, king of Bohemia", "He had taken Kraków in 1291."],
    [1320, 1370, "the Piasts", "Poland was whole again from 1320."],
    [1370, 1399, "the Angevins (House of Anjou)", "Louis I of Hungary, then his daughter Jadwiga."],
    [1764, 1795, "King Stanisław August Poniatowski, the last king", "Poland was partitioned during his reign."],
  ], ["List of Polish monarchs"]);
  add(["Poland-Lithuania", "Polish–Lithuanian Commonwealth"], [
    [1386, 1572, "the Jagiellons", "Jadwiga, queen of Poland, married Jogaila, Grand Duke of Lithuania, who was baptized and crowned in 1386."],
    [1587, 1668, "the House of Vasa", "Elected kings, from the Vasa family."],
    [1697, 1763, "the Wettins of Saxony", "Elected kings, also rulers of Saxony."],
    [1764, 1795, "King Stanisław August Poniatowski, the last king", "Poland–Lithuania was partitioned during his reign."],
  ], ["List of Polish monarchs"]);
  add(["Lithuania"], [
    [1316, 1572, "the Gediminids", "Gediminas ruled from 1316. His descendants included Jogaila, who also became king of Poland."],
  ], ["Gediminids"]);
  add(["Brandenburg", "Prussia"], [
    [1415, 1918, "the Hohenzollerns", "They took the throne of Brandenburg in 1415, and later inherited Prussia."],
  ], ["Margraviate of Brandenburg", "List of monarchs of Prussia"]);
  add(["German Empire", "Germany"], [
    [1871, 1918, "the Hohenzollerns", "Wilhelm I, King of Prussia, became German Emperor in 1871."],
    [1918, 1933, "no king: the Weimar Republic"],
    [1933, 1945, "Hitler’s Nazi dictatorship"],
  ], ["German Empire", "Weimar Republic", "Nazi Germany"]);
  add(["Bavaria"], [
    [1180, 1918, "the Wittelsbachs", "Otto of Wittelsbach became duke of Bavaria in 1180. From 1805 his family were kings."],
  ], ["House of Wittelsbach"]);
  add(["Saxony"], [
    [1423, 1918, "the Wettins", "They had ruled nearby Meissen since 1089. In 1806 Saxony became a kingdom."],
  ], ["House of Wettin"]);
  add(["Hanover"], [
    [1692, 1866, "the House of Hanover", "Its ruler became a prince-elector in 1692. In 1714 the elector, George I, also became king of Great Britain. Prussia annexed Hanover in 1866."],
  ], ["House of Hanover"]);
  add(["Kingdom of Italy", "Italy"], [
    [1861, 1946, "the House of Savoy", "Victor Emmanuel II became the first king of united Italy."],
    [1922, 1943, "Mussolini’s Fascist government, under the Savoy king", "Mussolini became prime minister in 1922; Italy surrendered to the Allies in 1943."],
  ], ["Kingdom of Italy"]);
  add(["Kingdom of Sardinia"], [
    [1720, 1861, "the House of Savoy", "Spain’s rival claimants gave the island to the Duke of Savoy in 1720."],
  ], ["Kingdom of Sardinia"]);
  add(["Naples", "Kingdom of the Two Sicilies"], [
    [1504, 1713, "Spain’s kings", "Ferdinand II of Aragon won Naples from France."],
    [1713, 1734, "the Austrian Habsburgs"],
    [1734, 1861, "the Bourbons", "Spanish troops took Naples for Charles of Bourbon in 1734."],
  ], ["List of monarchs of Naples", "Kingdom of the Two Sicilies"]);
  add(["Sicily"], [
    [1266, 1282, "the Angevins (House of Anjou)"],
    [1282, 1409, "the House of Barcelona (Aragon)"],
  ], ["List of monarchs of Sicily"]);
  add(["Tuscany"], [
    [1569, 1737, "the Medici", "Cosimo I de’ Medici became the first grand duke in 1569."],
    [1737, 1859, "the House of Lorraine (Habsburg-Lorraine)", "Francis Stephen of Lorraine took over when the Medici line died out; his descendants ruled until 1859."],
  ], ["Grand Duchy of Tuscany"]);
  add(["Papal States"], [
    [756, 1870, "the Popes", "The popes, not a family."],
  ], ["Papal States"]);
  add(["Venice"], [
    [697, 1797, "the Doges", "Doges were elected for life by the city’s aristocracy."],
  ], ["List of doges of Venice"]);
  add(["Eastern Roman Empire", "Byzantine Empire"], [
    [457, 518, "the Leonids"],
    [518, 602, "the Justinian dynasty", "Justinian built the great church of Hagia Sophia."],
    [610, 695, "the Heraclians"],
    [717, 802, "the Isaurians", "Empress Irene held power from 780 until she was overthrown in 802."],
    [867, 1059, "the Macedonians"],
    [1081, 1185, "the Komnenoi"],
    [1185, 1204, "the Angeloi", "Crusaders sacked Constantinople in 1204."],
    [1259, 1453, "the Palaiologoi", "They ruled until the Ottomans took Constantinople in 1453."],
  ], ["List of Byzantine emperors", "Byzantine Empire"]);
  add(["Ottoman Empire", "Ottoman Sultanate"], [
    [1299, 1922, "the House of Osman", "All members of the House of Osman, named for its first ruler, Osman I."],
  ], ["List of sultans of the Ottoman Empire"]);
  add(["Visigoths", "Visigothic Kingdom"], [
    [395, 531, "the Balt family", "Their king Alaric sacked Rome in 410."],
    [531, 711, "chosen kings", "Kings were often deposed, and church councils elected some of them."],
  ], ["Balt dynasty", "Visigothic Kingdom"]);
  add(["Ostrogoths"], [
    [493, 553, "the Amals", "Theodoric the Great conquered Italy. Their capital was Ravenna."],
  ], ["Ostrogothic Kingdom"]);
  add(["Netherlands", "Dutch Republic"], [
    [1815, 2100, "the House of Orange-Nassau", "The Netherlands became a kingdom in 1815."],
  ], ["Monarchy of the Netherlands"]);
  add(["Belgium"], [
    [1831, 2100, "the House of Saxe-Coburg and Gotha", "The first king, Leopold I, was a prince of Saxe-Coburg."],
  ], ["Monarchy of Belgium"]);
  add(["Greece"], [
    [1832, 1924, "kings: first Otto, then the House of Glücksburg", "The Greek Assembly elected Prince Vilhelm of Denmark, who became King George I."],
    [1924, 1935, "no king: a republic"],
    [1935, 1973, "the House of Glücksburg", "Constantine II was the last king; the monarchy ended in 1973."],
  ], ["Monarchy of Greece"]);
  add(["Romania"], [
    [1866, 1947, "the Hohenzollern-Sigmaringens", "Parliament offered the throne to Prince Karl of Hohenzollern-Sigmaringen in 1866. The communists ended the monarchy in 1947."],
  ], ["King of Romania"]);
  add(["Bulgaria"], [
    [1879, 1886, "Alexander of Battenberg"],
    [1887, 1946, "the House of Saxe-Coburg and Gotha"],
  ], ["List of Bulgarian monarchs"]);
  add(["Serbia"], [
    [1858, 1903, "the Obrenović family"],
    [1903, 1918, "the Karađorđević family"],
  ], ["List of Serbian monarchs"]);
  add(["Yugoslavia"], [
    [1918, 1941, "the Karađorđević family"],
    [1945, 1980, "Tito, a communist leader", "Josip Broz Tito led communist Yugoslavia until he died in 1980."],
  ], ["Kingdom of Yugoslavia", "Socialist Federal Republic of Yugoslavia"]);
  add(["Montenegro"], [
    [1697, 1918, "the Petrović-Njegoš family"],
  ], ["Petrović-Njegoš dynasty"]);
})();

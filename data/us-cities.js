// More US cities: every state capital, and the big or famous cities the first list left out.
// at: [name in the map data, 'USA', state]. The first fact, "where," is a memory hook for the map.
(function () {
  const c = (id, name, n, st, facts, extra) => place('city-' + id, Object.assign({ name, at: [n, 'USA', st], kind: 'city', sub: 'City · ' + st + ', United States', facts }, extra || {}));
  const cap = (id, name, n, st, facts, extra) => c(id, name, n, st, facts, Object.assign({ sub: 'Capital of ' + st, stateCap: true }, extra || {}));

  // ---------- state capitals ----------
  cap('montgomery', 'Montgomery', 'Montgomery', 'Alabama', [['where', 'In the middle of southern Alabama.'], ['history', 'Rosa Parks refused to give up her bus seat here in 1955, starting the Montgomery bus boycott.']]);
  cap('juneau', 'Juneau', 'Juneau', 'Alaska', [['where', 'In Alaska’s southeast panhandle, the thin strip along Canada.'], ['fact', 'No road connects it to the rest of North America: you arrive by plane or boat.']]);
  cap('little-rock', 'Little Rock', 'Little Rock', 'Arkansas', [['where', 'In the middle of Arkansas, on the Arkansas River.'], ['history', 'In 1957 nine Black students, the Little Rock Nine, integrated Central High School under army guard.']]);
  cap('hartford', 'Hartford', 'Hartford', 'Connecticut', [['where', 'In the middle of Connecticut, on the Connecticut River.'], ['history', 'Mark Twain wrote Tom Sawyer and Huckleberry Finn in his house here.']]);
  cap('dover', 'Dover', 'Dover', 'Delaware', [['where', 'In the middle of Delaware.']], { at: ['Dover', 'USA', 'Delaware'] });
  cap('tallahassee', 'Tallahassee', 'Tallahassee', 'Florida', [['where', 'In the Florida Panhandle, near Georgia, far from Miami.'], ['name', 'From a Muskogee word meaning “old town.”']]);
  cap('boise', 'Boise', 'Boise', 'Idaho', [['where', 'In southwest Idaho.'], ['name', 'From French “boisé,” wooded: trappers were glad to see trees along its river.']]);
  cap('springfield-il', 'Springfield', 'Springfield', 'Illinois', [['where', 'In the middle of Illinois.'], ['history', 'Abraham Lincoln lived and worked here before he became president; he is buried here.']]);
  cap('indianapolis', 'Indianapolis', 'Indianapolis', 'Indiana', [['where', 'Right in the middle of Indiana.'], ['fact', 'Home of the Indianapolis 500 car race, held since 1911.']]);
  cap('des-moines', 'Des Moines', 'Des Moines', 'Iowa', [['where', 'In the middle of Iowa.'], ['fact', 'Its state fair is famous for a cow carved out of butter.']]);
  cap('topeka', 'Topeka', 'Topeka', 'Kansas', [['where', 'In northeast Kansas.'], ['history', 'Brown v. Board of Education (1954), which ended school segregation, began here.']]);
  cap('frankfort', 'Frankfort', 'Frankfort', 'Kentucky', [['where', 'In northern Kentucky, between Louisville and Lexington.']]);
  cap('baton-rouge', 'Baton Rouge', 'Baton Rouge', 'Louisiana', [['where', 'On the Mississippi, upriver from New Orleans.'], ['name', 'French for “red stick,” a pole that marked a hunting boundary.']]);
  cap('augusta-me', 'Augusta', 'Augusta', 'Maine', [['where', 'In southern Maine, on the Kennebec River.']]);
  cap('annapolis', 'Annapolis', 'Annapolis', 'Maryland', [['where', 'On Chesapeake Bay, south of Baltimore.'], ['fact', 'Home of the US Naval Academy.']]);
  cap('lansing', 'Lansing', 'Lansing', 'Michigan', [['where', 'In the middle of Michigan’s mitten.']]);
  cap('st-paul', 'St. Paul', 'St.  Paul', 'Minnesota', [['where', 'Right next to Minneapolis, on the Mississippi: together they are the Twin Cities.']], { alt: ['Saint Paul'] });
  cap('jackson-ms', 'Jackson', 'Jackson', 'Mississippi', [['where', 'In the middle of Mississippi.']]);
  cap('jefferson-city', 'Jefferson City', 'Jefferson City', 'Missouri', [['where', 'In the middle of Missouri, on the Missouri River.'], ['name', 'Named for Thomas Jefferson.']]);
  cap('helena', 'Helena', 'Helena', 'Montana', [['where', 'In western Montana, in the Rockies.'], ['history', 'Founded in 1864 when gold was found in Last Chance Gulch, now its main street.']]);
  cap('lincoln', 'Lincoln', 'Lincoln', 'Nebraska', [['where', 'In eastern Nebraska, southwest of Omaha.'], ['name', 'Renamed for Abraham Lincoln after he died.']]);
  cap('carson-city', 'Carson City', 'Carson City', 'Nevada', [['where', 'In western Nevada, near Lake Tahoe.'], ['name', 'Named for the scout Kit Carson.']]);
  cap('concord', 'Concord', 'Concord', 'New Hampshire', [['where', 'In southern New Hampshire.']]);
  cap('trenton', 'Trenton', 'Trenton', 'New Jersey', [['where', 'On the Delaware River, across from Pennsylvania.'], ['history', 'George Washington crossed the icy Delaware on Christmas night 1776 to win a battle here.']]);
  cap('albany', 'Albany', 'Albany', 'New York', [['where', 'Up the Hudson River, north of New York City.'], ['fact', 'One of the oldest cities in the country, started by the Dutch in 1614.']]);
  cap('raleigh', 'Raleigh', 'Raleigh', 'North Carolina', [['where', 'In the middle of North Carolina.'], ['name', 'For Sir Walter Raleigh, who sent the first English colonists to North Carolina.']]);
  cap('bismarck', 'Bismarck', 'Bismarck', 'North Dakota', [['where', 'In the middle of North Dakota, on the Missouri River.'], ['name', 'Named for Germany’s chancellor, to attract German settlers and money.']]);
  cap('columbus', 'Columbus', 'Columbus', 'Ohio', [['where', 'Right in the middle of Ohio.'], ['people', 'Ohio’s biggest city.']], { at: ['Columbus', 'USA', 'Ohio'] });
  cap('oklahoma-city', 'Oklahoma City', 'Oklahoma City', 'Oklahoma', [['where', 'In the middle of Oklahoma.'], ['history', 'Born in a day: in the Land Run of 1889, about 10,000 people raced in and settled it by nightfall.']]);
  cap('salem-or', 'Salem', 'Salem', 'Oregon', [['where', 'In northwest Oregon, south of Portland.']]);
  cap('harrisburg', 'Harrisburg', 'Harrisburg', 'Pennsylvania', [['where', 'In the middle of Pennsylvania, on the Susquehanna River.']]);
  cap('providence', 'Providence', 'Providence', 'Rhode Island', [['where', 'At the top of Narragansett Bay, in tiny Rhode Island.'], ['history', 'Founded in 1636 by Roger Williams as a place where people could worship as they chose.']]);
  cap('columbia-sc', 'Columbia', 'Columbia', 'South Carolina', [['where', 'In the middle of South Carolina.']]);
  cap('pierre', 'Pierre', 'Pierre', 'South Dakota', [['where', 'In the middle of South Dakota, on the Missouri River.'], ['name', 'Said “PEER.”'], ['people', 'One of the smallest state capitals, about 14,000 people.']]);
  cap('austin', 'Austin', 'Austin', 'Texas', [['where', 'In the middle of Texas.'], ['nature', 'In summer about a million bats fly out from under its Congress Avenue Bridge at dusk.']]);
  cap('montpelier', 'Montpelier', 'Montpelier', 'Vermont', [['where', 'In the middle of Vermont.'], ['people', 'The smallest state capital, about 8,000 people, and the only one with no McDonald’s.']]);
  cap('richmond', 'Richmond', 'Richmond', 'Virginia', [['where', 'In the middle of eastern Virginia, on the James River.'], ['history', 'Capital of the Confederacy during the Civil War.']]);
  cap('olympia', 'Olympia', 'Olympia', 'Washington', [['where', 'At the bottom tip of Puget Sound, south of Seattle.']]);
  cap('charleston-wv', 'Charleston', 'Charleston', 'West Virginia', [['where', 'In western West Virginia, on the Kanawha River.']]);
  cap('madison', 'Madison', 'Madison', 'Wisconsin', [['where', 'In southern Wisconsin, on a strip of land between two lakes.'], ['name', 'For James Madison, the fourth president.']]);
  cap('cheyenne', 'Cheyenne', 'Cheyenne', 'Wyoming', [['where', 'In the southeast corner of Wyoming.'], ['name', 'For the Cheyenne people.']]);

  // ---------- more big and famous cities ----------
  c('birmingham-al', 'Birmingham', 'Birmingham', 'Alabama', [['where', 'In northern Alabama.'], ['history', 'A center of the civil rights movement in 1963.']], { rank: 40 });
  c('mobile', 'Mobile', 'Mobile', 'Alabama', [['where', 'On the Gulf of Mexico, in Alabama’s bottom corner.'], ['fact', 'It held the first Mardi Gras in what is now the United States, in 1703.']], { rank: 60 });
  c('tucson', 'Tucson', 'Tucson', 'Arizona', [['where', 'In southern Arizona, in the Sonoran Desert.'], ['nature', 'Saguaro cacti, the giant ones with arms, grow all around it.']], { rank: 40 });
  c('flagstaff', 'Flagstaff', 'Flagstaff', 'Arizona', [['where', 'In northern Arizona, south of the Grand Canyon.'], ['history', 'Pluto was discovered at its Lowell Observatory in 1930.']], { rank: 70 });
  c('kansas-city', 'Kansas City', 'Kansas City', 'Missouri', [['where', 'On Missouri’s western edge; part of the city is across the line in Kansas.'], ['fact', 'Famous for barbecue and jazz.']], { rank: 35 });
  c('st-louis', 'St. Louis', 'St. Louis', 'Missouri', [['where', 'On the Mississippi, on Missouri’s eastern edge, near where the Missouri River joins.'], ['fact', 'The Gateway Arch, 192 m (630 feet) tall, marks it as the gateway to the West.']], { alt: ['Saint Louis'], rank: 30 });
  c('louisville', 'Louisville', 'Louisville', 'Kentucky', [['where', 'On the Ohio River, on Kentucky’s northern edge.'], ['fact', 'Home of the Kentucky Derby horse race.']], { rank: 40 });
  c('memphis', 'Memphis', 'Memphis', 'Tennessee', [['where', 'On the Mississippi, in Tennessee’s southwest corner.'], ['history', 'Elvis Presley’s home, Graceland, is here. Martin Luther King Jr. was killed here in 1968.']], { rank: 35 });
  c('charlotte', 'Charlotte', 'Charlotte', 'North Carolina', [['where', 'In southern North Carolina, near South Carolina.'], ['people', 'North Carolina’s biggest city.']], { rank: 35 });
  c('baltimore', 'Baltimore', 'Baltimore', 'Maryland', [['where', 'At the top of Chesapeake Bay.'], ['history', 'Watching its fort under attack in 1814, Francis Scott Key wrote “The Star-Spangled Banner.”']], { rank: 30 });
  c('pittsburgh', 'Pittsburgh', 'Pittsburgh', 'Pennsylvania', [['where', 'In western Pennsylvania, where two rivers meet to form the Ohio.'], ['fact', 'Once America’s steel city; it has about 446 bridges.']], { rank: 30 });
  c('cleveland', 'Cleveland', 'Cleveland', 'Ohio', [['where', 'On Lake Erie, in northern Ohio.'], ['fact', 'Home of the Rock and Roll Hall of Fame.']], { rank: 30 });
  c('cincinnati', 'Cincinnati', 'Cincinnati', 'Ohio', [['where', 'On the Ohio River, in Ohio’s southwest corner.']], { rank: 35 });
  c('milwaukee', 'Milwaukee', 'Milwaukee', 'Wisconsin', [['where', 'On Lake Michigan, in southeast Wisconsin.'], ['fact', 'Harley-Davidson motorcycles have been made here since 1903.']], { rank: 35 });
  c('green-bay', 'Green Bay', 'Green Bay', 'Wisconsin', [['where', 'At the bottom of the bay of Green Bay, off Lake Michigan.'], ['fact', 'Its football team, the Packers, is owned by its fans.']], { rank: 70 });
  c('portland-or', 'Portland', 'Portland', 'Oregon', [['where', 'In northern Oregon, where the Willamette meets the Columbia.'], ['name', 'Named by a coin toss in 1845; the loser wanted Boston.']], { rank: 30 });
  c('portland-me', 'Portland', 'Portland', 'Maine', [['where', 'On the coast of southern Maine.'], ['fact', 'Maine’s biggest city. Portland, Oregon, is named after it.']], { rank: 70 });
  c('san-antonio', 'San Antonio', 'San Antonio', 'Texas', [['where', 'In south-central Texas.'], ['history', 'The Alamo, a Spanish mission, was the site of a famous 1836 battle for Texas independence.']], { rank: 30 });
  c('fort-worth', 'Fort Worth', 'Ft.  Worth', 'Texas', [['where', 'Just west of Dallas.'], ['history', 'A cattle town on the Chisholm Trail; cowboys drove herds through on the way to Kansas.']], { alt: ['Ft. Worth'], rank: 35 });
  c('el-paso', 'El Paso', 'El Paso', 'Texas', [['where', 'At Texas’s far western tip, across the Rio Grande from Mexico.'], ['name', 'Spanish for “the pass,” through the mountains.']], { rank: 40 });
  c('orlando', 'Orlando', 'Orlando', 'Florida', [['where', 'In the middle of Florida.'], ['fact', 'Walt Disney World, opened in 1971, is just outside it.']], { rank: 30 });
  c('tampa', 'Tampa', 'Tampa', 'Florida', [['where', 'On Florida’s west coast, on Tampa Bay.']], { rank: 35 });
  c('jacksonville', 'Jacksonville', 'Jacksonville', 'Florida', [['where', 'In Florida’s northeast corner, on the Atlantic.'], ['size', 'The biggest city by land in the lower 48 states.']], { rank: 40 });
  c('key-west', 'Key West', 'Key West', 'Florida', [['where', 'At the very end of the Florida Keys.'], ['fact', 'The southernmost city in the lower 48, 145 km (90 miles) from Cuba.']], { rank: 70 });
  c('omaha', 'Omaha', 'Omaha', 'Nebraska', [['where', 'On the Missouri River, on Nebraska’s eastern edge.']], { rank: 45 });
  c('albuquerque', 'Albuquerque', 'Albuquerque', 'New Mexico', [['where', 'In the middle of New Mexico, on the Rio Grande.'], ['fact', 'Every October hundreds of hot-air balloons rise at once at its Balloon Fiesta.']], { rank: 40 });
  c('tulsa', 'Tulsa', 'Tulsa', 'Oklahoma', [['where', 'In northeast Oklahoma.'], ['history', 'In 1921 a white mob destroyed Greenwood, its prosperous Black neighborhood.']], { rank: 45 });
  c('wichita', 'Wichita', 'Wichita', 'Kansas', [['where', 'In southern Kansas.'], ['fact', 'Called the Air Capital of the World: Cessna and Beech airplanes were born here.']], { rank: 50 });
  c('buffalo', 'Buffalo', 'Buffalo', 'New York', [['where', 'On Lake Erie, at New York’s western end.'], ['nature', 'Niagara Falls is just to its north.']], { rank: 40 });
  c('newark', 'Newark', 'Newark', 'New Jersey', [['where', 'In northern New Jersey, just across from New York City.'], ['people', 'New Jersey’s biggest city.']], { rank: 45 });
  c('virginia-beach', 'Virginia Beach', 'Virginia Beach', 'Virginia', [['where', 'In Virginia’s southeast corner, on the Atlantic.'], ['people', 'Virginia’s biggest city.']], { rank: 40 });
  c('burlington-vt', 'Burlington', 'Burlington', 'Vermont', [['where', 'On Lake Champlain, in northwest Vermont.'], ['people', 'Vermont’s biggest city.']], { rank: 70 });
  c('wilmington-de', 'Wilmington', 'Wilmington', 'Delaware', [['where', 'In northern Delaware, on the Delaware River.'], ['people', 'Delaware’s biggest city.']], { rank: 70 });
  c('manchester-nh', 'Manchester', 'Manchester', 'New Hampshire', [['where', 'In southern New Hampshire.'], ['people', 'The biggest city in northern New England.']], { rank: 70 });
  c('fargo', 'Fargo', 'Fargo', 'North Dakota', [['where', 'On North Dakota’s eastern edge, on the Red River.'], ['people', 'North Dakota’s biggest city.']], { rank: 70 });
  c('sioux-falls', 'Sioux Falls', 'Sioux Falls', 'South Dakota', [['where', 'In South Dakota’s southeast corner.'], ['people', 'South Dakota’s biggest city, named for waterfalls on the Big Sioux River.']], { rank: 70 });
  c('rapid-city', 'Rapid City', 'Rapid City', 'South Dakota', [['where', 'In western South Dakota, by the Black Hills.'], ['fact', 'Mount Rushmore is just southwest of it.']], { rank: 70 });
  c('billings', 'Billings', 'Billings', 'Montana', [['where', 'In southern Montana, on the Yellowstone River.'], ['people', 'Montana’s biggest city.']], { rank: 70 });
  c('bozeman', 'Bozeman', 'Bozeman', 'Montana', [['where', 'In southwest Montana, north of Yellowstone.'], ['history', 'Its Museum of the Rockies has one of the biggest collections of dinosaur fossils in the country.']], { rank: 75 });
  c('fairbanks', 'Fairbanks', 'Fairbanks', 'Alaska', [['where', 'In the middle of Alaska.'], ['nature', 'One of the best places on Earth to see the northern lights.']], { rank: 60 });
  c('spokane', 'Spokane', 'Spokane', 'Washington', [['where', 'In eastern Washington, near Idaho.']], { rank: 55 });
  c('reno', 'Reno', 'Reno', 'Nevada', [['where', 'In western Nevada, near California and Lake Tahoe.'], ['name', 'It calls itself “the Biggest Little City in the World.”']], { rank: 55 });
  c('savannah', 'Savannah', 'Savannah', 'Georgia', [['where', 'On Georgia’s coast, at the South Carolina line.'], ['history', 'Georgia’s first city, laid out in 1733 around 24 leafy squares.']], { rank: 55 });
  c('duluth', 'Duluth', 'Duluth', 'Minnesota', [['where', 'At the far western tip of Lake Superior.'], ['fact', 'Ships sail from here all the way to the Atlantic Ocean.']], { rank: 70 });
  c('hilo', 'Hilo', 'Hilo', 'Hawaii', [['where', 'On the east side of the Big Island of Hawaii.'], ['nature', 'One of the rainiest cities in the United States.']], { rank: 75 });

  window.TOPICS.push(
    { id: 'us-capitals', name: 'State capitals', children: [
      { id: 'capitals-west', name: 'The West', items: ['city-sacramento', 'city-juneau', 'city-honolulu', 'city-salem-or', 'city-olympia', 'city-boise', 'city-carson-city', 'city-helena', 'city-salt-lake-city', 'city-phoenix', 'city-santa-fe', 'city-denver', 'city-cheyenne'] },
      { id: 'capitals-middle', name: 'The middle', items: ['city-bismarck', 'city-pierre', 'city-lincoln', 'city-topeka', 'city-oklahoma-city', 'city-austin', 'city-st-paul', 'city-des-moines', 'city-jefferson-city', 'city-madison', 'city-springfield-il', 'city-lansing', 'city-indianapolis', 'city-columbus'] },
      { id: 'capitals-south', name: 'The South', items: ['city-little-rock', 'city-baton-rouge', 'city-jackson-ms', 'city-montgomery', 'city-tallahassee', 'city-atlanta', 'city-nashville', 'city-frankfort', 'city-columbia-sc', 'city-raleigh', 'city-richmond', 'city-charleston-wv'] },
      { id: 'capitals-east', name: 'The Northeast', items: ['city-harrisburg', 'city-annapolis', 'city-dover', 'city-trenton', 'city-albany', 'city-hartford', 'city-providence', 'city-boston', 'city-montpelier', 'city-concord', 'city-augusta-me'] },
    ] },
    { id: 'us-cities-more', name: 'More US cities', children: [
      { id: 'us-cities-big', name: 'Big cities', items: ['city-san-antonio', 'city-fort-worth', 'city-st-louis', 'city-baltimore', 'city-pittsburgh', 'city-cleveland', 'city-cincinnati', 'city-portland-or', 'city-orlando', 'city-tampa', 'city-kansas-city', 'city-charlotte', 'city-memphis', 'city-milwaukee', 'city-louisville', 'city-jacksonville'] },
      { id: 'us-cities-known', name: 'Cities worth knowing', items: ['city-birmingham-al', 'city-tucson', 'city-el-paso', 'city-albuquerque', 'city-omaha', 'city-tulsa', 'city-wichita', 'city-buffalo', 'city-newark', 'city-virginia-beach', 'city-savannah', 'city-mobile', 'city-reno', 'city-spokane', 'city-fairbanks', 'city-key-west'] },
      { id: 'us-cities-small', name: 'Each state’s biggest & famous towns', items: ['city-portland-me', 'city-burlington-vt', 'city-wilmington-de', 'city-manchester-nh', 'city-fargo', 'city-sioux-falls', 'city-rapid-city', 'city-billings', 'city-bozeman', 'city-green-bay', 'city-duluth', 'city-flagstaff', 'city-hilo'] },
    ] },
  );
  window.PATH.push('capitals-west', 'us-cities-big', 'capitals-middle', 'capitals-south', 'us-cities-known', 'capitals-east', 'us-cities-small');
})();

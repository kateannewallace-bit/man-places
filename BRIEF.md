# Man, Places — Brief (draft 1, 2026-12-09)

This is a **new framework**: it is not built on the Tom's Chalkboard template.
Pilot: **North America**, then refine.

## Goal
Holistic knowledge of places: where they are relative to each other, what they're called and why, who lives there, what they trade, what the land and water are doing. Not just a list of names and shapes. For the whole family, tailored by age but never dumbed down.

## Map source (answering "is there a free map small enough for GitHub?")
**Yes, and it's better than Google Maps for this.** Google Maps puts labels everywhere, which gives quiz answers away. It needs a paid API key and has no historical borders.

- **Natural Earth** (public domain): countries, states and provinces, cities with population ranks, rivers with importance ranks, lakes, and **named marine areas** (seas, gulfs, bays, straits, channels, sounds). There are also physical regions (deserts, ranges, plateaus) and shaded-relief imagery. Tom's Atlas already uses it.
- Size: the whole world at medium detail as TopoJSON is about 1–3 MB. A North America layer at high detail is a few MB. Static files on GitHub Pages are fine, so no map server is needed.
- Rendering: draw our own clean, label-free vector map (D3 or MapLibre). It gets smooth zoom and pan, and we control fonts and contrast, so text grows a little on zoom but has a size cap.
- **Historical borders:** the *historical-basemaps* project has world snapshots from antiquity to 2010, with coarse borders (GPL license; fine for a family app). *CShapes 2.0* is precise for 1886–2019 but non-commercial only. For the North America pilot I'd hand-check a few key years (1600, 1763, 1803, 1848, 1867, 1912, today).
- Hosting: GitHub Pages for the app and map files. Supabase for profiles and progress. No other services are needed.

## Game modes (from your list)
1. **Find it:** the app names a place (text, plus optional spoken voice) and you tap inside its borders.
2. **Pick it:** a place lights up and you choose from 4 names (easier levels).
3. **Name it:** a place lights up and you type the name. Typos are forgiven, and accepted alternates like "USA" or "Holland → Netherlands" count, with a gentle correction.
4. **River and border questions,** e.g. "What river forms the border between Texas and Mexico?" or "Which city sits on the St. Lawrence?"
5. **Era explorer:** pick a year or an era ("Ancient Greece") to see borders for that time, with quizzes on how they changed.

## Layers
- **Political:** countries, capitals, states and provinces, cities (largest first, then descending population, plus culturally important ones regardless of size), and territories as their own entries ("Falklands: British Overseas Territory, claimed by Argentina").
- **Physical:** mountains and ranges, rivers, lakes, deserts, plateaus, islands and archipelagos, oceans, seas, gulfs, bays, channels, straits and sounds.
- **Drill-down regions:** World → North America → Caribbean → Lesser Antilles, and so on. Any node can be a quiz scope.

## The fact card (shown after every correct answer)
Your five, plus what I'd add. Each card shows about 5 facts, rotating so repeat visits show new ones:
- Name origin and etymology, plus the name in its own language (Sweden → Sverige)
- Language(s), with **language family** and related languages
- Form of government
- Major exports and imports
- **Added:** the neighbors ("bordered by…"), which strengthens relative location
- **Added:** the river, mountain or sea that shapes it ("Rio Grande forms its border with…")
- **Added:** population with a family-scale comparison ("about as many people as California")
- **Added:** one history fact and one natural-science or geology fact (San Andreas, Yellowstone)
- **Added:** a flag, with a note on what its symbols mean
- **Kids' animal view:** tap a place to see notable, unique, huge and tiny animals from there

## Learning engine
- Each fact you can be quizzed on is its own card. "Locate Belize", "name Belize", and "capital of Belize" are separate, so one strong skill doesn't hide a weak one.
- Spaced repetition using FSRS, the modern successor to Anki's algorithm. Wrong answers come back soon. Mastered items fade out.
- **Daily 30:** a mix of due reviews, known weak spots, and a few new items. New items enter only when reviews are under control.
- **Mastery badges:** a gold star for a region and skill (e.g. "Central America: countries + capitals") once every item in it is reviewed correctly at a long interval.
- **Age setting:** changes the mode mix (more tapping and 4-choice for young kids, typing for older), the font, how many new items a day, and the fact wording. It doesn't change the substance.
- Young kids: cheerful feedback and the occasional Note Beast cameo (optional).

## Design
Elegant, quiet, cartographic. Water and land are clearly different (WCAG AA contrast). Large readable type that grows slightly on zoom up to a cap. Place names in State Department-style English ("Mexico City", "Côte d'Ivoire" per current US usage).

## North America pilot scope (proposed)
- 23 sovereign countries, plus territories (Greenland, Puerto Rico, Bermuda, Caribbean territories, Saint-Pierre-et-Miquelon…)
- Capitals, and the top ~25 cities plus culturally key ones
- Physical: Rockies, Appalachians, Sierra Madre, Sierra Nevada; Mississippi, Missouri, Rio Grande, St. Lawrence, Colorado, Yukon, Columbia; Great Lakes; Hudson Bay, Gulf of Mexico, Caribbean Sea, Gulf of California, Bering Strait, Panama Canal; Sonoran, Chihuahuan and Mojave deserts; Greater and Lesser Antilles
- Fact cards for all of the above
- Profiles, the Daily 30, FSRS, and one gold star region
- Year selector with ~6 hand-checked snapshots (colonial claims → US expansion → today)

## Katie's answers (2026-12-09)
1. **Device:** everyone plays on iPad. Design for touch first. Typing uses the iPad keyboard, so the layout must stay usable with the keyboard up.
2. **Profiles:** tap your name to play. No passwords.
3. **Voice:** no spoken iPad voice; she doesn't like it. Answering out loud into the microphone is an optional later extra (iPad support is spotty). Multiple choice and typing are the core.
4. **Pilot scope:** add US states, Canadian provinces and territories, and Mexican states.
5. **Mastery levels:**
   - **Gold star:** every item in a region identified correctly 3 times, **on 3 separate days** (agreed 2026-12-09).
   - **Higher mastery, timed:** identify every item in the region within a time limit. The time limit scales to the region's size, at **about 4 seconds per item** (agreed 2026-12-09).
   - **Keeping it:** mastery expires after 3 months unless it's kept up. Mastered items keep coming back in the Daily 30. If a region is at risk of expiring, its items are brought back for a check.
6. **Two names, one app** (decided 2026-12-09). The profile's age decides which one a player sees.
   - **Man, *Places*** for adults. The title is always set with *Places* in italics (Katie, 2026-12-09). It's what Roast Beef from Achewood would say looking at a map. To keep the joke from wearing thin, it appears only as the title. The adult experience is otherwise elegant and plain, with no running gags or catchphrases.
   - **Mapotaur** for kids. He is **his own character, not Note Beast** (Katie, 2026-12-09). He has his own identity, so Tom doesn't expect Note Beast's elaborate endings here. Mapotaur is a **wise minotaur**: a calm, knowing guide, not playful-scary. He **introduces and closes each round**, with a short opener and a short send-off that mentions how it went. He does **not** react to every answer. **His art must be beautiful, not crude like Note Beast's** (Katie, 2026-12-09). Do not use the Note Beast drawing style or its SVG helpers. Aim for refined illustration that fits an elegant map app: fine, confident linework, a restrained palette in harmony with the map, careful anatomy and light. Think of the figures in the margins of an old atlas, not cartoon clip art. Show Katie a sample to approve before building around him. He never appears to die, and no X eyes. There are no elaborate animated endings.
   - Repo and folder: man-places.

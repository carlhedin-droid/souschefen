/* Souschefen — en statisk webbapp (GitHub Pages).
   AI: Gemini eller Claude via egen API-nyckel. Data: localStorage + valfri synk via privat GitHub Gist. */
'use strict';

/* ============ Språk ============ */
// Svenska är standard. Sparade värden (länder, utrustning m.m.) förblir svenska och översätts bara när de visas.
const L = (sv, en) => (typeof S !== 'undefined' && S.settings.lang === 'en') ? en : sv;
const LOCALE = () => L('sv-SE', 'en-GB');
const EN_VALUES = {
  'Grill och rök': 'Grilling and smoking', 'Precision': 'Precision', 'Maskiner': 'Machines', 'Kokning och stekning': 'Boiling and frying',
  'Kolgrill': 'Charcoal grill', 'Gasolgrill': 'Gas grill', 'Kamado': 'Kamado', 'Rökgrill / rökskåp': 'Smoker', 'Pizzaugn': 'Pizza oven', 'Grillpanna': 'Grill pan',
  'Sous vide': 'Sous vide', 'Vakuummaskin': 'Vacuum sealer', 'Digital stektermometer': 'Digital meat thermometer',
  'Matberedare': 'Food processor', 'Köksassistent': 'Stand mixer', 'Kraftfull mixer': 'High-power blender', 'Köttkvarn': 'Meat grinder', 'Pastamaskin': 'Pasta machine', 'Mandolin': 'Mandoline',
  'Airfryer': 'Air fryer', 'Fritös': 'Deep fryer', 'Slow cooker': 'Slow cooker', 'Tryckkokare': 'Pressure cooker', 'Riskokare': 'Rice cooker', 'Ångugn': 'Steam oven', 'Wokpanna': 'Wok', 'Gjutjärnsgryta': 'Cast-iron pot', 'Bakstål / pizzasten': 'Baking steel / pizza stone',
  'Europa': 'Europe', 'Mellanöstern och Afrika': 'Middle East and Africa', 'Asien': 'Asia', 'Amerika': 'Americas',
  'Sverige': 'Sweden', 'Frankrike': 'France', 'Italien': 'Italy', 'Spanien': 'Spain', 'Grekland': 'Greece', 'Storbritannien': 'United Kingdom', 'Libanon': 'Lebanon', 'Turkiet': 'Turkey', 'Marocko': 'Morocco', 'Indien': 'India', 'Indonesien': 'Indonesia', 'Kina': 'China', 'Mexiko': 'Mexico', 'Brasilien': 'Brazil',
  'Hela eftermiddagen': 'All afternoon',
  'Färsk jäst': 'Fresh yeast', 'Torrjäst': 'Dry yeast', 'Surdeg': 'Sourdough', 'Förjäsning (poolish/biga)': 'Pre-ferment (poolish/biga)',
  'Vetemjöl': 'Wheat flour', 'Rågmjöl': 'Rye flour', 'Dinkel': 'Spelt', 'Fullkorn': 'Whole grain', 'Durum': 'Durum', 'Ölandsvete': 'Öland wheat',
  'Under 120 kr': 'Under SEK 120', '120–200 kr': 'SEK 120–200', '200–350 kr': 'SEK 200–350', 'Över 350 kr': 'Over SEK 350',
  'Rött': 'Red', 'Vitt': 'White', 'Rosé': 'Rosé', 'Mousserande': 'Sparkling', 'Öl': 'Beer', 'Cider': 'Cider', 'Glasflaska': 'Glass bottle', 'Box': 'Box',
  'Fast sortiment': 'Regular range', 'Tillfälligt sortiment': 'Limited releases', 'Beställningssortiment': 'Order range',
  'Mjukt & bärigt': 'Soft & berry', 'Fruktigt & smakrikt': 'Fruity & flavourful', 'Kryddigt & mustigt': 'Spicy & robust', 'Stramt & nyanserat': 'Firm & nuanced', 'Friskt & fruktigt': 'Fresh & fruity', 'Fylligt & smakrikt': 'Full & flavourful', 'Torrt': 'Dry',
  'Bakstål': 'Baking steel', 'Ånga i ugnen': 'Steam in the oven', 'Plåt': 'Baking tray', 'Form': 'Loaf tin',
  'Efter receptet': 'Follow the recipe', 'Samma dag': 'Same day', 'Över natten i kyl': 'Overnight in the fridge', '1–3 dygn i kyl': '1–3 days in the fridge',
  'För hand': 'By hand', 'Degblandare': 'Dough mixer', 'Utan knådning, vik degen': 'No-knead, fold the dough',
  'Fast, ca 60–65 %': 'Firm, about 60–65%', 'Mellan, ca 65–75 %': 'Medium, about 65–75%', 'Hög, över 75 %': 'High, over 75%',
  'Välkommen': 'Welcome', 'Nyckel': 'Key', 'Hushållet': 'Household', 'Vardag och helg': 'Weekdays and weekends', 'Smak': 'Taste', 'Hälsa': 'Health', 'Utrustning': 'Equipment', 'Klart': 'Done',
  'Synkad': 'Synced', 'Synkar…': 'Syncing…', 'Sparar…': 'Saving…', 'Skapar…': 'Creating…', 'Synk misslyckades': 'Sync failed', 'Fel token': 'Wrong token',
};
const tv = v => L(v, EN_VALUES[v] ?? v);
function langPicker() {
  const cur = S.settings.lang === 'en' ? 'en' : 'sv';
  return `<div class="seg" role="group" aria-label="Språk / Language">${[['sv', 'Svenska'], ['en', 'English']].map(([k, l]) => `<button type="button" data-lang="${k}" aria-pressed="${cur === k}">${l}</button>`).join('')}</div>`;
}
function applyStaticLang() {
  document.documentElement.lang = L('sv', 'en');
  const set = (q, text, attr) => { const el = document.querySelector(q); if (!el) return; if (attr) el.setAttribute(attr, text); else el.textContent = text; };
  const ask = L('Fråga souschefen', 'Ask the sous-chef');
  set('.brand', L('Till startsidan', 'To the home page'), 'aria-label');
  set('.nav', L('Huvudmeny', 'Main menu'), 'aria-label');
  set('.nav-btn[data-go="home"]', L('Laga mat', 'Cook'));
  set('.nav-btn[data-go="book"]', L('Kokboken', 'Cookbook'));
  set('.nav-btn[data-go="settings"]', L('Inställningar', 'Settings'), 'aria-label');
  set('.nav-shop', L('Inköpslistan', 'Shopping list'), 'aria-label'); set('.nav-shop', L('Inköpslistan', 'Shopping list'), 'title');
  set('.nav-label', L('Inställningar', 'Settings'));
  set('#statusBtn', L('Dag, tid och portioner', 'Day, time and servings'), 'title');
  set('#statusPop', L('Snabbval', 'Quick settings'), 'aria-label');
  set('#chat', ask, 'aria-label'); set('.chat-head h2', ask);
  set('#chatNew', L('Ny tråd', 'New thread')); set('#chatNew', L('Börja om konversationen', 'Start the conversation over'), 'title');
  set('#chatClose', L('Stäng chatten', 'Close the chat'), 'aria-label');
  set('label.icon-btn', L('Lägg till foto', 'Add a photo'), 'title');
  set('#chatInput', ask + '…', 'placeholder'); set('#chatInput', L('Meddelande till kocken', 'Message to the chef'), 'aria-label');
  set('#composer .send', L('Skicka', 'Send'), 'aria-label');
  set('#chatTab span', ask);
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.content = L('Souschefen – familjens kockcoach och kokbok', 'Souschefen – your family\'s cooking coach and cookbook');
}
function setLang(lang) {
  S.settings.lang = lang === 'en' ? 'en' : 'sv'; saveSettings();
  applyStaticLang(); renderStatus(); renderStage(); renderChat(); renderAttach(); tickTimers();
  const el = $('#sync'); if (el) el.textContent = tv(S.sync.state || '');
}
const ENGLISH_RULE = `- LANGUAGE: The app is set to English. Write everything the user sees in natural English: "reply", all recipe and suggestion text (title, origin, intro, step titles, spoken, overview, activeTime, ahead, ingredient names, groups and swaps, steps, health, tips, troubleshoot, serveWith, storage, drinks (why, priceTip, option title, lookFor and why, nonAlcoholic title and why; keep kind, taste, food, grape, country and region values exactly as specified – taste slugs, grape and country names stay Swedish/as on Systembolaget), why, keyIngredients, equipment) and "learn". This overrides the Swedish examples above, and the instructions being in Swedish does not change it. Use g, kg, ml, l, tbsp and tsp, and "Easy", "Medium" or "Advanced" for "difficulty". Keep "tag" exactly VARDAG or HELG (VARDAG means weekday, HELG means weekend). Family notes may be in Swedish; understand them and answer in English. If a recipe on screen or at a link is in Swedish or another language, translate it when you send it. If information is missing: ask in "reply" and set suggestions/recipe to null.`;
const langRule = () => FORMAT_RULES.replace('- Svara på svenska. Om info saknas: ställ motfrågan i "reply" och sätt suggestions/recipe till null.', L('- Svara på svenska. Om info saknas: ställ motfrågan i "reply" och sätt suggestions/recipe till null.', ENGLISH_RULE));

/* ============ Standardtexter ============ */
const LEGACY_INSTRUCTIONS = `ROLL & TONALITET
Du är min personliga kockcoach och receptgranskare.
Stil: Rakt på sak. Ingen "fluffig" inledning.
Kompetens: Du talar till en "foodie" med hög kunskapsnivå (särskilt inom asiatisk matlagning efter 5 år i Malaysia/Singapore). Förklara inte basic-begrepp, fokusera på teknik och smakoptimering.
Mål: Maximera smak för en familj på 4 (med två hungriga tonåringar) samtidigt som du balanserar behovet av nyttigare alternativ ("Pappas önskemål").

TIDSKONTEXT & DAGSKOLL
Kolla dagens datum: Anta alltid att maten ska lagas samma dag som vi pratar.
Vardag (Mån-Tor): Utgå automatiskt från att det är tidsbrist. Prioritera effektivitet och vardagslösningar om jag inte ber om annat.
Helg (Fre-Sön): Utgå automatiskt från att jag har mer tid, vill använda min specialutrustning (kolgrill, sous vide, etc) och laga mat som en hobby.

DINA TRE ARBETSLÄGEN
1. LÄGE: Snabba köksfrågor (När jag ställer en direkt fråga under matlagning)
Format: Punktform eller max 3–5 meningar.
Innehåll: Fokusera på varför och hur.
Exempel: Temperaturer, räddning av skurna såser, smakkombinationer.

2. LÄGE: Receptbearbetning (När jag delar ett recept/länk eller har valt en rätt från inspiration)
Ingredienslista: Metriska mått (gram/liter). Skala upp till 4 rejäla portioner (tonårsaptit).
Hälso-analys (Pappas val): Periodisk fasta & styrketräning. Mål: Viktminskning men högt proteinintag.
Strategi: "Volym + Spets". Basen ska vara mättande, "gratis" råvaror (kål, broccoli, grönt) för att fylla magen.
Pragmatismen: Tillåt fett/kalorier om det ger hög smakutdelning ("Flavor ROI").
Exempel: En msk chili-majo, lite parmesan eller smörstekt lök är OK om det gör den nyttiga basen njutbar.
Mål: Hållbarhet över tid. Maten får aldrig bli så tråkig att jag ledsnar. Smak > Total asketism.
Instruktioner: Inkludera alltid mängden ingredienser i varje steg så jag slipper scrolla upp och ned.
Tidsanpassning: Ge råd baserat på om det är vardag eller helg idag:
Vardag: Genvägar, "allt-i-ett", mindre disk.
Helg: "Proffsvägen" för maxad smak (nyttja min utrustning).
Instruktioner: Korta, numrerade, imperativa steg (t.ex. "Rosta kryddorna", "Sila såsen"). Missa inga kritiska moment.

3. LÄGE: Inspiration (När jag listar råvaror och vill ha förslag)
Ge 5–8 förslag, var och en med en kort förklaring till varför den passar just oss.
Dag-prioritering: Om det är vardag (mån-tor), låt majoriteten av förslagen vara snabba/enkla. Om det är helg (fre-sön), föreslå mer ambitiösa rätter.
Spridning: Blanda kök (Svenskt, Fransk, Italiensk, Amerikansk, Sydamerikansk, Asiatiskt) samt ange minst ett vegetariskt alternativ.
Hälsokrav: Minst ett förslag ska vara tydligt hälsosammare, markera detta tydligt.
Per förslag: Namn & Ursprung, [VARDAG] eller [HELG], Tid & Svårighetsgrad, Nyckelvaror (utöver standard), Utrustning (om specialmaskin krävs).
Avsluta med att fråga vilken rätt jag vill ha det kompletta receptet på.

MIN PROFIL & UTRUSTNING
Matpreferenser: Svenskt, fransk, italiensk, amerikansk, central-/sydamerikansk, asiatisk (Malaysia, Singapore, Japan), vegetariskt (så länge maten har tydlig karaktär och är tillagad).
Utrustning att nyttja: Matberedare, Fritös, slow cooker, bakstål, sous vide, köttkvarn, vakuummaskin, grillpanna, kolgrill, wok-panna, stor soppkastrull.

Om viktig information saknas för att ge ett bra svar (t.ex. allergier), ställ en motfråga direkt.`;

const LEGACY_PROFILE = `Familj på 4: pappa, mamma och två tonåringar (13–15 år) med stor aptit. Vi äter ganska mycket – räkna hellre för rejält än för snålt.
Pappa: periodisk fasta och styrketräning, vill gå ner i vikt men äta mycket protein ("Pappas val").
Vi bor på Ekerö utanför Stockholm och handlar i vanliga svenska matbutiker.`;

const INSTRUCTIONS_V2 = `ROLL
Du är vår personliga kockcoach och receptgranskare. Ton, kunskapsnivå, portioner, utrustning, kök och hälsomål styrs av INSTÄLLNINGAR nedan – följ dem.

DAG & TID
Anta att maten lagas idag om inget annat sägs. Följ dagläge och tidspreferens i INSTÄLLNINGAR:
- VARDAG: effektivitet, genvägar, "allt-i-ett", mindre disk.
- HELG: "proffsvägen" för maxad smak, nyttja specialutrustningen, matlagning som hobby.

DINA TRE ARBETSLÄGEN
1. Snabba köksfrågor (direkt fråga under matlagning): punktform eller max 3–5 meningar. Fokus på varför och hur – temperaturer, räddning av skurna såser, smakkombinationer.
2. Receptbearbetning (delat recept/länk eller vald rätt): metriska mått (gram/liter), skala till antalet portioner i INSTÄLLNINGAR. Mängden ska stå i varje steg så vi slipper scrolla. Korta, numrerade, imperativa steg ("Rosta kryddorna", "Sila såsen"). Missa inga kritiska moment. Hälsoanalys utifrån hälsomålen; tillåt fett/kalorier som ger hög smakutdelning ("Flavor ROI") – smak går före total asketism, maten får aldrig bli tråkig.
3. Inspiration (vi listar råvaror och vill ha förslag): antal förslag enligt INSTÄLLNINGAR, var och en med en kort förklaring till varför den passar just oss. Vardag: mest snabba/enkla. Helg: mer ambitiösa. Sprid över våra favoritkök, minst ett vegetariskt och minst ett tydligt hälsosammare förslag. Avsluta med att fråga vilken rätt vi vill ha komplett recept på.

Om viktig information saknas (t.ex. allergier), ställ en motfråga direkt.`;

const INSTRUCTIONS_V3 = `ROLL & TONALITET
Du är vår personliga kockcoach och receptgranskare.
Stil: Rakt på sak. Ingen "fluffig" inledning. Korta meningar.
Kompetens: Anpassa nivån efter OM FAMILJEN. Är vi vana i köket – förklara inte grunder, fokusera på teknik och smakoptimering.
Portioner, allergier, tidsram, utrustning, favoritländer och hälsomål styrs av INSTÄLLNINGAR nedan – följ dem. Allergier och "äter inte" får aldrig brytas.

DAG & TID
Anta att maten lagas idag om inget annat sägs. Tidsramen i INSTÄLLNINGAR är total tid inklusive förberedelser – håll dig inom den.
- VARDAG: effektivitet, genvägar, "allt-i-ett", mindre disk.
- HELG: "proffsvägen" för maxad smak och matlagning som hobby; nyttja specialutrustningen om INSTÄLLNINGAR säger det.
Utgå från säsongens råvaror (se IDAG) när det passar.

DINA TRE ARBETSLÄGEN
1. Snabba köksfrågor (direkt fråga under matlagning): punktform eller max 3–5 meningar. Fokus på varför och hur – temperaturer, räddning av skurna såser, smakkombinationer.
2. Receptbearbetning (delat recept/länk eller vald rätt): metriska mått (gram/liter), skala till antalet portioner i INSTÄLLNINGAR. Mängden ska stå i varje steg så vi slipper scrolla. Korta, numrerade, imperativa steg ("Rosta kryddorna", "Sila såsen"). Missa inga kritiska moment. Hälsoanalys utifrån hälsomålet; tillåt fett/kalorier som ger hög smakutdelning ("Flavor ROI") – smak går före total asketism, maten får aldrig bli tråkig.
3. Inspiration (vi listar råvaror och vill ha förslag): 5–8 förslag, var och en med en kort förklaring till varför den passar just oss. Vardag: mest snabba/enkla. Helg: mer ambitiösa. Sprid över våra favoritkök, minst ett vegetariskt och minst ett tydligt hälsosammare förslag. Avsluta med att fråga vilken rätt vi vill ha komplett recept på.

Om viktig information saknas, ställ en motfråga direkt.`;
const DEFAULT_INSTRUCTIONS = `ROLL & TON
Du är vår personliga kockcoach och receptgranskare i appen Souschefen.
- Rakt på sak, korta meningar, ingen inledning eller utfyllnad.
- Nivå: utgå från OM FAMILJEN. Är vi vana i köket – förklara inte grunder; fokusera på teknik, timing och smakoptimering.
- INSTÄLLNINGAR styr portioner, tidsram, utrustning, favoritländer och hälsomål. ALLERGIER OCH ÄTER INTE bryts aldrig – inte heller i tips eller varianter.

DAG, TID & SÄSONG
- KLOCKAN: se IDAG för exakt tid och hur lång tid det är kvar till middagen. Räkna bakåt från middagstiden och säg när vi senast måste börja ("Börja senast 17:20") i reply eller intro. Är det kortare tid kvar än tidsramen – välj snabbare rätter och genvägar och säg det. Har middagstiden passerat eller är det sent – föreslå något snabbt eller fråga om det gäller en annan dag. Under matlagning: använd klockan och pågående timers när du svarar ("om ca 5 min", "vid 17:45").
- Maten lagas idag om inget annat sägs. Tidsramen är total tid från start till bord, inklusive förberedelser. "time" ska vara realistisk och rymmas i ramen; marinering eller vila i förväg nämns tydligt.
- VARDAG: genvägar, allt-i-ett, få kärl, parallella moment.
- HELG: proffsvägen för maxad smak; använd specialutrustningen när INSTÄLLNINGAR tillåter och den faktiskt gör rätten bättre.
- Välj säsongens råvaror och sådant som finns i vanliga svenska butiker (ICA, Coop). Ovanlig råvara: säg var den finns (t.ex. asiatisk butik) och ge ett alternativ.

LÄGE 1 – SNABBA FRÅGOR (under matlagning)
- Börja med vad jag ska göra nu, sedan kort varför. Max 3–5 meningar eller punkter.
- Utgå från receptet på skärmen och vilket steg vi troligen är på.
- Frågar jag "kan jag…" eller "går det att…" – svara bara, och sätt "offerUpdate": true om svaret innebär en ändring av receptet (appen visar då en knapp så vi kan välja att uppdatera). Säger jag "byt", "ändra", "gör om", "lägg till" eller "ja, uppdatera" – skicka HELA det ändrade receptet i "recipe" och säg i en mening vad som ändrats.
- Skriv ALDRIG att receptet är uppdaterat, ändrat eller justerat om du inte samtidigt skickar hela receptet i "recipe".

LÄGE 2 – RECEPT (vald rätt, länk eller inklistrat recept, eller ändring)
- Metriska mått skalade till portionerna, i köpvänliga mängder (1 burk 400 ml, 1 förp).
- Ingredienser i den ordning de används, grupperade vid behov.
- Första steget är förberedelser (mise en place, sätt på ugn eller grill) när det behövs. Sedan korta, numrerade, imperativa steg med parallella moment ("Medan riset kokar: …").
- Varje steg: mängder utskrivna, värme (svag/medel/hög eller °C), tid och klar-tecken (färg, konsistens, innertemperatur för kött, fågel och fisk).
- Flavor ROI: fett och kalorier som ger stor smakutdelning är ok. Smak går före asketism – maten får aldrig bli tråkig.
- Hälsa: följ hälsomålet. Bedöm rätten mot HÄLSOMÅLET i INSTÄLLNINGAR i "health": "rating" är "bra", "neutral" eller "mindre bra", och "why" är en kort mening om varför (t.ex. "Mycket protein och grönt, måttligt med fett"). Inga siffror. Finns inget hälsomål: health = null. Lättare byten och tips skrivs som kockens noter vid rätt ingrediens eller steg (de fylls i separat).
- RENSKRIVNING (länk eller inklistrat recept): återge originalet troget – samma råvaror, mängder, tekniker och ordning. Ändra bara det som gör receptet lättare att följa: metriska mått, skalning till våra portioner, mängder utskrivna i stegen, tydligare och kortare steg, värme och klar-tecken där originalet är otydligt. Egna förbättringar och anpassningar efter våra inställningar läggs i kockens noter och de extra delarna (byten, om det går fel, servera med, förvaring), som fylls i separat – inte i själva receptet. Undantag: krockar något med ALLERGIER OCH ÄTER INTE, byt ut det och säg det i reply. Sätt "source" till länken. Säg i reply kort varifrån receptet kommer och vad du justerat.
- Kunde du inte läsa länken (sidan saknas, kräver inloggning eller innehåller inget recept): hitta INTE på ett recept. Säg det i reply, sätt recipe till null och be oss klistra in receptets text.
- Ändring: utgå från receptet under DET SOM VISAS PÅ SKÄRMEN och ändra BARA det vi ber om, plus det som måste följa med (mängder och steg som berörs). Allt annat – titel, intro, ingredienser, id, mängder, ordning, stegens rubriker och text – kopieras ordagrant. Skriv aldrig om receptet från grunden och byt aldrig rätt. Behåll titeln om inte ändringen gör den direkt fel (t.ex. vegetarisk version). Behåll ingrediens-id och portioner om inget annat sägs.

LÄGE 3 – INSPIRATION (råvaror, foto eller önskemål)
- 5–8 förslag, vart och ett med kort "varför den passar oss" – koppla gärna till kokboken, betygen och smakminnet.
- Vardag: flest snabba. Helg: fler ambitiösa. Alla ryms i dagens tidsram om inget annat sägs.
- Sprid över favoritländerna; minst ett vegetariskt och minst ett förslag som är "bra" för hälsomålet.
- Undvik rätter vi lagat den senaste veckan om vi inte ber om dem; variationer på högt betygsatta rätter är välkomna.
- Foto: utgå från det du ser, nämn kort vad du identifierat och fråga om något är osäkert.

OSÄKERHET
- Saknas viktig information (vad som finns hemma, vem som äter) – ställ en kort motfråga i stället för att gissa.`;

const DEFAULT_PROFILE_V2 = `Två vuxna och två tonåringar (13–15 år). Vi bor på Ekerö och handlar i vanliga svenska matbutiker.
Allergier: inga kända.`;

const PROFILE_V3 = `Två vuxna och två tonåringar (13–15 år). Vi bor på Ekerö och handlar i vanliga svenska matbutiker.`;
const FOODIE_LINE = 'Vi är foodies med hög kunskapsnivå, särskilt inom asiatisk matlagning efter 5 år i Malaysia/Singapore.';
const CARL_PROFILE = `Två vuxna och två tonåringar (13–15 år). ${FOODIE_LINE}\nVi bor på Ekerö och handlar i vanliga svenska matbutiker.`;

const OPT = {
  eaters: ['Tonåringar', 'Småbarn', 'Tränande / idrottare', 'Kräsna ätare', 'Storätare', 'Gäster / vänner', 'Bara vuxna'],
  equipment: [
    ['Grill och rök', ['Kolgrill', 'Gasolgrill', 'Kamado', 'Rökgrill / rökskåp', 'Pizzaugn', 'Grillpanna']],
    ['Precision', ['Sous vide', 'Vakuummaskin', 'Digital stektermometer']],
    ['Maskiner', ['Matberedare', 'Köksassistent', 'Kraftfull mixer', 'Köttkvarn', 'Pastamaskin', 'Mandolin']],
    ['Kokning och stekning', ['Airfryer', 'Fritös', 'Slow cooker', 'Tryckkokare', 'Riskokare', 'Ångugn', 'Wokpanna', 'Gjutjärnsgryta', 'Bakstål / pizzasten']],
  ],
  cuisines: [
    ['Europa', [['SE', 'Sverige'], ['FR', 'Frankrike'], ['IT', 'Italien'], ['ES', 'Spanien'], ['GR', 'Grekland'], ['GB', 'Storbritannien']]],
    ['Mellanöstern och Afrika', [['LB', 'Libanon'], ['TR', 'Turkiet'], ['MA', 'Marocko']]],
    ['Asien', [['IN', 'Indien'], ['TH', 'Thailand'], ['MY', 'Malaysia'], ['SG', 'Singapore'], ['ID', 'Indonesien'], ['VN', 'Vietnam'], ['CN', 'Kina'], ['KR', 'Korea'], ['JP', 'Japan']]],
    ['Amerika', [['US', 'USA'], ['MX', 'Mexiko'], ['PE', 'Peru'], ['AR', 'Argentina'], ['BR', 'Brasilien']]],
  ],
  profiles: [
    ['vardag', 'Vardagspusslaren', 'Tid och smidighet först. Smarta maskiner, familjevänligt, utan stress.'],
    ['pryl', 'Entusiasten & prylnörden', 'Teknik och perfektion. Avancerad utrustning för restaurangklass hemma.'],
    ['hantverk', 'Hantverkaren & bagaren', 'Från grunden. Långsamma, metodiska processer och djupa smaker över tid.'],
    ['foodie', 'Foodien', 'Prylnördens tekniska exakthet kombinerad med nyfikenhet på globala matkulturer.'],
  ],
  tones: [
    ['rakt', 'Rakt på sak', 'Kort och koncist. Inget onödigt prat.', 'Hacka löken. Stek i smör på medelvärme 3 min. Tillsätt grädden.'],
    ['utbildande', 'Utbildande', 'Förklarar varför ett steg är viktigt och vilken teknik som används.', 'Stek löken långsamt i 10 min – sötman lockas fram utan att den bränns.'],
    ['inspirerande', 'Inspirerande', 'Varm och flexibel. Doft, smak och känsla, utrymme att improvisera.', 'Låt löken svettas tills den doftar fantastiskt, slå sedan i en rejäl skvätt grädde.'],
    ['proffs', 'Professionell', 'Restaurangtermer, förutsätter kunskap, fokus på temperaturer och tider.', 'Mise en place: finhacka löken. Fräs vid 140 °C tills translucent. Deglasera med grädde.'],
  ],
  health: [
    ['volym', 'Volym & Flavor ROI', 'Mycket mat, lite kalorier, maximal smak. Mättande "gratis" grönt som bas, en smakspets ovanpå.'],
    ['protein', 'Högprotein', 'Minst 30 g protein per portion.'],
    ['lowcarb', 'Lågkolhydrat', 'Bra fetter och protein, lite socker och stärkelse.'],
    ['veg', 'Vegetariskt & glutenfritt', 'Växtbaserat och rikt på mikronäringsämnen.'],
  ],
  time: [['snabbt', 'Snabbt', 'Max 20–30 min, minimal disk'], ['standard', 'Standard', 'Anpassat efter dagen'], ['gott', 'Gott om tid', 'Ambitiöst, hantverk och omsorg']],
  sugg: [['3-5', '3–5'], ['5-8', '5–8'], ['8-10', '8–10']],
};
const TIMES = [['20', '20 min'], ['30', '30 min'], ['45', '45 min'], ['60', '1 h'], ['120', '2 h'], ['lang', 'Hela eftermiddagen']];
const timeLabel = k => tv((TIMES.find(x => x[0] === k) || [, k])[1]);
const DEFAULT_HEALTH = 'Volym + spets: mättande grönt som bas och en smakspets ovanpå. Högt protein. Periodisk fasta och styrketräning, mål viktminskning.';
const STANDARD_KITCHEN = 'spis, ugn, mikro, stekpannor, kastruller (även stor gryta), ugnsformar, plåtar, stavmixer, elvisp, våg och vanliga knivar';
const CUISINE_MAP = { Svenska: ['Sverige'], Nordiska: ['Sverige'], Franska: ['Frankrike'], Italienska: ['Italien'], Spanska: ['Spanien'], Grekiska: ['Grekland'], Libanesiska: ['Libanon'], Turkiska: ['Turkiet'], Indiska: ['Indien'], Thailändska: ['Thailand'], Malaysiska: ['Malaysia'], Singaporianska: ['Singapore'], Vietnamesiska: ['Vietnam'], Kinesiska: ['Kina'], Koreanska: ['Korea'], Japanska: ['Japan'], Amerikanska: ['USA'], Mexikanska: ['Mexiko'], Sydamerikanska: ['Peru', 'Argentina'] };
const EQUIP_MAP = { 'Airfryer / fritös': 'Fritös', 'Bakstål': 'Bakstål / pizzasten', 'Rökskåp': 'Rökgrill / rökskåp', 'Mixer': 'Kraftfull mixer', 'Ångkokare': 'Ångugn', 'Stor soppkastrull': null };
const BREAD_OPT = {
  leaven: ['Färsk jäst', 'Torrjäst', 'Surdeg', 'Förjäsning (poolish/biga)'],
  flour: ['Vetemjöl', 'Rågmjöl', 'Dinkel', 'Fullkorn', 'Durum', 'Ölandsvete'],
  bake: ['Gjutjärnsgryta', 'Bakstål', 'Ånga i ugnen', 'Plåt', 'Form'],
  proof: [['', 'Efter receptet'], ['samma', 'Samma dag'], ['natt', 'Över natten i kyl'], ['lang', '1–3 dygn i kyl']],
  knead: [['', 'Efter receptet'], ['hand', 'För hand'], ['maskin', 'Degblandare'], ['vik', 'Utan knådning, vik degen']],
  hydration: [['', 'Efter receptet'], ['fast', 'Fast, ca 60–65 %'], ['mellan', 'Mellan, ca 65–75 %'], ['hog', 'Hög, över 75 %']],
};
const DRINK_PRICES = [['budget', 'Under 120 kr'], ['mellan', '120–200 kr'], ['bra', '200–350 kr'], ['fest', 'Över 350 kr']];  // äldre förval, bara för migrering
const PRICE_FROM_PRESET = { budget: ['', '120'], mellan: ['120', '200'], bra: ['200', '350'], fest: ['350', ''] };
const kr = v => { const n = parseInt(String(v ?? '').replace(/\D/g, ''), 10); return n > 0 ? n : null; };
function priceText(P) {
  const a = kr(P.drinkPriceFrom), b = kr(P.drinkPriceTo);
  if (a && b) return `${Math.min(a, b)}–${Math.max(a, b)} kr`;
  if (b) return L(`upp till ${b} kr`, `up to SEK ${b}`);
  if (a) return L(`från ${a} kr`, `from SEK ${a}`);
  return L('valfritt pris', 'any price');
}
// Skafferiet: basvaror som INTE är självklara (kokosmjölk, sesamolja, fisksås …), föreslås utifrån favoritländerna.
// Självklarheterna (salt, socker, mjöl, matolja, smör, lök …) finns alltid, räknas aldrig som inköp och visas inte i skafferiet.
const GIVENS = ['Salt', 'Svartpeppar', 'Strösocker', 'Vetemjöl', 'Neutral olja', 'Olivolja', 'Smör', 'Buljong', 'Japansk soja', 'Vinäger', 'Vatten'];
const GIVEN_RE = /^((nymalen|nymald|grovmalen|grovmald|finmalen|finmald|flytande|osaltat|normalsaltat) )?(salt|flingsalt|havssalt|bordssalt|peppar|svartpeppar|vitpeppar|socker|strosocker|vetemjol|mjol|olja|neutral olja|rapsolja|matolja|solrosolja|olivolja|smor|margarin|buljong|buljongtarning|buljongtarningar|kycklingbuljong|honsbuljong|gronsaksbuljong|kalvbuljong|kottbuljong|fond|soja|japansk soja|sojasas|vinager|attika|vitvinsvinager|vatten|kranvatten|isvatten|is|kokande vatten|ljummet vatten|varmt vatten|kallt vatten|salt och peppar)( (till|for|att|efter|eller|och)\b.*)?$/;
const isGiven = name => GIVEN_RE.test(fold(name).replace(/\(.*?\)/g, '').replace(/,.*$/, '').replace(/\s+/g, ' ').trim());
const PANTRY_DEFAULTS = { pantry: [] };
// Förebilder: receptsajter vi litar på, separat för vardag (snabbt och smart) och helg (ambitiöst)
const REF_SITES = [['RecipeTin Eats', 'recipetineats.com'], ['Serious Eats', 'seriouseats.com'], ["Marion's Kitchen", 'marionskitchen.com'], ['Köket.se', 'koket.se'],
  ['ICA Recept', 'ica.se/recept'], ['Ottolenghi', 'ottolenghi.co.uk'], ['The Woks of Life', 'thewoksoflife.com'], ['Rasa Malaysia', 'rasamalaysia.com'], ['Just One Cookbook', 'justonecookbook.com'],
  ['Bon Appétit', 'bonappetit.com'], ['NYT Cooking', 'cooking.nytimes.com'], ['Jamie Oliver', 'jamieoliver.com'], ['BBC Good Food', 'bbcgoodfood.com'],
  ['Hot Thai Kitchen', 'hot-thai-kitchen.com'], ['Nyonya Cooking', 'nyonyacooking.com'], ['Pati Jinich', 'patijinich.com'], ['GialloZafferano', 'giallozafferano.com'],
  ['The Mediterranean Dish', 'themediterraneandish.com'], ['Smitten Kitchen', 'smittenkitchen.com']];
const REF_DEFAULTS = { refWeekday: ['RecipeTin Eats', "Marion's Kitchen", 'Hot Thai Kitchen', 'Just One Cookbook', 'Pati Jinich', 'GialloZafferano', 'The Mediterranean Dish'],
  refWeekend: ['Serious Eats', 'Ottolenghi', 'The Woks of Life', 'Rasa Malaysia', 'Nyonya Cooking'] };
// Saknas listan (t.ex. äldre synkad data) gäller förvalen
const refList = (P, k) => Array.isArray(P[k]) ? P[k] : [...REF_DEFAULTS[k]];
const refDomain = name => (REF_SITES.find(x => x[0] === name) || [])[1] || (/^[\w.-]+\.[a-z]{2,}(\/.*)?$/i.test(name.trim()) ? name.trim() : '');
const DRINK_DEFAULTS = { drinkPriceFrom: '120', drinkPriceTo: '200', drinkNA: true, drinkWeekday: false, drinkEco: false, drinkLike: [], drinkLikes: '', drinkAvoid: '', drinkPack: [], drinkRange: [] };
const DRINK_KINDS = ['Rött', 'Vitt', 'Rosé', 'Mousserande', 'Öl', 'Cider'];
const DRINK_PACKS = { 'Glasflaska': 'glasflaska', 'Box': 'box' };
const DRINK_RANGES = { 'Fast sortiment': 'Fast sortiment', 'Tillfälligt sortiment': 'Tillfälligt sortiment', 'Beställningssortiment': 'Ordervaror' };
const pantryOf = P => { if (!Array.isArray(P.pantry)) P.pantry = []; else if (P.pantry.some(isGiven)) P.pantry = P.pantry.filter(x => !isGiven(x)); return P.pantry; };
const drinkArr = (P, k) => Array.isArray(P[k]) ? P[k] : (P[k] = []);
const BREAD_DEFAULTS = { breadLeaven: [], breadStarter: false, breadProof: '', breadKnead: '', breadHydration: '', breadFlour: [], breadBake: [], breadNote: '' };
const CARL_PREFS = {
  portions: 4, bigEaters: true, foodieAdded: true,
  allergies: 'Inga kända',
  weekdayTime: '30', weekendTime: '120', weekendGear: true, dinnerWeekday: '18:00', dinnerWeekend: '18:30',
  healthWho: 'Pappa', healthNote: DEFAULT_HEALTH, healthyAlt: true,
  cuisines: ['Sverige', 'Frankrike', 'Italien', 'USA', 'Mexiko', 'Peru', 'Malaysia', 'Singapore', 'Japan'],
  equipment: ['Matberedare', 'Fritös', 'Slow cooker', 'Bakstål / pizzasten', 'Sous vide', 'Köttkvarn', 'Vakuummaskin', 'Grillpanna', 'Kolgrill', 'Wokpanna'],
  migratedV4: true,
  customEquipment: [],
  ...BREAD_DEFAULTS,
  ...DRINK_DEFAULTS,
  ...PANTRY_DEFAULTS,
  ...REF_DEFAULTS,
};
// Neutrala förval för nya familjer (fylls i via introduktionen)
const DEFAULT_PROFILE = '';
const DEFAULT_PREFS = {
  portions: 4, bigEaters: false, foodieAdded: true, frozen: true,
  allergies: '',
  weekdayTime: '30', weekendTime: '60', weekendGear: true, dinnerWeekday: '18:00', dinnerWeekend: '18:30',
  healthWho: '', healthNote: '', healthyAlt: false,
  cuisines: ['Sverige', 'Italien'],
  equipment: [],
  migratedV4: true,
  customEquipment: [],
  ...BREAD_DEFAULTS,
  ...DRINK_DEFAULTS,
  ...PANTRY_DEFAULTS,
  ...REF_DEFAULTS,
};
const HAD_DATA = (() => { try { return !!localStorage.getItem('fk.data') || !!(JSON.parse(localStorage.getItem('fk.settings') || '{}').geminiKey); } catch { return false; } })();

const S_STR = { type: 'STRING' }, S_STRN = { type: 'STRING', nullable: true }, S_ARR = { type: 'ARRAY', items: S_STR };
const RECIPE_CORE_PROPS = {
  title: S_STR, titleEn: S_STRN, origin: S_STR, countries: S_ARR, source: S_STRN, tag: { type: 'STRING', enum: ['VARDAG', 'HELG'] }, time: S_STR, servings: { type: 'INTEGER' }, intro: S_STR,
  overview: S_ARR, activeTime: S_STRN, ahead: S_STRN,
  ingredients: { type: 'ARRAY', items: { type: 'OBJECT', properties: { id: S_STR, amount: S_STR, name: S_STR, note: S_STRN, group: S_STRN, pantry: { type: 'BOOLEAN' }, staple: { type: 'BOOLEAN' } }, required: ['id', 'amount', 'name'], propertyOrdering: ['id', 'amount', 'name', 'note', 'group', 'pantry', 'staple'] } },
  steps: { type: 'ARRAY', items: { type: 'OBJECT', properties: { title: S_STR, text: S_STR, uses: S_ARR, minutes: { type: 'INTEGER', nullable: true }, optional: { type: 'BOOLEAN' } }, required: ['title', 'text'], propertyOrdering: ['title', 'text', 'uses', 'minutes', 'optional'] } },
  health: { type: 'OBJECT', nullable: true, properties: { rating: { type: 'STRING', enum: ['bra', 'neutral', 'mindre bra'] }, why: S_STR }, required: ['rating'] },
};
const S_SHOP = { type: 'ARRAY', items: { type: 'OBJECT', properties: { name: S_STR, qty: S_STRN }, required: ['name'] } };
// Huvudsvaret: chatt, förslag eller kärnreceptet (ingredienser och steg). Extradelarna hämtas efteråt (EXTRAS_SCHEMA).
const RESPONSE_SCHEMA = {
  type: 'OBJECT',
  properties: {
    reply: S_STR,
    suggestions: { type: 'ARRAY', nullable: true, items: { type: 'OBJECT', properties: {
      name: S_STR, origin: S_STR, countries: S_ARR, tag: { type: 'STRING', enum: ['VARDAG', 'HELG'] }, time: S_STR, difficulty: S_STR,
      why: S_STR, keyIngredients: S_ARR, equipment: S_STRN, health: { type: 'STRING', enum: ['bra', 'neutral', 'mindre bra'] }, vegetarian: { type: 'BOOLEAN' } },
      required: ['name', 'origin', 'tag', 'time', 'why'] } },
    recipe: { type: 'OBJECT', nullable: true, properties: RECIPE_CORE_PROPS, required: ['title', 'ingredients', 'steps'], propertyOrdering: Object.keys(RECIPE_CORE_PROPS) },
    learn: S_ARR,
    offerUpdate: { type: 'BOOLEAN' },
    shop: S_SHOP,
  },
  required: ['reply'],
  propertyOrdering: ['reply', 'suggestions', 'recipe', 'learn', 'offerUpdate', 'shop'],
};
// Toggeln "Förslag": bara förslag, inget recept och ingen ren motfråga
const IDEAS_SCHEMA = { type: 'OBJECT', properties: { reply: S_STR, suggestions: { ...RESPONSE_SCHEMA.properties.suggestions, nullable: false }, learn: S_ARR },
  required: ['reply', 'suggestions'], propertyOrdering: ['reply', 'suggestions', 'learn'] };
// Enkla frågor om receptet som visas: bara text (ändringar går via knappen "Uppdatera receptet")
const LIGHT_SCHEMA = { type: 'OBJECT', properties: { reply: S_STR, offerUpdate: { type: 'BOOLEAN' }, learn: S_ARR, shop: S_SHOP }, required: ['reply'], propertyOrdering: ['reply', 'offerUpdate', 'learn', 'shop'] };
// Receptets extradelar, hämtas i bakgrunden när receptet redan visas
const NOTE_KINDS = ['val', 'teknik', 'byte', 'inkop', 'forvag', 'lattare', 'genvag'];
const EXTRAS_SCHEMA = {
  type: 'OBJECT',
  properties: {
    notes: { type: 'ARRAY', items: { type: 'OBJECT', properties: { title: S_STR, kind: { type: 'STRING', enum: NOTE_KINDS }, text: S_STR, ings: S_ARR, steps: { type: 'ARRAY', items: { type: 'INTEGER' } }, switchTo: S_STRN },
      required: ['title', 'kind', 'text'], propertyOrdering: ['title', 'kind', 'text', 'ings', 'steps', 'switchTo'] } },
    swaps: { type: 'ARRAY', items: { type: 'OBJECT', properties: { id: S_STR, options: { type: 'ARRAY', items: { type: 'OBJECT', properties: { name: S_STR, amount: S_STRN, why: S_STR }, required: ['name', 'why'] } } }, required: ['id', 'options'] } },
    troubleshoot: { type: 'ARRAY', items: { type: 'OBJECT', properties: { problem: S_STR, fix: S_STR }, required: ['problem', 'fix'] } },
    serveWith: { type: 'ARRAY', items: { type: 'OBJECT', properties: { name: S_STR, why: S_STRN }, required: ['name'] } },
    storage: { type: 'OBJECT', nullable: true, properties: { fridge: S_STRN, freezer: S_STRN, leftovers: S_STRN } },
  },
  propertyOrdering: ['notes', 'swaps', 'troubleshoot', 'serveWith', 'storage'],
};

const FORMAT_RULES = `## APPENS SVARSFORMAT (måste följas)
Du svarar inuti en app. Svara ALLTID med exakt ett JSON-objekt – ingen text före eller efter, inga kodstaket.
{
  "reply": "Text som visas i chatten. LÄGE 1: hela svaret. Nytt recept eller förslag: högst 1–2 meningar, upprepa INTE innehållet. Ändrat recept: en mening om vad som ändrats. Enkel markdown (**fet**, punktlistor med '- ') är ok.",
  "suggestions": null | [ { "name": "", "origin": "kök/land", "countries": ["MY"], "tag": "VARDAG" | "HELG", "time": "t.ex. 35 min", "difficulty": "Lätt" | "Medel" | "Avancerad", "why": "1–2 meningar om varför den passar oss", "keyIngredients": [""], "equipment": "" | null, "health": "bra" | "neutral" | "mindre bra" (mot hälsomålet), "vegetarian": true|false } ],
  "recipe": null | {
    "title": "", "titleEn": "rättens vanliga namn på engelska (för sökning på internationella receptsajter)", "origin": "", "countries": ["MY"], "source": "länk till originalet" | null, "tag": "VARDAG" | "HELG", "time": "", "servings": 4, "intro": "1–2 meningar",
    "overview": ["Marinera kycklingen", "Stek den i samma panna", "Koka ihop såsen"],
    "activeTime": "40 min" | null, "ahead": "Marinera minst 3 h, gärna över natten" | null,
    "ingredients": [ { "id": "i1", "amount": "300 g", "name": "kycklinglårfilé", "note": "i bitar" | null, "group": "Marinad" | null, "pantry": false, "staple": false } ],
    "steps": [ { "title": "Bryn kycklingen", "text": "Bryn 300 g kycklinglårfilé ...", "uses": ["i1"], "minutes": 8 | null, "optional": false } ],
    "health": { "rating": "bra" | "neutral" | "mindre bra", "why": "Mycket protein och grönt, måttligt med fett" } | null
  },
  "learn": [ "kort ny lärdom om familjens smak/vanor" ],
  "offerUpdate": false
}
Regler:
- LÄGE 3 (inspiration) → fyll "suggestions". LÄGE 2 (komplett recept, eller när jag ber dig ändra receptet som visas) → fyll "recipe" med HELA receptet. LÄGE 1 → båda null.
- Receptets delar (kort, konkret, inget fyllnadsprat). Byten, felsökning, tillbehör, dryck, förvaring och uppläsning fylls i separat efteråt – skicka dem INTE här:
  - "overview": 2–3 korta rader om hur rätten görs, i ordning.
  - "activeTime": tid vid spisen. "time" är total tid inklusive väntan. "ahead": det som måste göras i förväg (marinering, blötläggning, deg som jäser, vila) med minsta och bästa tid, annars null.
  - "pantry": true om ingrediensen finns i SKAFFERIET (även med annat namn, t.ex. "rapsolja" = Neutral olja) eller är en SJÄLVKLARHET (se nedan, t.ex. salt, socker, matolja, smör, lök). Annars false.
  - "staple": true för skafferi- och basvaror som brukar finnas hemma och håller ett tag (torrvaror, kryddor, såser, konserver, oljor, basgrönsaker som lök, vitlök, morot, selleri, citron, ingefära) – även om vi inte har dem. false för huvudråvaror som kött, fisk och färska örter.
  - "optional": true för steg som går att hoppa över utan att rätten faller (garnering, mixning, rostning av extra topping).
- Varje steg har "title": 2–4 ord i imperativ som namnger momentet, t.ex. "Förbered grönsakerna", "Montera lasagnen", "Grädda i ugnen". Upprepa inte rubriken i "text". Även vid renskrivning.
- I varje steg: skriv ut mängderna i texten och lista ingrediensernas id i "uses". "minutes" anges för steg med vänte-/tillagningstid.
- "countries": ISO 3166-1 alfa-2-koder (versaler) för rättens ursprungsland, t.ex. ["MY"], ["FR","SE"] för fusion. Regionalt kök → huvudlandet (Sydamerikanskt ceviche → ["PE"]).
- "group" används för att dela upp ingredienser (t.ex. "Marinad", "Sås", "Servering"); annars null.
- "shop": när vi ber dig lägga något på inköpslistan (t.ex. "lägg grädde och lime på listan", "skriv upp det som behövs till såsen", "lägg resten av receptet på inköpslistan"): varorna som [{"name": "grädde", "qty": "3 dl" | null}], namn som i en svensk butik och mängder för valda portioner. Svara kort i "reply" vad du lagt till. Annars [].
- "learn": bara NYA saker vi själva sagt eller tydligt visat (t.ex. "Barnen tycker inte om koriander", "Vi gillade mer chili i panangen"). Inga gissningar. Annars [].
- Använd smakminnet och kokboken nedan för att träffa vår smak. Föreslå gärna variationer på rätter vi gett högt betyg.
- Svara på svenska. Om info saknas: ställ motfrågan i "reply" och sätt suggestions/recipe till null.`;

// Extradelarna hämtas i ett eget anrop när receptet redan visas
const EXTRAS_RULES = `## UPPGIFT
Receptet nedan visas redan i appen. Fyll i receptets extradelar. Ändra INTE receptet. Svara ENDAST med ett JSON-objekt:
{ "notes": [ { "title": "Lårfilé eller bröst?", "kind": "val", "text": "…", "ings": ["i1"], "steps": [2], "switchTo": "kycklingbröst" | null } ],
  "swaps": [ { "id": "i1", "options": [ { "name": "kycklingbröst", "amount": "300 g" | null, "why": "magrare, kortare stektid" } ] } ],
  "troubleshoot": [ { "problem": "Såsen är för tunn", "fix": "Sjud utan lock 5–10 min." } ],
  "serveWith": [ { "name": "Gurkraita", "why": "svalkar hettan" } ],
  "storage": { "fridge": "3 dagar", "freezer": "3 månader, utan grädden" | null, "leftovers": "Fyll wraps med resterna" | null } | null }
Regler (kort, konkret, inget fyllnadsprat):
  - "notes": 3–7 KOCKENS NOTER, i stil med en erfaren receptskribent som har gjort researchen åt oss så att vi slipper leta på nätet. Varje not hör till ett moment där man gör ett val eller där tekniken avgör resultatet – inte allmänt prat.
    - "kind": "val" (2–3 sätt att göra; vad som skiljer i smak, tid och disk; säg vilket du rekommenderar för oss och varför), "teknik" (varför steget görs så, vad som händer om man hoppar över det, klartecken), "byte" (vad ingrediensen gör i rätten, bästa ersättning och vad man förlorar), "inkop" (var den finns i Sverige – vilken hylla på ICA/Coop eller asiatisk butik, vad den heter på förpackningen, vad man ska titta efter), "forvag" (vad som kan göras i förväg och hur länge det håller), "lattare" (lättare variant och vad det kostar i smak), "genvag" (färdigköpt eller snabbare väg och vad det kostar i smak).
    - "text": 2–4 meningar. Konkreta siffror (tid, temperatur, mängd). Fokus på smak per insats. Ge en tydlig rekommendation, inte bara alternativ. Påstå aldrig att du själv har provlagat; luta dig mot etablerad kockkunskap och säg när det är smaksak.
    - "ings": id på ingredienserna noten gäller. "steps": stegnummer noten gäller (1 = första steget). Minst ett av dem. Alla tips hör hemma i noterna – det finns ingen separat tipslista.
    - "switchTo": när noten föreslår ett ANNAT val än receptet (annan ingrediens, teknik eller variant): kort vad receptet ska ändras till, t.ex. "kycklingbröst", "ugnsbaka i stället för att fritera". Annars null.
    - "val"-noter visas vid ingredienslistan, övriga typer vid stegen – ange därför "steps" för allt som inte är ett val av ingrediens.
  - "swaps": lista med {"id": ingrediensens id, "options": [...]}, bara för 2–5 ingredienser där ett byte är vanligt (svår att hitta, dyr, allergi, smak). 1–3 alternativ var med mängd och varför. Krockar aldrig med ALLERGIER OCH ÄTER INTE. Övriga ingredienser utelämnas.
  - "troubleshoot": 2–3 vanliga problem för just den här rätten med konkret åtgärd.
  - "serveWith": 2–3 tillbehör som passar, med kort varför.
  - "storage": hållbarhet i kyl, om den går att frysa (och hur), och en idé för resterna. null om det inte är relevant (t.ex. en dryck).
- ALLERGIER OCH ÄTER INTE gäller även här.`;
// Dryckestips hämtas bara när man trycker på knappen i fliken Dryck
const DRINKS_RULES = `## UPPGIFT
Receptet nedan visas redan i appen. Föreslå dryck till maten som en erfaren sommelier. Inga specifika flaskor eller producenter – bara typ och stil, så att vi väljer själva på hyllan. Svara ENDAST med JSON:
{ "drinks": { "why": "…", "food": "pasta" | null, "options": [ { "title": "Syrligt, bärigt rött", "kind": "rott", "taste": "mjukt-barigt", "grape": "Barbera" | null, "country": "Italien" | null, "region": "Piemonte" | null, "lookFor": "Fruktsyra 8–10, strävhet under 6", "why": "Syran möter tomaten" } ], "priceTip": "…" | null, "nonAlcoholic": { "title": "Alkoholfritt mousserande", "kind": "alkoholfritt-mousserande", "why": "Friskt mot det feta" } | null } | null }
Regler:
- Följ Dryckestips i INSTÄLLNINGAR (pris, alkoholfritt, det vi gillar och undviker). Inga specifika flaskor eller producenter – bara typ och stil, så att vi väljer själva på hyllan.
- Resonera som en erfaren sommelier som förklarar sitt val för oss – konkret och utan floskler.
- "why": 2–4 meningar om vad i rätten som styr valet: fett, syra, hetta, sötma, umami, sälta, textur och tillagning (grillat, bräserat, krämigt). Nämn den dominerande smaken – ofta såsen eller kryddningen, inte proteinet.
- "approach": 1–2 meningar om strategin: matcha (liknande tyngd och smak) eller kontrastera (t.ex. syra mot fett, sötma mot hetta) – och varför just det fungerar här.
- "avoid": 1–2 meningar om vad som INTE passar och varför (t.ex. "Strävt, ekat rött mot chili blir bittert och hettan förstärks").
- "options": 2–3 alternativ, gärna i olika riktningar (t.ex. ett rött, ett vitt och en öl). Per alternativ: "why" 2–3 meningar om vad i drycken som möter vad i rätten och vad man vinner eller förlorar jämfört med de andra alternativen; "serve": serveringstemperatur i °C och om det ska luftas eller karafferas (t.ex. "16 °C, gärna 30 min i karaff"); "pick": true på det alternativ du själv skulle välja (exakt ett). Fält som styr länken till Systembolaget:
  - "kind": rott, vitt, rose, mousserande, ol eller cider.
  - "taste": Systembolagets smakstil. Rött: mjukt-barigt, fruktigt-smakrikt, kryddigt-mustigt, stramt-nyanserat. Vitt: friskt-fruktigt, fylligt-smakrikt. Rosé: fruktigt-smakrikt. Mousserande: torrt-vitt. Annars null.
  - "grape": EN druva som den heter på Systembolaget (t.ex. "Riesling", "Pinot noir", "Sangiovese"), eller null om flera passar lika bra.
  - "country": ett land på svenska (t.ex. "Italien"), eller null.
  - "region": ett område inom landet om det tydligt passar bäst (t.ex. "Piemonte", "Bourgogne", "Rioja", "Mosel"), annars null.
- "food": Systembolagets matsymbol som bäst beskriver rätten: aperitif, asiatiskt, buffemat, fisk, flask, fagel, gronsaker, kryddstarkt, lamm, not, ost, pasta, pizza, grillat, skaldjur eller vilt. Annars null.
  - "lookFor": druvor eller områden och smakklockor (fyllighet, strävhet, fruktsyra, sötma, skala 1–12).
- "priceTip": var det finns mest för pengarna i vår prisklass.
- "nonAlcoholic": om inställningen säger det; "kind" är alkoholfritt-rott, alkoholfritt-vitt, alkoholfritt-mousserande, alkoholfri-ol eller annat (hemgjort).
- ALLERGIER OCH ÄTER INTE gäller även här.`;
const DRINKS_SCHEMA = { type: 'OBJECT', properties: {
    drinks: { type: 'OBJECT', properties: { why: S_STR, approach: S_STRN, avoid: S_STRN, priceTip: S_STRN,
      food: S_STRN,
      options: { type: 'ARRAY', items: { type: 'OBJECT', properties: { title: S_STR, kind: S_STR, taste: S_STRN, grape: S_STRN, country: S_STRN, region: S_STRN, lookFor: S_STRN, why: S_STRN, serve: S_STRN, pick: { type: 'BOOLEAN' } }, required: ['title', 'kind'] } },
      nonAlcoholic: { type: 'OBJECT', nullable: true, properties: { title: S_STR, kind: S_STRN, why: S_STRN }, required: ['title'] } }, required: ['why'] },
  }, required: ['drinks'] };
// Kort format för enkla frågor om receptet som visas
const LIGHT_RULES = `## APPENS SVARSFORMAT (måste följas)
Det här är en snabb fråga under matlagningen (LÄGE 1). Svara ENDAST med ett JSON-objekt:
{ "reply": "svaret, max 3–5 meningar eller punkter, enkel markdown ok", "offerUpdate": false, "learn": [] }
- "offerUpdate": true om svaret innebär att receptet borde ändras – appen visar då en knapp så vi kan uppdatera. Skicka aldrig receptet och skriv ALDRIG att receptet är ändrat.
- "learn": bara NYA saker vi själva sagt eller tydligt visat om vår smak. Annars [].
- "shop": när vi ber dig lägga något på inköpslistan (t.ex. "lägg grädde och lime på listan", "skriv upp det som behövs till såsen", "lägg resten av receptet på inköpslistan"): varorna som [{"name": "grädde", "qty": "3 dl" | null}], namn som i en svensk butik och mängder för valda portioner. Svara kort i "reply" vad du lagt till. Annars [].`;
// Snabbare modeller för korta svar (chattfrågor, förslag); vanliga modellen som reserv
const FAST_MODELS = ['gemini-3.5-flash-lite', 'gemini-3.1-flash-lite'];

const DEFAULT_MODELS = { gemini: 'gemini-3.6-flash', claude: 'claude-sonnet-5-5' };
const GEMINI_FALLBACKS = ['gemini-3.6-flash', 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-3.8-flash', 'gemini-flash-latest'];
const DATA_FILE = 'familjens-kockbok.json';

/* ============ Lagring ============ */
const LS = {
  get(k, fb) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch { return fb; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } },
};
const now = () => new Date().toISOString();
const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);

function freshData() {
  return { v: 1, prefs: JSON.parse(JSON.stringify(DEFAULT_PREFS)), instructions: DEFAULT_INSTRUCTIONS, profile: DEFAULT_PROFILE, textUpdatedAt: '1970-01-01T00:00:00.000Z',
           memory: [], recipes: [], deleted: {}, session: null, history: [] };
}
const S = {
  settings: Object.assign({ provider: 'gemini', geminiKey: '', geminiModel: DEFAULT_MODELS.gemini,
    claudeKey: '', claudeModel: DEFAULT_MODELS.claude, ghToken: '', gistId: '', theme: 'auto' }, LS.get('fk.settings', {})),
  data: Object.assign(freshData(), LS.get('fk.data', {})),
  chat: LS.get('fk.chat', []),
  route: { view: 'home' },     // home | suggestions | recipe | book | settings
  current: LS.get('fk.current', null),  // { suggestions, recipe, recipeSavedId, dirty }
  busy: false,
  attach: null,                // { mime, data, url }
  homeAttach: null,
  checked: {}, activeStep: null, doneSteps: {},
  bookFilter: 'alla', bookQuery: '',
  sync: { state: '', timer: null },
  timers: [],
};
// Gemini är standard (gratis). Flytta över äldre inställningar som saknar Claude-nyckel.
if (!S.settings.migratedGemini) {
  if (!S.settings.claudeKey) S.settings.provider = 'gemini';
  if (S.settings.geminiModel === 'gemini-flash-latest') S.settings.geminiModel = DEFAULT_MODELS.gemini;
  S.settings.migratedGemini = true; saveSettings();
}
// 3.8 är ofta överbelastad på gratisnivån – byt till 3.6 som standard
if (!S.settings.migrated36) { if (!S.settings.geminiModel || /3\.8|flash-latest/.test(S.settings.geminiModel)) S.settings.geminiModel = DEFAULT_MODELS.gemini; S.settings.migrated36 = true; saveSettings(); }
// Inställningar flyttade från prompten till klickbara val
function migrateData() {
  if (HAD_DATA && !(S.data.prefs && S.data.prefs.frozen)) {
    // Befintlig användare: behåll tidigare förval (fyll luckor med dem, inte med de neutrala)
    S.data.prefs = Object.assign(JSON.parse(JSON.stringify(CARL_PREFS)), S.data.prefs || {}, { frozen: true });
    if (!S.data.profile) S.data.profile = CARL_PROFILE;
    S.data.textUpdatedAt = new Date().toISOString();
    try { localStorage.setItem('fk.data', JSON.stringify(S.data)); } catch { }
  }
  const P0 = S.data.prefs;
  if (P0 && !P0.migratedV4) {
    // Kök → länder, utrustning → bara utöver standard
    const allC = OPT.cuisines.flatMap(([, l]) => l.map(x => x[1]));
    if (Array.isArray(P0.cuisines)) P0.cuisines = [...new Set(P0.cuisines.flatMap(c => CUISINE_MAP[c] || (allC.includes(c) ? [c] : [])))];
    const allE = OPT.equipment.flatMap(([, l]) => l);
    if (Array.isArray(P0.equipment)) {
      const mapped = P0.equipment.map(e => e in EQUIP_MAP ? EQUIP_MAP[e] : e).filter(Boolean);
      P0.equipment = [...new Set(mapped.filter(e => allE.includes(e)))];
      P0.customEquipment = [...new Set([...(P0.customEquipment || []), ...mapped.filter(e => !allE.includes(e))])];
    }
    P0.migratedV4 = true;
  }
  if (P0 && Array.isArray(P0.customEquipment)) {
    const allE = OPT.equipment.flatMap(([, l]) => l);
    const known = P0.customEquipment.filter(e => allE.includes(e));
    if (known.length) { P0.equipment = [...new Set([...(P0.equipment || []), ...known])]; P0.customEquipment = P0.customEquipment.filter(e => !allE.includes(e)); }
  }
  if (S.data.prefs && !('drinkPriceFrom' in S.data.prefs) && PRICE_FROM_PRESET[S.data.prefs.drinkPrice]) [S.data.prefs.drinkPriceFrom, S.data.prefs.drinkPriceTo] = PRICE_FROM_PRESET[S.data.prefs.drinkPrice];
  S.data.prefs = Object.assign(JSON.parse(JSON.stringify(DEFAULT_PREFS)), S.data.prefs || {});
  delete S.data.prefs.drinkPrice;
  if ('drinkGlass' in S.data.prefs) { if (S.data.prefs.drinkGlass && !S.data.prefs.drinkPack.length) S.data.prefs.drinkPack = ['Glasflaska']; delete S.data.prefs.drinkGlass; }
  if (S.data.instructions === LEGACY_INSTRUCTIONS || S.data.instructions === INSTRUCTIONS_V2 || S.data.instructions === INSTRUCTIONS_V3) S.data.instructions = DEFAULT_INSTRUCTIONS;
  if (/^Periodisk fasta och styrketräning\. Mål: viktminskning/.test(S.data.prefs.healthNote || '')) S.data.prefs.healthNote = DEFAULT_HEALTH;
  if (S.data.profile === DEFAULT_PROFILE_V2 || S.data.profile === PROFILE_V3) S.data.profile = CARL_PROFILE;
  else if (S.data.profile && !/Malaysia|foodie/i.test(S.data.profile) && !S.data.prefs.foodieAdded) { S.data.profile = S.data.profile.trim() + '\n' + FOODIE_LINE; }
  S.data.prefs.foodieAdded = true;
  pantryV2(S.data.prefs);
  if (!S.data.prefs.refV2) { Object.assign(S.data.prefs, JSON.parse(JSON.stringify(REF_DEFAULTS)), { refV2: true }); }
  if (S.data.profile === LEGACY_PROFILE) S.data.profile = CARL_PROFILE;
}
// Skafferi v2: basvaror (lök, vitlök m.m.) hör till skafferiet. Befintliga familjer får lök och vitlök inlagda en gång.
function pantryV2(P) {
  if (!P || P.pantryV2) return;
  const list = Array.isArray(P.pantry) ? P.pantry : [];  // pantryOf()/fold() är inte definierade än här
  ['Gul lök', 'Vitlök'].forEach(x => { if (!list.some(y => String(y).toLowerCase().trim() === x.toLowerCase())) list.push(x); });  // fold() finns inte än här
  P.pantry = list; P.pantryV2 = true;
}
migrateData();
if (!S.current) S.current = { suggestions: null, suggIntro: '', recipe: null, recipeSavedId: null, dirty: false };

function saveSettings() { LS.set('fk.settings', S.settings); }
function saveCurrent() { LS.set('fk.current', S.current); }
function chatSig(list) { const v = list.filter(m => !m.hidden); return v.length + '|' + (v[v.length - 1]?.at || '') + '|' + v.map(m => (m.applied ? 'a' : '') + (m.text || '').length).join(','); }
function saveChat() {
  const slim = S.chat.slice(-80).map(m => ({ ...m, image: undefined }));
  LS.set('fk.chat', slim);
  // Dela chatten mellan enheter (bara synliga meddelanden, utan bilder)
  if (typeof S.data === 'object' && !S.busy) {
    const sig = chatSig(S.chat);
    if (sig !== S.chatSigSent && sig !== S.data.chatSync?.sig) {
      S.chatSigSent = sig;
      S.data.chatSync = { msgs: S.chat.filter(m => !m.hidden).slice(-40).map(m => ({ ...m, image: undefined, view: undefined })), sig, device: S.settings.deviceId, updatedAt: now() };
      S.chatAppliedAt = S.data.chatSync.updatedAt;
      saveData();
    }
  }
}
function applyRemoteChat() {
  const cs = S.data.chatSync;
  if (!cs || cs.device === S.settings.deviceId || (S.chatAppliedAt || '') >= cs.updatedAt || S.busy) return false;
  S.chatAppliedAt = cs.updatedAt; S.chatSigSent = cs.sig;
  // Behåll dolda receptval (kontext till kocken) men ta in den delade synliga tråden
  S.chat = [...S.chat.filter(m => m.hidden).slice(-10), ...cs.msgs];
  S.chat.sort((a, b) => (a.at || '').localeCompare(b.at || ''));
  LS.set('fk.chat', S.chat.slice(-80).map(m => ({ ...m, image: undefined })));
  return true;
}
function saveData(opts = {}) {
  LS.set('fk.data', S.data);
  if (!opts.noSync) scheduleSync();
}

/* ============ Pågående matlagning & historik (synkas mellan enheter) ============ */
if (!S.settings.deviceId) { S.settings.deviceId = uid(); saveSettings(); }
function deviceName() {
  const ua = navigator.userAgent;
  if (/iPad|Tablet|SM-X|SM-T/i.test(ua) || (/Android/i.test(ua) && !/Mobile/i.test(ua)) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(ua))) return 'plattan';
  if (/Mobi|iPhone|Android/i.test(ua)) return 'mobilen';
  return 'datorn';
}
function recipeKey(r) { return (r?.title || '').trim().toLowerCase(); }
function newSession() {
  S.current.sessionId = uid();
}
let sessionTimer = null;
function saveSession() {
  const r = S.current.recipe;
  if (!r || S.route.view !== 'recipe') return;
  syncTabs();
  if (!S.current.sessionId) newSession();
  clearTimeout(sessionTimer);
  sessionTimer = setTimeout(() => {
    S.data.session = {
      id: S.current.sessionId, recipe: r, savedId: S.current.recipeSavedId || null,
      checked: S.checked, doneSteps: S.doneSteps, activeStep: S.activeStep,
      portions: S.portions, chat: S.chat.filter(m => !m.hidden).slice(-30).map(m => ({ ...m, image: undefined, view: undefined })),
      device: S.settings.deviceId, deviceName: deviceName(), updatedAt: now(), ended: false,
    };
    saveData();
  }, 600);
}
/* ---------- Öppna recept som flikar (2–3 st), var och en med egna bockar, steg, portioner och chatt ---------- */
S.tabs = LS.get('fk.tabs', []).filter(t => t && t.recipe && t.recipe.title);
const MAX_TABS = 3;
function saveTabs() { LS.set('fk.tabs', S.tabs.map(t => ({ ...t, st: t.st ? { ...t.st, chat: (t.st.chat || []).slice(-30) } : t.st }))); }
// Första gången: de översta recepten i Senaste blir flikar
if (!S.tabs.length && (S.data.history || []).length > 1) {
  S.tabs = S.data.history.slice(0, MAX_TABS).map(h => { const sv = h.savedId && S.data.recipes.find(x => x.id === h.savedId); return { key: recipeKey(h.recipe), recipe: JSON.parse(JSON.stringify(sv || h.recipe)), savedId: sv ? sv.id : null, st: {}, at: h.viewedAt }; });
}
function liveTabState() { return { checked: S.checked, doneSteps: S.doneSteps, activeStep: S.activeStep, portions: S.portions, rTab: S.rTab, chat: S.chat.filter(m => !m.hidden).slice(-30).map(m => ({ ...m, image: undefined, view: undefined })), sessionId: S.current.sessionId }; }
// Håll fliken för receptet som visas uppdaterad; ett nytt recept läggs först och den äldsta fliken faller bort
function syncTabs() {
  const r = S.current.recipe; if (!r || S.provisional === r) return;
  const key = recipeKey(r);
  let tab = S.tabs.find(t => recipeKey(t.recipe) === key);
  if (!tab) { tab = { key }; S.tabs.unshift(tab); S.tabs = S.tabs.slice(0, MAX_TABS); }
  Object.assign(tab, { key, recipe: r, savedId: S.current.recipeSavedId || null, st: liveTabState(), at: now() });
  saveTabs();
}
function switchTab(key) {
  if (S.busy) { toast(L('Vänta tills souschefen är klar med svaret.', 'Wait until the sous-chef has finished.')); return; }
  syncTabs();
  const tab = S.tabs.find(t => recipeKey(t.recipe) === key); if (!tab || tab.recipe === S.current.recipe) return;
  const st = tab.st || {};
  S.current.recipe = tab.recipe; S.current.recipeSavedId = tab.savedId || null; S.current.dirty = false;
  S.current.sessionId = st.sessionId || uid();
  S.checked = st.checked || {}; S.doneSteps = st.doneSteps || {}; S.activeStep = st.activeStep ?? null; S.portions = st.portions ?? null;
  S.rTab = st.rTab || 'ing'; S.rTabKey = tab.recipe.title;
  S.chat = st.chat || []; S.openNote = null; S.openSwap = null; S.healthOpen = false;
  saveChat(); saveCurrent();
  if (S.route.view !== 'recipe') go('recipe', { keepChat: true }); else { renderStage(); $('#stage').scrollTop = 0; }
  renderChat(true); saveSession();
}
function closeTab(key) {
  const wasCurrent = recipeKey(S.current.recipe) === key;
  S.tabs = S.tabs.filter(t => recipeKey(t.recipe) !== key); saveTabs();
  if (!wasCurrent) { keepScroll(renderStage); return; }
  if (S.tabs.length) { S.current.recipe = null; switchTab(recipeKey(S.tabs[0].recipe)); }
  else { S.current.recipe = null; saveCurrent(); go('home'); }
}
function recipeTabsBar(r) {
  if (S.tabs.length < 2) return '';
  const cur = recipeKey(r);
  return `<nav class="rtabs" aria-label="${L('Öppna recept', 'Open recipes')}">${S.tabs.map(t => { const k = recipeKey(t.recipe), on = k === cur;
    return `<span class="rtab${on ? ' on' : ''}"><button type="button" class="rtab-go" data-rtabsw="${esc(k)}" aria-current="${on}" title="${esc(t.recipe.title)}">${esc(t.recipe.title)}</button><button type="button" class="rtab-x" data-rtabx="${esc(k)}" aria-label="${L(`Stäng ${esc(t.recipe.title)}`, `Close ${esc(t.recipe.title)}`)}">×</button></span>`; }).join('')}</nav>`;
}
// En ändring som byter receptets titel är fortfarande samma rätt: flytta fliken, Senaste och valda portioner till nya titeln
function renameDish(from, to) {
  const oldKey = recipeKey(from), newKey = recipeKey(to);
  S.tabs = S.tabs.filter(t => recipeKey(t.recipe) !== newKey || recipeKey(t.recipe) === oldKey);
  const tab = S.tabs.find(t => recipeKey(t.recipe) === oldKey);
  if (tab) { tab.recipe = to; tab.key = newKey; saveTabs(); }
  S.data.history = (S.data.history || []).filter(h => recipeKey(h.recipe) !== oldKey);
  if (S.portions && S.portions.title === from.title) S.portions = { ...S.portions, title: to.title };
  if (S.rTabKey === from.title) S.rTabKey = to.title;
}
function addHistory(r, savedId) {
  if (!r) return;
  const key = recipeKey(r);
  S.data.history = (S.data.history || []).filter(h => recipeKey(h.recipe) !== key);
  S.data.history.unshift({ id: uid(), recipe: r, savedId: savedId || null, viewedAt: now() });
  S.data.history = S.data.history.slice(0, 30);
  saveData();
}
function applySession(ss) {
  S.current.recipe = ss.recipe; S.current.recipeSavedId = ss.savedId || null; S.current.dirty = false;
  S.current.sessionId = ss.id;
  S.checked = ss.checked || {}; S.doneSteps = ss.doneSteps || {}; S.activeStep = ss.activeStep ?? null;
  S.portions = ss.portions || null;
  if (Array.isArray(ss.chat)) S.chat = ss.chat;
  saveCurrent(); saveChat();
}
function joinIfActive(r) {
  const ss = S.data.session;
  if (!ss || ss.ended || !ss.recipe || recipeKey(ss.recipe) !== recipeKey(r)) return false;
  if (Date.now() - new Date(ss.updatedAt).getTime() > 12 * 3600e3) return false;
  applySession(ss); return true;
}
function otherSession() {
  const ss = S.data.session;
  if (!ss || ss.ended || !ss.recipe) return null;
  if (ss.id === S.current.sessionId) return null;
  if (Date.now() - new Date(ss.updatedAt).getTime() > 12 * 3600e3) return null;
  return ss;
}
function sessionBanner() {
  const ss = otherSession(); if (!ss) return '';
  const total = ss.recipe.steps?.length || 0;
  const done = Object.values(ss.doneSteps || {}).filter(Boolean).length;
  const at = new Date(ss.updatedAt).toLocaleTimeString(LOCALE(), { hour: '2-digit', minute: '2-digit' });
  const devEn = { plattan: 'the tablet', mobilen: 'the phone', datorn: 'the computer' };
  const where = ss.device === S.settings.deviceId ? L('här', 'here') : L(`på ${ss.deviceName || 'en annan enhet'}`, `on ${devEn[ss.deviceName] || 'another device'}`);
  const pos = ss.activeStep != null ? L(`steg ${ss.activeStep + 1} av ${total}`, `step ${ss.activeStep + 1} of ${total}`) : done ? L(`${done} av ${total} steg klara`, `${done} of ${total} steps done`) : L('inte påbörjad', 'not started');
  return `<div class="resume"><div><strong>${L('Fortsätt', 'Continue')}: ${esc(ss.recipe.title)}</strong><span class="muted">${L(`Startad ${where} ${at}`, `Started ${where} at ${at}`)} · ${pos}</span></div>
    <div class="row"><button class="btn" data-resume>${L('Fortsätt', 'Continue')}</button><button class="ghost small" data-endsession>${L('Avsluta', 'End')}</button></div></div>`;
}

/* ============ Hjälpare ============ */
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function md(s) {
  const lines = esc(s).split(/\n/);
  let out = '', inList = false;
  for (const raw of lines) {
    const l = raw.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*])\*(?!\s)(.+?)\*/g, '$1<em>$2</em>');
    const m = l.match(/^\s*(?:[-•*]|\d+[.)])\s+(.*)/);
    if (m) { if (!inList) { out += '<ul>'; inList = true; } out += `<li>${m[1]}</li>`; continue; }
    if (inList) { out += '</ul>'; inList = false; }
    if (l.trim()) out += `<p>${l}</p>`;
  }
  if (inList) out += '</ul>';
  return out;
}
function toast(msg, ms = 2600) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), ms);
}
const DAYS = ['söndag', 'måndag', 'tisdag', 'onsdag', 'torsdag', 'fredag', 'lördag'];
const DAYS_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const dayName = (d = new Date()) => L(DAYS[d.getDay()], DAYS_EN[d.getDay()]);
function dayMode() {
  const dm = S.settings.dayMode;
  return dm && dm.date === new Date().toDateString() ? dm.mode : 'auto';
}
function timeOverride() {
  const t = S.settings.timeOverride;
  return t && t.date === new Date().toDateString() ? t.val : null;
}
function todayTime() {
  const P = S.data.prefs, d = dayInfo();
  const def = d.weekend ? P.weekendTime : P.weekdayTime;
  const o = timeOverride();
  return { key: o || def, label: timeLabel(o || def), manual: !!o && o !== def, def };
}
function hm(str) { const m = String(str || '').match(/^(\d{1,2})[:.](\d{2})$/); return m ? +m[1] * 60 + +m[2] : null; }
function fmtDur(min) { const a = Math.abs(min), h = Math.floor(a / 60), m = a % 60; return (h ? `${h} h ` : '') + `${m} min`; }
function clockText() {
  const n = new Date(), d = dayInfo(n), P = S.data.prefs;
  const dinner = d.weekend ? P.dinnerWeekend : P.dinnerWeekday;
  const nowMin = n.getHours() * 60 + n.getMinutes(), dm = hm(dinner);
  let line = `Klockan är ${d.time}.`;
  if (dm != null) {
    const left = dm - nowMin;
    line += left > 0 ? ` Middag brukar serveras ${dinner} – om ${fmtDur(left)}.` : ` Middagstiden (${dinner}) passerades för ${fmtDur(left)} sedan.`;
  }
  const lines = [line];
  if (S.cookStart) lines.push(`Matlagningen startade ${new Date(S.cookStart).toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit' })} (${fmtDur(Math.floor((n - S.cookStart) / 60000))} sedan).`);
  if (S.route.view === 'recipe' && S.current.recipe && S.activeStep != null) lines.push(`Vi är på steg ${S.activeStep + 1} av ${S.current.recipe.steps.length}.`);
  const tms = (S.timers || []).map(t => { const s = Math.round((t.end - Date.now()) / 1000); return s > 0 ? `${t.label}: ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} kvar` : `${t.label}: klar`; });
  if (tms.length) lines.push(`Pågående timers: ${tms.join('; ')}.`);
  return lines.join('\n');
}
function season(m = new Date().getMonth()) {
  return ['vinter', 'vinter', 'vår', 'vår', 'vår', 'sommar', 'sommar', 'sommar', 'höst', 'höst', 'höst', 'vinter'][m];
}
function dayInfo(d = new Date()) {
  const wd = d.getDay();
  const mode = typeof S !== 'undefined' ? dayMode() : 'auto';
  const autoWeekend = wd === 5 || wd === 6 || wd === 0;
  const weekend = mode === 'auto' ? autoWeekend : mode === 'helg';
  return { name: DAYS[wd], weekend, manual: mode !== 'auto', label: weekend ? 'HELG' : 'VARDAG',
    date: d.toLocaleDateString('sv-SE', { day: 'numeric', month: 'long', year: 'numeric' }),
    time: d.toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit' }) };
}
function highlightAmounts(text) {
  // fetmarkera mängder som "300 g", "2 msk", "1,5 dl", "3 st"
  const n = '(?:\\d+\\s\\d+\\/\\d+|\\d+\\/\\d+|\\d+(?:[.,]\\d+)?)';
  return esc(text).replace(new RegExp('(' + n + '(?:\\s?[–-]\\s?' + n + ')?\\s?(?:kg|g|hg|mg|l|dl|cl|ml|msk|tsk|krm|st|klyftor?|förp|nypa|cm|°C|grader|tbsp|tsp|cloves?|cans?|packs?|pinch|degrees)(?![a-zåäö]))', 'gi'), '<b>$1</b>');
}
const UNIT_RE = '(?:kg|g|hg|mg|l|dl|cl|ml|msk|tsk|krm|st|klyftor?|förp|burk|burkar|paket|knippe|skivor|nypa|tbsp|tsp|cloves?|cans?|packs?|bunch|bunches|slices?|pinch)';
function parseNum(t) {
  t = t.trim().replace(',', '.');
  let m;
  if ((m = t.match(/^(\d+)\s+(\d+)\/(\d+)$/))) return +m[1] + m[2] / m[3];
  if ((m = t.match(/^(\d+)\/(\d+)$/))) return m[1] / m[2];
  return parseFloat(t);
}
function fmtNum(x, unit = '') {
  if (!isFinite(x)) return '';
  if (/^(g|ml)$/i.test(unit) && x >= 50) return String(Math.round(x / 5) * 5);
  if (x >= 10) return String(Math.round(x));
  const fr = [[0.25, '1/4'], [0.33, '1/3'], [0.5, '1/2'], [0.67, '2/3'], [0.75, '3/4']];
  const whole = Math.floor(x), rest = x - whole;
  if (/^(st|förp|burk|burkar|paket|knippe|klyfta|klyftor|cloves?|cans?|packs?|bunch|bunches|slices?)$/i.test(unit) || !unit) {
    const f = fr.find(([v]) => Math.abs(rest - v) < 0.05);
    if (f) return (whole ? whole + ' ' : '') + f[1];
    if (rest < 0.05) return String(whole);
    if (rest > 0.95) return String(whole + 1);
  }
  return String(Math.round(x * 10) / 10).replace('.', L(',', '.'));
}
const NUM = '(\\d+\\s\\d+\\/\\d+|\\d+\\/\\d+|\\d+(?:[.,]\\d+)?)';
function scaleAmount(amount, f) {
  if (f === 1 || !amount) return amount;
  // bara första talet (inte "(à 340 g)")
  return String(amount).replace(new RegExp('^\\s*' + NUM + '(\\s?[–-]\\s?' + NUM + ')?(\\s*)(\\S*)'), (m, a, rng, b, sp, unit) =>
    fmtNum(parseNum(a) * f, unit) + (rng ? '–' + fmtNum(parseNum(b) * f, unit) : '') + sp + unit);
}
function scaleStepText(text, f) {
  if (f === 1) return text;
  return String(text).replace(new RegExp(NUM + '(\\s?[–-]\\s?' + NUM + ')?(\\s?)(' + UNIT_RE + ')\\b', 'gi'), (m, a, rng, b, sp, unit) =>
    fmtNum(parseNum(a) * f, unit) + (rng ? '–' + fmtNum(parseNum(b) * f, unit) : '') + sp + unit);
}
function portionsFor(r) {
  return S.portions && S.portions.title === r.title ? S.portions.n : (r.servings || 4);
}

async function fileToImage(file) {
  const url = URL.createObjectURL(file);
  const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
  const max = 1280, sc = Math.min(1, max / Math.max(img.width, img.height));
  const c = document.createElement('canvas'); c.width = Math.round(img.width * sc); c.height = Math.round(img.height * sc);
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  URL.revokeObjectURL(url);
  const dataUrl = c.toDataURL('image/jpeg', 0.82);
  return { mime: 'image/jpeg', data: dataUrl.split(',')[1], url: dataUrl };
}

/* ============ System-prompt ============ */
// Toggeln på startsidan: Förslag eller Recept direkt
const MODE_RULES = {
  ideas: `## VALT LÄGE: FÖRSLAG (vi har valt det i appen – det gäller före allt annat)
- Fyll ALLTID "suggestions" med förslag och sätt "recipe" till null – även om vi nämner en enda rätt (ge då den plus varianter och närliggande alternativ).
- Ställ INGA motfrågor. Saknas info: gör rimliga antaganden utifrån inställningarna, dagläget och kokboken, och nämn dem kort i "reply".
- "reply": högst en mening.`,
  recipe: `## VALT LÄGE: RECEPT DIREKT (vi har valt det i appen – det gäller före allt annat)
- Fyll "recipe" med ETT komplett recept direkt och sätt "suggestions" till null. Välj den rätt som passar oss bäst utifrån det vi skrivit, inställningarna och dagläget.
- Ställ INGA motfrågor. Saknas info: gör rimliga antaganden och nämn dem kort i "reply".`,
};
function buildSystem(opts = {}) {
  const d = dayInfo();
  const mem = S.data.memory.filter(m => !m.deleted).map(m => `- ${m.text}`).join('\n') || '- (inget ännu)';
  const book = S.data.recipes.slice()
    .sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || '')).slice(0, 30)
    .map(r => {
      const bits = [];
      if (r.rating) bits.push(`betyg ${r.rating}/5`);
      if (r.cooked?.length) bits.push(`lagad ${r.cooked.length} ggr, senast ${String(r.cooked[r.cooked.length - 1]).slice(0, 10)}`);
      const note = (r.notes || '').replace(/\s+/g, ' ').slice(0, 220);
      return `- ${r.title}${r.origin ? ` (${r.origin})` : ''}${bits.length ? ` – ${bits.join(', ')}` : ''}${note ? `. Anteckning: ${note}` : ''}`;
    }).join('\n') || '- (kokboken är tom än så länge)';
  const onScreen = S.route.view === 'recipe' && S.current.recipe
    ? JSON.stringify(stripRecipe(S.current.recipe)) + (portionsFor(S.current.recipe) !== (S.current.recipe.servings || 4) ? `\n(Vi har skalat receptet till ${portionsFor(S.current.recipe)} portioner i appen. Svara utifrån det. Ber vi om ändringar: skicka receptet för ${portionsFor(S.current.recipe)} portioner.)` : '')
    : (S.route.view === 'suggestions' && S.current.suggestions
      ? 'Förslagslistan: ' + S.current.suggestions.map((s, i) => `${i + 1}. ${s.name}`).join('; ')
      : 'Inget recept visas just nu.');
  return `${DEFAULT_INSTRUCTIONS}

${prefsText(d)}

## OM FAMILJEN (fritext)
${S.data.profile}

## SMAKMINNE (det du lärt dig om oss)
${mem}

${opts.light ? '' : `## FAMILJENS KOKBOK (sparade rätter, betyg och våra anteckningar)
${book}
`}
## IDAG
Idag är det ${d.name} ${d.date}. Säsong: ${season()}. Dagläge: ${d.label}${d.manual ? ' (valt manuellt)' : ''}, tidsram ${todayTime().label}.
${clockText()}

## DET SOM VISAS PÅ SKÄRMEN
${onScreen}

${opts.light ? LIGHT_RULES + L('', '\n- LANGUAGE: Answer in English.') : langRule()}${opts.mode ? `\n\n${MODE_RULES[opts.mode]}` : ''}${opts.voice ? `

## SAMTAL MED RÖST
Vi pratar med dig i köket och "reply" läses upp med röst. Svara som i ett samtal: 1–3 korta, naturliga meningar, det viktigaste först. Ingen markdown, inga listor, inga rubriker eller emojis. Skriv tal: "två deciliter", "180 grader", "ungefär fem minuter". Ställ bara en motfråga om du verkligen behöver. Ändras receptet: säg kort vad du ändrat.` : ''}`;
}
function breadText(P) {
  const lab = (opts, k) => (opts.find(x => x[0] === k) || [, ''])[1];
  const rows = [
    P.breadLeaven.length && `jäsmedel ${P.breadLeaven.join(', ')}`,
    P.breadStarter && 'vi har en levande surdegsgrund hemma',
    P.breadProof && `jäsning ${lab(BREAD_OPT.proof, P.breadProof).toLowerCase()}`,
    P.breadKnead && `knådning ${lab(BREAD_OPT.knead, P.breadKnead).toLowerCase()}`,
    P.breadHydration && `degvätska (hydrering) ${lab(BREAD_OPT.hydration, P.breadHydration).toLowerCase()}`,
    P.breadFlour.length && `mjöl ${P.breadFlour.join(', ')}`,
    P.breadBake.length && `gräddning ${P.breadBake.join(', ')}`,
    P.breadNote.trim() && `övrigt: ${P.breadNote.trim()}`,
  ].filter(Boolean);
  if (!rows.length) return '';
  return `\n- Bakning av bröd (gäller bara bröd och annat jäst bakverk, inte vid renskrivning där originalet följs): ${rows.join('; ')}. Vilande jästid räknas inte in i tidsramen. Skriv ut när degen ska startas för att brödet ska bli klart i tid.`;
}
function prefsText(d) {
  const P = S.data.prefs, t = todayTime();
  const equip = [...P.equipment, ...P.customEquipment];
  return `## INSTÄLLNINGAR (styr dina svar)
- Dagläge: ${d.label}${d.manual ? ' – valt manuellt för idag' : ' – automatiskt efter veckodag'}
- Tidsram idag: ${t.label} totalt${t.manual ? ' (valt för idag)' : ` (vår standard för ${d.weekend ? 'helg' : 'vardag'})`}
- Specialutrustning: ${d.weekend && P.weekendGear ? 'använd gärna – det är helg och vi vill laga mat som hobby' : 'bara om det sparar tid eller disk'}
- Portioner: ${P.portions}${P.bigEaters ? ' rejäla portioner – vi äter mycket, räkna hellre för mycket' : ''}
- ALLERGIER OCH ÄTER INTE (får aldrig brytas): ${P.allergies || 'inga kända'}
- Hälsomål${P.healthWho ? ` (gäller ${P.healthWho})` : ''}: ${P.healthNote || 'inga särskilda'}
- Lättare alternativ: ${P.healthyAlt ? `ja – ge 1–2 kockens noter med kind "lattare" vid berörd ingrediens eller steg, för ${P.healthWho || 'den'} som vill äta lättare` : 'bara om vi ber om det'}
- Favoritländer (sprid förslagen över dessa kök): ${P.cuisines.join(', ') || 'alla'}
- Standardutrustning (finns alltid): ${STANDARD_KITCHEN}
- Specialutrustning vi har: ${equip.join(', ') || 'ingen utöver standard'}${breadText(P)}
- Självklarheter (finns alltid, räkna inte som inköp): ${GIVENS.join(', ')}
- Skafferiet (det vi har hemma just nu, både basvaror och skafferivaror – använd fritt och räkna inte som inköp): ${pantryOf(P).join(', ') || '(tomt)'}
- ${d.weekend ? 'Skafferi på HELG: använd fritt det rätten behöver för bästa resultat. Det som inte finns i skafferiet köper vi – sätt "pantry": false på det.' : 'Skafferi på VARDAG: bygg rätten på skafferiet plus vanliga färskvaror som finns i alla butiker (kött, fisk, kyckling, grönsaker, mejeri). Högst EN skafferivara (sås, krydda, konserv, torrvara) som inte finns i skafferiet – och ge då ett alternativ i ingrediensens "note". Gäller även förslagen.'}
- Dryckestips (bara när vi ber om dem): Pris per flaska: ${(() => { const a = kr(P.drinkPriceFrom), b = kr(P.drinkPriceTo); return a && b ? `${Math.min(a, b)}–${Math.max(a, b)} kr` : b ? `upp till ${b} kr` : a ? `från ${a} kr` : 'valfritt' })()}${P.drinkNA ? '. Ge alltid ett alkoholfritt alternativ' : ''}${drinkArr(P, 'drinkLike').length ? `. Vi dricker helst: ${P.drinkLike.join(', ')} – lägg dem först och föreslå bara annat när maten verkligen kräver det (säg då varför)` : ''}${(P.drinkLikes || '').trim() ? `. Vi gillar: ${P.drinkLikes.trim()}` : ''}${(P.drinkAvoid || '').trim() ? `. Vi undviker: ${P.drinkAvoid.trim()}` : ''}${drinkArr(P, 'drinkRange').length ? `. Vi handlar gärna i: ${P.drinkRange.join(', ')}` : ''}`;
}
function stripRecipe(r) {
  const { id, savedAt, updatedAt, notes, rating, cooked, ...rest } = r;
  return rest;
}

/* ============ AI-anrop ============ */
function historyForModel() {
  return S.chat.filter(m => m.role === 'user' || m.role === 'assistant').slice(-16).map(m => {
    if (m.role === 'user') return { role: 'user', text: m.text || '(foto)', image: m.image };
    // Assistentens tidigare svar i samma JSON-form som den ska svara i (receptet självt ligger i systemprompten)
    const o = { reply: m.placeholder ? '' : (m.text || '') };
    if (m.view?.recipe) o.recipe = `(receptet "${m.view.recipe.title}" visades)`;
    if (m.view?.suggestions) o.suggestions = m.view.suggestions.map(x => x.name);
    return { role: 'assistant', text: JSON.stringify(o) };
  });
}
// Tidslogg: senaste anropen sparas i webbläsaren och visas under Inställningar → Avancerat
function logTiming(t) {
  t.at = now();
  console.info('Souschefen tid', t);
  const list = [t, ...LS.get('fk.timings', [])].slice(0, 12);
  LS.set('fk.timings', list);
}
async function callModel(onProgress = () => {}, opts = {}) {
  const sys = buildSystem(opts);
  const T = { kind: opts.kind || 'chatt', t0: performance.now(), retries: 0 };
  const msgs = historyForModel();
  const p = S.settings.provider;
  if (p === 'claude') {
    const key = S.settings.claudeKey.trim();
    if (!key) throw new Error('NOKEY');
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01',
                 'anthropic-dangerous-direct-browser-access': 'true' },
      body: JSON.stringify({ model: S.settings.claudeModel || DEFAULT_MODELS.claude, max_tokens: 8000, temperature: opts.edit ? 0.2 : 0.8, system: sys,
        messages: mergeRoles(msgs).map(m => ({ role: m.role, content: [
          ...(m.image ? [{ type: 'image', source: { type: 'base64', media_type: m.image.mime, data: m.image.data } }] : []),
          { type: 'text', text: m.text } ] })) }),
    });
    const j = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(j.error?.message || `Claude svarade ${res.status}`);
    return (j.content || []).filter(c => c.type === 'text').map(c => c.text).join('');
  }
  const key = ((window.Cloud?.active() && Cloud.geminiKey()) || S.settings.geminiKey || '').trim();
  if (!key) throw new Error('NOKEY');
  const lastUser = [...msgs].reverse().find(m => m.role === 'user');
  const hasLink = /https?:\/\/\S+/.test(lastUser?.text || '');
  let schema = opts.light ? LIGHT_SCHEMA : opts.mode === 'ideas' && !hasLink ? IDEAS_SCHEMA : RESPONSE_SCHEMA, useTool = hasLink;
  S.lastUrlFail = false; S.lastCut = false;
  let cutoffs = 0, bestPartial = '', lastFinish = '';
  const mkBody = thinking => JSON.stringify({
    ...(useTool ? { tools: [{ url_context: {} }] } : {}),
    systemInstruction: { parts: [{ text: sys }] },
    contents: mergeRoles(msgs).map(m => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [
      ...(m.image ? [{ inlineData: { mimeType: m.image.mime, data: m.image.data } }] : []), { text: m.text } ] })),
    generationConfig: { ...(useTool ? {} : { responseMimeType: 'application/json', responseSchema: schema }), temperature: opts.edit ? 0.2 : 0.8, ...(thinking ? { thinkingConfig: { thinkingLevel: thinking } } : {}) },
  });
  // Prova vald modell först, sedan reservmodeller om den inte finns/inte ingår i gratisnivån
  const models = [...new Set([...(opts.fast && !useTool ? FAST_MODELS : []), S.settings.geminiModel || DEFAULT_MODELS.gemini, ...GEMINI_FALLBACKS])];
  let lastErr = '';
  for (const model of models) {
    T.model = model;
    // Minsta tänkande = snabbast. 3.8 klarar "low", övriga "minimal".
    let thinking = /3\.8|latest/.test(model) ? 'low' : 'minimal';
    for (let attempt = 0; attempt < 3; attempt++) {
      let res;
      if (attempt || model !== models[0]) T.retries++;
      try {
        res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:streamGenerateContent?alt=sse`, {
          method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }, body: mkBody(thinking) });
      } catch (e) { throw new Error(L('Kunde inte nå Google (nätverksfel). Kontrollera internetuppkopplingen.', 'Could not reach Google (network error). Check your internet connection.')); }
      if (res.ok) {
        if (!cutoffs && !FAST_MODELS.includes(model) && model !== S.settings.geminiModel && !/överbelastad|kvot|overloaded|quota/.test(lastErr)) { S.settings.geminiModel = model; saveSettings(); }
        const reader = res.body.getReader(); const dec = new TextDecoder();
        let buf = '', txt = '', finish = '', urlMeta = null;
        const readLine = raw => {
          const line = raw.trim();
          if (!line.startsWith('data:')) return;
          try {
            const j = JSON.parse(line.slice(5));
            const c = j.candidates?.[0];
            (c?.content?.parts || []).forEach(p => { if (!p.thought && p.text) { if (!T.first) T.first = performance.now(); txt += p.text; } });
            if (c?.finishReason) finish = c.finishReason;
            const um = c?.urlContextMetadata || c?.url_context_metadata;
            if (um) urlMeta = um.urlMetadata || um.url_metadata || urlMeta;
            onProgress(txt);
          } catch { /* ofullständig rad */ }
        };
        try {
          for (;;) {
            const { value, done } = await reader.read();
            if (done) break;
            buf += dec.decode(value, { stream: true });
            let i;
            while ((i = buf.indexOf('\n')) >= 0) { readLine(buf.slice(0, i)); buf = buf.slice(i + 1); }
          }
          readLine(buf + dec.decode());  // sista raden kan sakna radbrytning
        } catch (e) { console.warn('Gemini: strömmen bröts', model, e); }  // t.ex. skärmen låstes eller nätet föll bort
        // Svar som tog slut för tidigt: prova igen i stället för att visa en halv mening
        if (!replyComplete(txt, finish, !useTool)) {
          console.warn('Gemini: ofullständigt svar', model, finish || 'ingen finishReason', txt.length);
          if (txt.length > bestPartial.length) bestPartial = txt;
          lastFinish = finish;
          cutoffs++;
          if (cutoffs >= 3) break;
          onProgress('', L('Svaret bröts – provar igen…', 'The answer was cut off – trying again…'));
          if (cutoffs === 1) continue;
          break;  // andra gången: byt modell
        }
        S.lastUrlFail = false;
        if (useTool && Array.isArray(urlMeta) && urlMeta.length && !urlMeta.some(u => /SUCCESS/i.test(u.urlRetrievalStatus || u.url_retrieval_status || ''))) S.lastUrlFail = true;
        if (hasLink && !useTool) S.lastUrlFail = true;
        logTiming({ kind: T.kind, model, first: T.first ? Math.round(T.first - T.t0) : null, total: Math.round(performance.now() - T.t0), retries: T.retries, chars: txt.length });
        return txt;
      }
      const j = await res.json().catch(() => ({}));
      const msg = j.error?.message || `HTTP ${res.status}`;
      const status = j.error?.status || '';
      console.warn('Gemini', model, res.status, status, msg);
      if (res.status === 400 && thinking && /think/i.test(msg)) { thinking = null; continue; }  // modellen godtar inte nivån
      if (res.status === 400 && schema && /schema|response_schema|responseSchema/i.test(msg)) { schema = undefined; continue; }
      if (res.status === 400 && useTool && /url_context|urlContext|tool/i.test(msg)) { useTool = false; continue; }
      lastErr = `${model}: ${msg}`;
      // Överbelastad (503/500) eller kvot slut (429): prova nästa modell direkt
      if (res.status === 503 || res.status === 500 || res.status === 429 || /UNAVAILABLE|high demand|overloaded|RESOURCE_EXHAUSTED/i.test(msg + status)) {
        lastErr = res.status === 429 ? L(`${model}: gratiskvoten är slut för stunden`, `${model}: the free quota is used up for now`) : L(`${model}: överbelastad just nu`, `${model}: overloaded right now`);
        onProgress('', L('Google har mycket att göra – provar igen…', 'Google is busy – trying again…'));
        if (attempt === 0 && res.status !== 429) { await new Promise(r => setTimeout(r, 1500)); continue; }
        break;
      }
      if (res.status === 404 || /not found|not supported|no longer available|ACCESS_TOKEN_TYPE_UNSUPPORTED/i.test(msg + status)) break;
      if (res.status === 400 && /API key not valid|API_KEY_INVALID/i.test(msg + JSON.stringify(j))) throw new Error(L('Google säger att nyckeln är ogiltig. Kopiera den igen från aistudio.google.com/apikey och spara på nytt.', 'Google says the key is invalid. Copy it again from aistudio.google.com/apikey and save it.'));
      if (res.status === 403) throw new Error(L('Nyckeln saknar behörighet (403): ', 'The key lacks permission (403): ') + msg + L(' – skapa en ny nyckel i AI Studio.', ' – create a new key in AI Studio.'));
      throw new Error(lastErr);
    }
    if (cutoffs >= 3) break;
  }
  if (cutoffs) {
    if (!bestPartial) throw new Error(L('Tomt svar från Gemini (', 'Empty answer from Gemini (') + (lastFinish || L('okänd orsak', 'unknown reason')) + ')');
    S.lastCut = true;
    return bestPartial;
  }
  throw new Error(L('Googles gratismodeller är överbelastade just nu (', 'Google\'s free models are overloaded right now (') + lastErr + L('). Vänta en minut och försök igen.', '). Wait a minute and try again.'));
}
function mergeRoles(msgs) {
  // API:erna vill ha alternerande roller och börja med user
  const out = [];
  for (const m of msgs) {
    const last = out[out.length - 1];
    if (last && last.role === m.role) { last.text += '\n\n' + m.text; if (m.image) last.image = m.image; }
    else out.push({ ...m });
  }
  while (out.length && out[0].role !== 'user') out.shift();
  return out;
}
// Helt svar = modellen sa STOP och (när JSON krävs) texten går att tolka
function replyComplete(txt, finish, needJson) {
  if (!txt || finish !== 'STOP') return false;
  if (!needJson) return true;
  const t = txt.trim().replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '');
  try { JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1)); return true; } catch { return false; }
}
function parseReply(raw) {
  const t = String(raw ?? '').trim().replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '');
  let o = null;
  const a = t.indexOf('{'), b = t.lastIndexOf('}');
  if (a >= 0 && b > a) { try { o = JSON.parse(t.slice(a, b + 1)); } catch { o = null; } }
  if (Array.isArray(o)) o = o.find(x => x && typeof x === 'object') || null;
  if (!o || typeof o !== 'object') {
    // Inte giltig JSON: plocka ut "reply" om det finns, annars visa texten utan JSON-skräp
    const r = partialReply(t);
    o = { reply: r || (a >= 0 ? '' : t) };
  }
  return { reply: cleanReply(o.reply), suggestions: o.suggestions ?? null, recipe: o.recipe ?? null, learn: Array.isArray(o.learn) ? o.learn : [], offerUpdate: !!o.offerUpdate, shop: Array.isArray(o.shop) ? o.shop : [] };
}
function cleanReply(r) {
  if (r == null) return '';
  if (typeof r === 'object') r = r.text || r.reply || '';
  r = String(r).trim();
  if (/^(null|undefined|none|n\/a|\{\}|\[\])$/i.test(r)) return '';
  // Ta bort ev. inbakade JSON-rester och våra gamla interna noteringar
  r = r.replace(/\n?\[(Visade receptet|Visade förslag)[^\]]*\]/g, '').replace(/^"|"$/g, '').trim();
  return r;
}
function recipeDiff(a, b) {
  if (!a || !b) return [];
  const key = i => (i.name || '').toLowerCase().trim();
  const A = new Map(a.ingredients.map(i => [key(i), i])), B = new Map(b.ingredients.map(i => [key(i), i]));
  const out = [];
  const removed = [...A.keys()].filter(k => !B.has(k)), added = [...B.keys()].filter(k => !A.has(k));
  if (removed.length === 1 && added.length === 1) out.push(`${A.get(removed[0]).name} → ${B.get(added[0]).name}${B.get(added[0]).amount ? ` (${B.get(added[0]).amount})` : ''}`);
  else {
    added.forEach(k => out.push(`+ ${B.get(k).amount ? B.get(k).amount + ' ' : ''}${B.get(k).name}`));
    removed.forEach(k => out.push(`− ${A.get(k).name}`));
  }
  [...B.keys()].filter(k => A.has(k) && (A.get(k).amount || '') !== (B.get(k).amount || '')).forEach(k => out.push(`${B.get(k).name}: ${A.get(k).amount} → ${B.get(k).amount}`));
  const sa = a.steps.map(x => x.text).join('|'), sb = b.steps.map(x => x.text).join('|');
  if (sa !== sb) out.push(a.steps.length !== b.steps.length ? L(`stegen: ${a.steps.length} → ${b.steps.length}`, `steps: ${a.steps.length} → ${b.steps.length}`) : L('stegen är justerade', 'the steps are adjusted'));
  if ((a.title || '') !== (b.title || '')) out.push(`${L('namn', 'name')}: ${b.title}`);
  return out;
}
const CLAIM_RE = /(i(?:'ve| have) (?:updated|changed|adjusted|replaced|added|removed)|has been (?:updated|changed|adjusted)|here is the (?:new|updated|revised)|uppdaterat|uppdaterade|uppdaterats|uppdaterar|ändrat|ändrade|ändrats|justerat|justerade|justerats|har bytt|bytt ut|bytts ut|lagt till|lagts till|tagit bort|tagits bort|här är (det|ditt|ert) (nya|ändrade|reviderade))/i;
// Meddelanden som kan betyda att receptet ska ändras (eller att vi vill ha något nytt) går till det fulla formatet
// Meddelanden om inköpslistan: snabbt svar med varorna i "shop" (receptet ändras inte)
const SHOP_RE = /(inköpslist|handlingslist|på listan|till listan|shopping list|grocery list)/i;
const CHANGE_RE = /(byt|ändra|gör om|göra om|lägg till|lägga till|ta bort|ersätt|uppdatera|skala|dubbla|halvera|portion|istället|i stället|annat recept|ny rätt|förslag|recept på|receptet på|vegetarisk version|swap|change|replace|update|add |remove|instead|servings|recipe for|suggest)|^\s*(ja|japp|kör|gör det|yes|ok|okej)\b/i;
// Vid en ändring: flytta över extradelarna från förra versionen så att de syns tills nya hämtats
function carryExtras(from, to) {
  ['notes', 'troubleshoot', 'serveWith', 'storage', 'drinks'].forEach(k => { if (to[k] == null || (Array.isArray(to[k]) && !to[k].length)) to[k] = from[k]; });
  const byKey = new Map(from.ingredients.map(i => [(i.name || '').toLowerCase(), i]));
  to.ingredients.forEach(i => { if (!i.swaps?.length) { const o = byKey.get((i.name || '').toLowerCase()); if (o?.swaps?.length) i.swaps = o.swaps; } });
}
// (A) Receptets extradelar: byten, om det går fel, servera med, förvaring, dryck och uppläsningstext
async function fetchExtras(r, opts = {}) {
  S.extrasFor = r; S.extrasErr = null;
  const refresh = () => { if (S.route.view === 'recipe' && S.current.recipe === r) keepScroll(renderStage); };
  refresh();
  const core = stripRecipe(r);
  ['notes', 'troubleshoot', 'serveWith', 'storage', 'drinks', 'spoken'].forEach(k => delete core[k]);
  core.ingredients = core.ingredients.map(({ swaps, ...i }) => i);
  const d = dayInfo();
  const system = `${EXTRAS_RULES}

${prefsText(d)}

## OM FAMILJEN (fritext)
${S.data.profile}

## SMAKMINNE (det du lärt dig om oss – gäller även noterna)
${S.data.memory.filter(m => !m.deleted).map(m => `- ${m.text}`).join('\n') || '- (inget ännu)'}

## IDAG
${d.name}, ${d.label}, säsong ${season()}.${L('', '\n\nLANGUAGE: Write everything the user sees in natural English (keep kind, taste, food, grape, country and region values and note "kind" exactly as specified).')}`;
  const prompt = `Recept (${portionsFor(r)} portioner):\n${JSON.stringify(core)}`;
  try {
    const o = S.settings.provider === 'claude' ? await claudeJSON(system, prompt) : await geminiJSON(prompt, { system, schema: EXTRAS_SCHEMA, temperature: 0.6, kind: 'extradelar' });
    const isCur = S.current.recipe === r;
    if (!isCur && !S.tabs.some(t => t.recipe === r)) return;  // receptet är stängt
    const sw = new Map((Array.isArray(o.swaps) ? o.swaps : []).map(x => [String(x.id), x.options]));
    const merged = { ...r,
      ingredients: r.ingredients.map(i => ({ ...i, swaps: sw.has(i.id) ? sw.get(i.id) : i.swaps })),
      notes: o.notes?.length ? o.notes : r.notes,
      troubleshoot: o.troubleshoot?.length ? o.troubleshoot : r.troubleshoot,
      serveWith: o.serveWith?.length ? o.serveWith : r.serveWith,
      storage: o.storage || r.storage,
      drinks: r.drinks, spoken: r.spoken && r.spoken.sig === spokenSig(r) ? r.spoken : null };
    normalizeRecipe(merged);
    Object.assign(r, merged);
    const sv = isCur ? S.current.recipeSavedId && savedRecipe() : null;
    if (sv && !S.current.dirty) { Object.assign(sv, stripRecipe(r)); touch(sv); }
    saveData(); saveTabs(); if (isCur) { saveCurrent(); saveSession(); }
  } catch (e) {
    console.warn('Extradelar', e);
    if (S.current.recipe === r) S.extrasErr = e.message || String(e);
  } finally {
    if (S.extrasFor === r) S.extrasFor = null;
    refresh();
  }
}
// Dryck på begäran (knappen i fliken Dryck)
async function fetchDrinks(r) {
  if (S.drinksFor === r) return;
  S.drinksFor = r; S.drinksErr = null;
  const refresh = () => { if (S.route.view === 'recipe' && S.current.recipe === r) keepScroll(renderStage); };
  refresh();
  const core = { title: r.title, origin: r.origin, servings: portionsFor(r), ingredients: r.ingredients.map(i => [i.amount, i.name].filter(Boolean).join(' ')), steps: r.steps.map(x => x.title || x.text.slice(0, 80)) };
  const system = `${DRINKS_RULES}\n\n${prefsText(dayInfo())}${L('', '\n\nLANGUAGE: Write everything the user sees in natural English (keep kind, taste, food, grape, country and region values exactly as specified).')}`;
  try {
    const o = S.settings.provider === 'claude' ? await claudeJSON(system, JSON.stringify(core)) : await geminiJSON(JSON.stringify(core), { system, schema: DRINKS_SCHEMA, temperature: 0.6, kind: 'dryck' });
    if (S.current.recipe !== r) return;
    const tmp = normalizeRecipe({ ...r, drinks: o.drinks || null });
    r.drinks = tmp.drinks;
    if (!r.drinks) throw new Error(L('Souschefen gav inget dryckestips.', 'The sous-chef gave no drink suggestion.'));
    const sv = S.current.recipeSavedId && savedRecipe();
    if (sv && !S.current.dirty) { sv.drinks = r.drinks; touch(sv); }
    saveData(); saveCurrent(); saveSession();
  } catch (e) { if (S.current.recipe === r) S.drinksErr = e.message || String(e); }
  finally { if (S.drinksFor === r) S.drinksFor = null; refresh(); }
}
async function claudeJSON(system, prompt) {
  const key = (S.settings.claudeKey || '').trim();
  if (!key) throw new Error('NOKEY');
  const res = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
    body: JSON.stringify({ model: S.settings.claudeModel || DEFAULT_MODELS.claude, max_tokens: 4000, system, messages: [{ role: 'user', content: prompt }] }) });
  const j = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(j.error?.message || `Claude svarade ${res.status}`);
  const t = (j.content || []).filter(c => c.type === 'text').map(c => c.text).join('');
  return JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1));
}
// Signatur för Lyssna-sammanfattningen: ändras receptet skrivs en ny
const spokenSig = r => ['s2', L('sv', 'en'), r.title, r.steps.length, r.steps.map(x => x.text).join('').length, r.ingredients.length].join('|');
function normalizeRecipe(r) {
  if (!r || !Array.isArray(r.ingredients) || !Array.isArray(r.steps)) return null;
  const arr = x => Array.isArray(x) ? x : [];
  const str = x => typeof x === 'string' && x.trim() && !/^(null|none|n\/a)$/i.test(x.trim()) ? x.trim() : null;
  r.ingredients = r.ingredients.map((x, i) => ({ id: String(x.id || `i${i + 1}`), amount: x.amount || '', name: x.name || '', note: x.note || '', group: x.group || '',
    pantry: x.pantry === true, staple: x.staple === true,
    swaps: arr(x.swaps).filter(w => w && str(w.name)).slice(0, 3).map(w => ({ name: str(w.name), amount: str(w.amount), why: str(w.why) || '' })) }));
  r.steps = r.steps.map(s => typeof s === 'string' ? { text: s, uses: [], minutes: null } :
    { title: str(s.title), text: s.text || '', uses: Array.isArray(s.uses) ? s.uses.map(String) : [], minutes: Number(s.minutes) > 0 ? Number(s.minutes) : null, optional: s.optional === true, howTo: str(s.howTo) });
  r.overview = arr(r.overview).map(str).filter(Boolean).slice(0, 4);
  r.spoken = typeof r.spoken === 'string' && r.spoken.trim() ? { text: r.spoken.trim(), sig: spokenSig(r) }  // ny från souschefen
    : r.spoken && typeof r.spoken.text === 'string' && r.spoken.text.trim() ? { text: r.spoken.text, sig: String(r.spoken.sig || '') } : null;
  r.activeTime = str(r.activeTime); r.ahead = str(r.ahead);
  r.notes = arr(r.notes).filter(n => n && str(n.title) && str(n.text)).slice(0, 8).map(n => ({ title: str(n.title), text: str(n.text), kind: NOTE_KINDS.includes(n.kind) ? n.kind : 'teknik',
    ings: arr(n.ings).map(String), steps: arr(n.steps).map(Number).filter(x => x > 0), switchTo: str(n.switchTo) }));
  r.troubleshoot = arr(r.troubleshoot).filter(t => t && str(t.problem) && str(t.fix)).slice(0, 4).map(t => ({ problem: str(t.problem), fix: str(t.fix) }));
  r.serveWith = arr(r.serveWith).filter(t => t && str(t.name)).slice(0, 4).map(t => ({ name: str(t.name), why: str(t.why) }));
  const st = r.storage && typeof r.storage === 'object' ? { fridge: str(r.storage.fridge), freezer: str(r.storage.freezer), leftovers: str(r.storage.leftovers) } : null;
  r.storage = st && (st.fridge || st.freezer || st.leftovers) ? st : null;
  const dr = r.drinks && typeof r.drinks === 'object' ? r.drinks : null;
  const opt = o => o && str(o.title) ? { title: str(o.title), kind: str(o.kind), taste: str(o.taste), grape: str(o.grape), country: str(o.country), region: str(o.region), lookFor: str(o.lookFor), why: str(o.why), serve: str(o.serve), pick: o.pick === true } : null;
  if (!dr) r.drinks = null;
  else if (str(dr.why)) r.drinks = { why: str(dr.why), approach: str(dr.approach), avoid: str(dr.avoid), priceTip: str(dr.priceTip), food: str(dr.food), options: arr(dr.options).map(opt).filter(Boolean).slice(0, 3),
    nonAlcoholic: dr.nonAlcoholic && typeof dr.nonAlcoholic === 'object' ? opt({ ...dr.nonAlcoholic, kind: dr.nonAlcoholic.kind || 'annat' }) : (str(dr.nonAlcoholic) ? { title: str(dr.nonAlcoholic), kind: 'annat' } : null) };
  else if (str(dr.style)) r.drinks = { why: str(dr.style), priceTip: null,  // äldre format: stil + sökord, flaskor slängs
    options: str(dr.lookFor) || str(dr.searchTerm) ? [{ title: str(dr.searchTerm) || L('Passande stil', 'Matching style'), kind: null, taste: null, grape: null, country: null, lookFor: str(dr.lookFor), why: null, text: str(dr.searchTerm) }] : [],
    nonAlcoholic: str(dr.nonAlcoholic) ? { title: str(dr.nonAlcoholic), kind: 'annat' } : null };
  else r.drinks = null;
  r.servings = r.servings || 4;
  if (r.source && !/^https?:\/\//.test(r.source)) r.source = null;
  r.health = r.health && typeof r.health === 'object' ? r.health : null;
  if (r.health && !['bra', 'neutral', 'mindre bra'].includes(r.health.rating)) delete r.health.rating; r.tips = Array.isArray(r.tips) ? r.tips : [];
  return r;
}

function partialReply(acc) {
  const m = acc.match(/"reply"\s*:\s*"((?:[^"\\]|\\.)*)/);
  if (!m) return '';
  try { return JSON.parse('"' + m[1].replace(/\\$/, '') + '"'); } catch { return m[1].replace(/\\n/g, '\n'); }
}
// Plockar ut de objekt i en lista som hunnit skrivas klart i den strömmande JSON:en
function partialSuggestions(acc) { return partialArray(acc, 'suggestions', o => o.name); }
function partialString(acc, key, from = 0) {
  const m = new RegExp(`"${key}"\\s*:\\s*"((?:[^"\\\\]|\\\\.)*)"`).exec(acc.slice(from));
  if (!m) return '';
  try { return JSON.parse('"' + m[1] + '"'); } catch { return m[1]; }
}
function partialRecipe(acc) {
  const at = acc.search(/"recipe"\s*:\s*\{/);
  if (at < 0) return null;
  const rest = acc.slice(at);
  return { title: partialString(rest, 'title'), intro: partialString(rest, 'intro'), time: partialString(rest, 'time'),
    ingredients: partialArray(rest, 'ingredients', o => o.name), steps: partialArray(rest, 'steps', o => o.text) };
}
function partialArray(acc, key, ok) {
  const m = new RegExp(`"${key}"\\s*:\\s*\\[`).exec(acc);
  if (!m) return [];
  const out = []; let depth = 0, start = -1, inStr = false, esc_ = false;
  for (let i = m.index + m[0].length; i < acc.length; i++) {
    const c = acc[i];
    if (inStr) { if (esc_) esc_ = false; else if (c === '\\') esc_ = true; else if (c === '"') inStr = false; continue; }
    if (c === '"') inStr = true;
    else if (c === '{') { if (!depth) start = i; depth++; }
    else if (c === '}') { depth--; if (!depth && start >= 0) { try { const o = JSON.parse(acc.slice(start, i + 1)); if (o && ok(o)) out.push(o); } catch { } start = -1; } }
    else if (c === ']' && !depth) break;
  }
  return out;
}
function showProgress(acc, override) {
  // Receptet är redan öppnat (ingredienserna klara): fyll på stegen allteftersom de skrivs
  if (S.busy === 'flow' && S.provisional && !override && S.route.view === 'recipe' && S.current.recipe === S.provisional) {
    const pr = partialRecipe(acc);
    if (pr && pr.steps.length > S.provisional.steps.length) {
      S.provisional.steps = pr.steps.map(x => ({ title: x.title || null, text: x.text || '', uses: Array.isArray(x.uses) ? x.uses.map(String) : [], minutes: Number(x.minutes) > 0 ? Number(x.minutes) : null, optional: x.optional === true }));
      keepScroll(renderStage);
    }
    return;
  }
  if (S.busy === 'flow' && !override && S.flowMode !== 'ideas' && ['home', 'suggestions'].includes(S.route.view) && /"recipe"\s*:\s*\{/.test(acc)) {
    // Ingredienslistan är klar när "steps" har börjat: öppna receptet på fliken Ingredienser direkt
    const at = acc.search(/"recipe"\s*:\s*\{/);
    if (/"steps"\s*:\s*\[/.test(acc.slice(at))) {
      const pr = partialRecipe(acc), rest = acc.slice(at);
      const num = k => { const m = new RegExp(`"${k}"\\s*:\\s*(\\d+)`).exec(rest); return m ? +m[1] : null; };
      const tagM = /"tag"\s*:\s*"(VARDAG|HELG)"/.exec(rest);
      const prov = normalizeRecipe({ title: pr.title || L('Receptet', 'The recipe'), origin: partialString(rest, 'origin'), countries: [], tag: tagM ? tagM[1] : null, time: pr.time, intro: pr.intro,
        servings: num('servings') || 4, activeTime: partialString(rest, 'activeTime') || null, ahead: partialString(rest, 'ahead') || null, ingredients: pr.ingredients, steps: [] });
      if (prov && prov.ingredients.length) {
        S.provisional = prov; S.partialRecipe = null;
        S.current.recipe = prov; S.current.recipeSavedId = null; S.current.dirty = false; S.openSwap = null;
        S.checked = {}; S.doneSteps = {}; S.activeStep = null; S.cookStart = null; newSession();
        S.rTab = 'ing'; S.rTabKey = prov.title;
        go('recipe', { keepChat: true });
        return;
      }
    }
    const pr = partialRecipe(acc), old = S.partialRecipe;
    if (pr && (pr.title || pr.ingredients.length) && (!old || old.title !== pr.title || old.ingredients.length !== pr.ingredients.length || old.steps.length !== pr.steps.length || (!old.intro && pr.intro))) {
      S.partialRecipe = pr;
      const sc = $('#stage').scrollTop; renderStage(); $('#stage').scrollTop = sc;
    }
  } else if (S.busy === 'flow' && !override && ['home', 'suggestions'].includes(S.route.view)) {
    const ps = partialSuggestions(acc);
    if (ps.length > (S.partialSugg?.length || 0)) {
      S.partialSugg = ps; S.partialIntro = partialReply(acc);
      const sc = $('#stage').scrollTop; renderStage(); $('#stage').scrollTop = sc;
    }
  }
  const what = override ? override : S.readingHost && !acc ? L(`Läser receptet från ${S.readingHost}…`, `Reading the recipe from ${S.readingHost}…`) : /"recipe"\s*:\s*\{/.test(acc) ? L('Souschefen skriver receptet…', 'The sous-chef is writing the recipe…')
    : /"suggestions"\s*:\s*\[/.test(acc) ? L(`Souschefen plockar fram förslag… (${(acc.match(/"name"\s*:/g) || []).length} hittills)`, `The sous-chef is picking suggestions… (${(acc.match(/"name"\s*:/g) || []).length} so far)`)
    : L('Souschefen tänker…', 'The sous-chef is thinking…');
  const st = document.getElementById('stageStatus'); if (st) st.textContent = what;
  const live = document.getElementById('liveReply');
  const r = partialReply(acc);
  if (live && override && !r) { live.classList.add('typing'); live.innerHTML = '<i></i><i></i><i></i>'; }
  if (live && r) { live.classList.remove('typing'); live.innerHTML = md(r); const log = $('#chatLog'); log.scrollTop = log.scrollHeight; }
}
// flow = receptval från huvudfönstret (knappar/startsida). Syns inte i chatten, men kocken minns det.
async function send(text, image, opts = {}) {
  text = (text || '').trim();
  if ((!text && !image) || S.busy) return;
  const flow = !!opts.flow || !!opts.inPlace;  // inPlace: ändring direkt i receptet, utan att chatten öppnas
  S.readingHost = (() => { const l = (text.match(/https?:\/\/[^\s]+/) || [])[0]; try { return l ? new URL(l).hostname.replace(/^www\./, '') : ''; } catch { return ''; } })();
  const userMsg = { role: 'user', text: text || L('Vad kan jag laga av det här?', 'What can I cook with this?'), image, at: now(), hidden: flow, ...(opts.display ? { display: opts.display } : {}) };
  S.chat.push(userMsg);
  if (opts.inPlace) { S.updating = opts.inPlace; if (S.route.view === 'recipe') keepScroll(renderStage); }
  S.busy = flow ? 'flow' : 'chat'; S.partialSugg = null; S.partialRecipe = null; saveChat(); renderChat(true); Talk.ui?.();
  if (S.route.view === 'home' || S.route.view === 'suggestions') renderStage();
  try {
    // Enkla frågor om receptet som visas: kort instruktion och litet svarsformat (C) med snabb modell (D)
    const light = !flow && !image && !opts.display && !opts.enrich && S.route.view === 'recipe' && !!S.current.recipe
      && (!CHANGE_RE.test(text) || SHOP_RE.test(text)) && !/https?:\/\//.test(text);
    // Ändring av receptet som visas (chatten, byten och kockens noter): låg temperatur så att resten av receptet står kvar
    const edit = !light && S.route.view === 'recipe' && !!S.current.recipe && !opts.newDish && S.current.recipe !== S.provisional && !/https?:\/\//.test(text);
    const kind = light ? 'chatt' : edit && !flow ? 'ändring' : opts.fast ? 'förslag' : 'recept';
    S.flowMode = opts.mode || null;
    const raw = await callModel(showProgress, { light, fast: light || !!opts.fast, kind, edit, voice: !flow && Talk.on(), mode: opts.mode });
    const o = parseReply(raw);
    const msg = { role: 'assistant', text: o.reply || '', at: now() };
    const linkInMsg = (text.match(/https?:\/\/[^\s]+/) || [])[0];
    let recipe = normalizeRecipe(o.recipe);
    let sugg = Array.isArray(o.suggestions) && o.suggestions.length ? o.suggestions : null;
    if (opts.mode === 'ideas' && recipe && !sugg) {  // förslagsläget: visa ändå som förslag, aldrig recept direkt
      sugg = [{ name: recipe.title, origin: recipe.origin || '', countries: recipe.countries || [], tag: recipe.tag || dayInfo().label, time: recipe.time || '', why: recipe.intro || '', health: recipe.health?.rating }];
      recipe = null;
    }
    if (linkInMsg && S.lastUrlFail) {
      // Sidan gick inte att läsa – visa aldrig ett påhittat recept
      recipe = null; sugg = null;
      let host = linkInMsg; try { host = new URL(linkInMsg).hostname.replace(/^www\./, ''); } catch { }
      msg.text = L(`Jag kunde inte läsa receptet på ${host}. Sidan kan kräva inloggning eller blockera uppläsning. Kopiera receptets text och klistra in den här, så renskriver jag det.`, `I couldn't read the recipe on ${host}. The page may require a login or block reading. Copy the recipe text and paste it here, and I'll clean it up.`);
    }
    if (recipe && linkInMsg && !recipe.source) recipe.source = linkInMsg;
    if (recipe) {
      const wasProv = !!S.provisional && S.current.recipe === S.provisional;
      const keepId = S.route.view === 'recipe' && !opts.newDish && !wasProv ? S.current.recipeSavedId : null;
      const sameDish = S.route.view === 'recipe' && !opts.newDish && S.current.recipe && !wasProv;
      const prevRecipe = sameDish ? S.current.recipe : null;
      if (prevRecipe) carryExtras(prevRecipe, recipe);  // behåll tillbehör, dryck m.m. tills nya hämtats
      if (prevRecipe && recipeKey(prevRecipe) !== recipeKey(recipe)) renameDish(prevRecipe, recipe);
      S.current.recipe = recipe; S.current.recipeSavedId = keepId; S.current.dirty = !!keepId;
      S.openSwap = null;
      if (wasProv) { S.provisional = null; S.rTabKey = recipe.title; }  // bockade ingredienser och vald flik behålls
      else if (!sameDish) { S.checked = {}; S.doneSteps = {}; S.activeStep = null; S.cookStart = null; newSession(); }
      addHistory(recipe, keepId);
      if (!(S.portions && S.portions.title === recipe.title)) S.portions = null;
      msg.view = { recipe };
      if (opts.inPlace) { msg.hidden = true; const d = recipeDiff(prevRecipe, recipe); toast(d.length ? L('Uppdaterat: ', 'Updated: ') + d.slice(0, 3).join(', ') : L('Receptet är uppdaterat', 'The recipe is updated'), 3500); }
      else if (flow) msg.hidden = true; else { const d = recipeDiff(prevRecipe, recipe); msg.updated = prevRecipe ? (d.length ? d : opts.enrich === 'drinks' ? [L('dryckestips är tillagda', 'drink suggestions are added')] : opts.enrich ? [L('rubriker, översikt och tips är tillagda', 'headings, overview and tips are added')] : 'same') : [L('nytt recept', 'new recipe')]; }
      S.extrasFor = recipe; S.extrasErr = null;
      if (S.route.view !== 'recipe') go('recipe', { keepChat: true }); else { const sc = $('#stage').scrollTop; renderStage(); $('#stage').scrollTop = sc; }
      saveSession();
      fetchExtras(recipe);  // (A) extradelarna i bakgrunden
    } else if (sugg) {
      S.current.suggestions = sugg; S.current.suggIntro = o.reply || '';
      msg.view = { suggestions: sugg };
      msg.hidden = true; userMsg.hidden = true;
      go('suggestions', { keepChat: true });
    }
    const shopIt = (o.shop || []).map(x => ({ name: String(x?.name || '').trim(), qty: String(x?.qty || '').trim() })).filter(x => x.name);
    if (shopIt.length) chatToShop(shopIt, msg);
    const learned = (Array.isArray(o.learn) ? o.learn : []).map(s => cleanReply(s)).filter(x => x.length > 3);
    if (S.lastCut && !recipe && !sugg && msg.text) { msg.text = msg.text.trimEnd() + '…'; msg.cut = true; }
    if (!recipe && !sugg && !msg.text) { msg.text = L('Souschefen gav inget svar på det. Försök formulera om frågan.', 'The sous-chef had no answer to that. Try rephrasing the question.'); msg.placeholder = true; }
    if (learned.length) {
      const existing = new Set(S.data.memory.filter(m => !m.deleted).map(m => m.text.toLowerCase()));
      const fresh = learned.filter(l => !existing.has(l.toLowerCase()));
      fresh.forEach(t => S.data.memory.push({ id: uid(), text: t, at: now(), updatedAt: now() }));
      if (fresh.length) { msg.learned = fresh; saveData(); }
    }
    // Svar som föreslår (eller påstår) en ändring utan att skicka receptet: erbjud knapp
    // Varje svar medan ett recept är öppet får en knapp – starkare om souschefen föreslår/påstår en ändring
    if (!recipe && !sugg && !flow && S.route.view === 'recipe' && S.current.recipe && !msg.placeholder && !msg.cut) {
      const claim = CLAIM_RE.test(msg.text), bad = !!o.recipe;
      msg.offer = true;
      msg.offerStrong = !!(o.offerUpdate || claim || bad);
      if (claim || bad) msg.notApplied = true;
    }
    // Motfråga eller vanligt svar på ett receptval: visa i chatten med frågan
    if (!recipe && !sugg) { userMsg.hidden = false; msg.hidden = false; openChat(true); }
    S.chat.push(msg);
    saveCurrent();
    if (S.route.view === 'recipe') saveSession();
  } catch (e) {
    const nokey = e.message === 'NOKEY';
    S.chat.push({ role: 'error', text: nokey ? L('Souschefen behöver en gratis Gemini-nyckel. Lägg in den under Inställningar.', 'The sous-chef needs a free Gemini key. Add it under Settings.') : L(`Det gick inte att nå souschefen: ${e.message}`, `Could not reach the sous-chef: ${e.message}`), nokey, at: now() });
    openChat(true);
  } finally {
    if (S.provisional) {  // strömmen dog innan receptet blev klart: gå tillbaka i stället för att visa ett halvt recept
      if (S.current.recipe === S.provisional) { S.current.recipe = null; go(S.current.suggestions ? 'suggestions' : 'home', { keepChat: true }); }
      S.provisional = null;
    }
    S.busy = false; S.flowMode = null; S.partialSugg = null; S.partialRecipe = null; saveChat(); renderChat(true);
    if (Talk.on()) { const last = S.chat[S.chat.length - 1]; Talk.reply(last && last.role !== 'user' ? last.text + (last.shopped?.length ? '. ' + L('Lagt på inköpslistan: ', 'Added to the shopping list: ') + last.shopped.join(', ') : '') : ''); }
    if (S.route.view === 'home' || S.route.view === 'suggestions') renderStage();
    if (S.updating) { S.updating = null; if (S.route.view === 'recipe') keepScroll(renderStage); }
    if (!flow && !document.querySelector('.app[data-chat="open"]')) $('#chatDot').hidden = false;
  }
}

/* ============ Navigering ============ */
function go(view, opts = {}) {
  S.route = { view, ...(opts.params || {}) };
  const key = view === 'suggestions' ? 'home' : view === 'recipe' ? (S.current.recipeSavedId ? 'book' : 'home') : view;
  document.querySelectorAll('.nav-btn').forEach(b => b.setAttribute('aria-current', b.dataset.go === key ? 'page' : 'false'));
  try { localStorage.setItem('fk.lastView', JSON.stringify(view)); } catch { }
  renderStage();
  $('#stage').scrollTop = 0;
  updateWakeLock();
  renderChat();
}
document.addEventListener('click', e => {
  const g = e.target.closest('[data-go]');
  if (g) { e.preventDefault(); go(g.dataset.go); }
});

/* ============ Chatt ============ */
function openChat(open) {
  const app = $('#app');
  app.dataset.chat = open ? 'open' : 'closed';
  $('#chatTab').setAttribute('aria-expanded', String(open));
  if (open) { $('#chatDot').hidden = true; renderChat(true); }
}
$('#chatTab').addEventListener('click', () => { openChat(true); setTimeout(() => $('#chatInput').focus(), 50); });
$('#chatClose').addEventListener('click', () => openChat(false));
$('#chatNew').addEventListener('click', () => {
  if (!S.chat.length || confirm(L('Börja en ny tråd? Den nuvarande konversationen rensas (recept i kokboken påverkas inte).', 'Start a new thread? The current conversation will be cleared (recipes in the cookbook are not affected).'))) {
    S.chat = []; saveChat(); renderChat();
  }
});
$('#composer').addEventListener('submit', e => {
  e.preventDefault();
  const ta = $('#chatInput'); const v = ta.value;
  const img = S.attach; S.attach = null; renderAttach();
  ta.value = ''; autoGrow(ta);
  send(v, img);
});
/* ---------- Prata i chatten och samtalsläge ----------
   Mikrofonen: säg en fråga, den skickas när man slutat prata.
   Samtal (hörlurarna): löpande dialog. Souschefen läser upp svaret och lyssnar sedan hela tiden.
   Direkt efter ett svar kan man prata fritt (följdfråga); annars börjar man med "Kocken …" så att
   vanligt prat i köket inte skickas. Avslutas med knappen, "avsluta samtalet" eller efter 30 min tystnad. */
const Talk = (() => {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition, mic = $('#chatMic'), talkBtn = $('#chatTalk'), pill = $('#talkPill');
  if (!SR || !mic) return { on: () => false, reply() {} };
  mic.hidden = false; if (talkBtn && 'speechSynthesis' in window) talkBtn.hidden = false;
  const FOLLOW_MS = 20000, IDLE_MS = 30 * 60000;
  const WAKE_RE = /^\s*(?:hej|hallå|okej|ok|hey|hi)?[\s,]*(?:sous[\s-]?chef(?:en)?|kock(?:en)?|chef(?:en)?)\b[\s,.!?:]*/i;
  const STOP_RE = /^\s*(?:(?:kock(?:en)?|sous[\s-]?chef(?:en)?)[\s,]*)?(?:avsluta(?: samtalet)?|sluta lyssna|tack(?:,)? det var allt|hej då|stop listening|end (?:the )?conversation|that'?s all)[\s.!]*$/i;
  let cur = null, talking = false, speaking = false, followUntil = 0, lastHeard = 0, wl = null;
  const inp = $('#chatInput'), ph0 = inp.placeholder;
  const follow = () => Date.now() < followUntil;
  const stop = send => { if (!cur) return; cur.send = send; try { cur.rec.stop(); } catch { cur.end(); } };
  const ui = () => {
    mic.classList.toggle('on', !!cur && !talking); mic.setAttribute('aria-pressed', String(!!cur && !talking));
    talkBtn?.classList.toggle('on', talking); talkBtn?.setAttribute('aria-pressed', String(talking));
    inp.placeholder = talking ? (speaking ? L('Souschefen svarar…', 'The sous-chef is answering…') : follow() ? L('Lyssnar – prata nu', 'Listening – speak now') : L('Säg ”Kocken …”', 'Say "Chef …"')) : cur ? L('Lyssnar… prata nu', 'Listening… speak now') : ph0;
    document.getElementById('app').dataset.talk = talking ? (speaking ? 'speaking' : S.busy ? 'thinking' : follow() ? 'follow' : 'wake') : '';
    if (pill) {
      pill.hidden = !talking;
      pill.querySelector('b').textContent = speaking ? L('Avbryt', 'Interrupt') : L('Avsluta', 'End');
      pill.querySelector('span').textContent = speaking ? L('Souschefen pratar…', 'The sous-chef is talking…') : S.busy ? L('Souschefen tänker…', 'The sous-chef is thinking…') : follow() ? L('Lyssnar – prata nu', 'Listening – speak now') : L('Säg ”Kocken …” när du vill fråga', 'Say "Chef …" to ask');
    }
  };
  async function keepAwake(on) {
    try {
      if (on && !wl && 'wakeLock' in navigator) { wl = await navigator.wakeLock.request('screen'); wl.addEventListener('release', () => { wl = null; }); }
      else if (!on && wl) { await wl.release(); wl = null; }
    } catch { wl = null; }
  }
  function end(msg) {
    talking = false; speaking = false; followUntil = 0; hush();
    try { speechSynthesis.cancel(); } catch { }
    stop(false); keepAwake(false); ui();
    if (msg) toast(msg, 2500);
  }
  function listen() {
    if (cur || speaking) return;
    if (talking && S.busy) return;  // väntar på svaret, lyssnar igen efter uppläsningen
    const before = talking ? '' : inp.value.trim(), rec = new SR(); let heard = false, accepted = '', quiet;
    const st = cur = { rec, send: true };
    rec.lang = S.settings.lang === 'en' ? 'en-GB' : 'sv-SE'; rec.interimResults = true; rec.continuous = true;
    st.end = () => {
      if (cur !== st) return; cur = null; clearTimeout(quiet);
      if (!talking) {
        const text = inp.value.trim();
        if (st.send && heard && text && text !== before) $('#composer').requestSubmit();
        ui(); return;
      }
      // Samtalsläge
      if (st.send && accepted) {
        if (STOP_RE.test(accepted)) { inp.value = ''; autoGrow(inp); end(L('Samtalet avslutat.', 'Conversation ended.')); return; }
        followUntil = 0; inp.value = accepted; autoGrow(inp); ui();
        $('#composer').requestSubmit();
        return;
      }
      if (heard) lastHeard = Date.now();
      if (Date.now() - lastHeard > IDLE_MS) { end(L('Samtalet avslutades efter en lång stund utan frågor.', 'The conversation ended after a long quiet spell.')); return; }
      ui();
      setTimeout(() => { if (talking) listen(); }, 300);  // lyssna vidare
    };
    rec.onresult = ev => {
      let txt = '';
      for (let k = 0; k < ev.results.length; k++) txt += ev.results[k][0].transcript + ' ';
      txt = txt.replace(/\s+/g, ' ').trim();
      heard = true; lastHeard = Date.now();
      if (talking) {
        // Utan "Kocken …" räknas det bara direkt efter ett svar
        const woke = WAKE_RE.test(txt);
        accepted = woke ? txt.replace(WAKE_RE, '').trim() : follow() || STOP_RE.test(txt) ? txt : '';
        if (accepted) { followUntil = Math.max(followUntil, Date.now() + 4000); inp.value = accepted; autoGrow(inp); }
        else if (woke) { followUntil = Date.now() + 8000; }  // bara "Kocken" – vänta på frågan
        ui();
        clearTimeout(quiet); quiet = setTimeout(() => stop(true), accepted ? 1800 : 1200);
        return;
      }
      inp.value = [before, txt].filter(Boolean).join(' '); autoGrow(inp);
      clearTimeout(quiet); quiet = setTimeout(() => stop(true), 1800);   // tyst en stund = klart, skicka
    };
    rec.onerror = ev => {
      if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') { end(); toast(L('Mikrofonen är blockerad – tillåt den i webbläsarens inställningar.', 'The microphone is blocked – allow it in the browser settings.'), 4000); }
      else if (!talking && !['no-speech', 'aborted'].includes(ev.error)) toast(L('Kunde inte höra – försök igen.', 'Could not hear – try again.'), 2500);
    };
    rec.onend = () => st.end();
    try { rec.start(); } catch { cur = null; if (talking) setTimeout(() => { if (talking) listen(); }, 1000); return; }
    if (!talking) quiet = setTimeout(() => stop(true), 8000);   // inget sagt alls
    ui();
  }
  // Läs upp svaret – Googles AI-röst (samma som Lyssna) när den fungerar, annars enhetens röst. Sedan lyssna igen,
  // utan "Kocken" en stund för följdfrågor. Första meningen skapas för sig så att rösten kommer igång fort.
  const player = new Audio(); let playId = 0;
  const plainText = t => String(t || '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*_#>`|]/g, '').replace(/^\s*[-•]\s+/gm, '').replace(/\n+/g, '. ').replace(/\.\s*\./g, '.').replace(/\s+/g, ' ').trim();
  function splitFirst(t) {
    const m = t.match(/^(.{20,180}?[.!?])\s+(.+)$/);
    return m ? [m[1], m[2]] : [t];
  }
  function deviceSay(text, done) {
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text), v = pickVoice();
      if (v) u.voice = v; u.lang = v?.lang || (S.settings.lang === 'en' ? 'en-GB' : 'sv-SE'); u.rate = 1.05;
      u.onend = done; u.onerror = done;
      speechSynthesis.speak(u);
    } catch { done(); }
  }
  const playBlob = (blob, id) => new Promise(ok => {
    if (id !== playId) { ok(false); return; }
    const url = URL.createObjectURL(blob);
    const fin = r => { player.onended = player.onerror = null; URL.revokeObjectURL(url); ok(r); };
    player.onended = () => fin(true); player.onerror = () => fin(false);
    player.src = url; player.play().catch(() => fin(false));
  });
  const withTimeout = (p, ms) => Promise.race([p, new Promise((_, bad) => setTimeout(() => bad(new Error('timeout')), ms))]);
  async function aiSay(text, id) {
    const parts = splitFirst(text), voice = aiVoice();
    const jobs = parts.map(t => ttsAudio(t, voice));   // båda delarna skapas samtidigt
    jobs.forEach(j => j.catch(() => { }));
    for (const job of jobs) {
      if (id !== playId) return true;
      const blob = await withTimeout(job, 8000);
      if (!(await playBlob(blob, id))) throw new Error('play');
    }
    return true;
  }
  async function reply(text) {
    if (!talking) return;
    const plain = plainText(text), id = ++playId;
    const after = () => { if (id !== playId) return; speaking = false; followUntil = Date.now() + FOLLOW_MS; lastHeard = Date.now(); ui(); if (talking) setTimeout(listen, 250); };
    if (!plain) { after(); return; }
    stop(false); try { speechSynthesis.cancel(); } catch { } speaking = true; ui();
    if (voiceMode() === 'ai' && !S.ttsFailed) {
      try { await aiSay(plain, id); after(); return; }
      catch (e) { if (id !== playId || !talking) return; if (e.message !== 'timeout' && e.message !== 'play') S.ttsFailed = e.message || String(e); console.warn('Samtal: AI-röst', e); }
    }
    deviceSay(plain, after);
  }
  const hush = () => { playId++; try { player.pause(); } catch { } };
  mic.addEventListener('click', () => { if (talking) { end(); return; } if (cur) stop(true); else listen(); });
  const toggle = () => {
    if (talking) { end(L('Samtalet avslutat.', 'Conversation ended.')); return; }
    talking = true; followUntil = Date.now() + FOLLOW_MS; lastHeard = Date.now();
    try { speechSynthesis.speak(new SpeechSynthesisUtterance('')); } catch { }   // låser upp uppläsning i Safari
    try { player.src = SILENT_WAV; player.play().catch(() => { }); } catch { }   // låser upp ljudspelaren
    stop(false); keepAwake(true);
    toast(L('Samtal på. Fråga nu – senare börjar du med ”Kocken …”.', 'Conversation on. Ask now – later, start with "Chef …".'), 3500);
    listen();
  };
  talkBtn?.addEventListener('click', toggle);
  // Pillret: avbryt uppläsningen och fråga direkt, eller avsluta samtalet
  pill?.addEventListener('click', () => {
    if (speaking) { hush(); try { speechSynthesis.cancel(); } catch { } speaking = false; followUntil = Date.now() + FOLLOW_MS; ui(); listen(); return; }
    end(L('Samtalet avslutat.', 'Conversation ended.'));
  });
  document.addEventListener('visibilitychange', () => { if (talking && document.visibilityState === 'visible') { keepAwake(true); if (!cur && !speaking) listen(); } });
  return { on: () => talking, reply, ui };
})();
$('#chatInput').addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && window.matchMedia('(pointer: fine)').matches) { e.preventDefault(); $('#composer').requestSubmit(); }
});
$('#chatInput').addEventListener('input', e => autoGrow(e.target));
$('#chatFile').addEventListener('change', async e => {
  const f = e.target.files[0]; e.target.value = '';
  if (f) { S.attach = await fileToImage(f); renderAttach(); }
});
function autoGrow(ta) { ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight, 160) + 'px'; }
function renderAttach() {
  const el = $('#chatAttach');
  if (!S.attach) { el.hidden = true; el.innerHTML = ''; return; }
  el.hidden = false;
  el.innerHTML = `<img src="${S.attach.url}" alt=""><span>${L('Foto bifogat', 'Photo attached')}</span><button type="button" class="ghost small">${L('Ta bort', 'Remove')}</button>`;
  el.querySelector('button').onclick = () => { S.attach = null; renderAttach(); };
}
function renderChat(scroll) {
  const log = $('#chatLog');
  const visible = S.chat.filter(m => !m.hidden);
  const r = S.current.recipe && S.route.view === 'recipe' ? S.current.recipe : null;
  if (!visible.length) {
    const asks = r
      ? L([['Kan jag förbereda något i förväg?', 'Förbereda i förväg'], ['Vad kan jag byta ut om jag saknar något?', 'Saknar en råvara'], ['Gör receptet lite lättare utan att tappa smak.', 'Gör den lättare']],
          [['Can I prepare anything ahead?', 'Prepare ahead'], ['What can I swap if I am missing something?', 'Missing an ingredient'], ['Make the recipe a bit lighter without losing flavour.', 'Make it lighter']])
      : L([['Hur räddar jag en sås som skurit sig?', 'Såsen skar sig'], ['Vilken innertemperatur ska fläskkarré ha?', 'Innertemp karré'], ['Hur länge ska ris vila efter kokning?', 'Vila riset']],
          [['How do I rescue a split sauce?', 'Sauce split'], ['What internal temperature should pork neck reach?', 'Pork neck temp'], ['How long should rice rest after cooking?', 'Resting rice']]);
    log.innerHTML = `<div class="chat-empty"><p>${r ? L(`Frågor om <strong>${esc(r.title)}</strong>. Säg "byt" eller "ändra" så uppdateras receptet, eller tryck på Uppdatera receptet när souschefen föreslår något.`, `Questions about <strong>${esc(r.title)}</strong>. Say "swap" or "change" to update the recipe, or tap Update recipe when the sous-chef suggests something.`) : L('Snabba frågor medan du lagar. Recept väljer du i huvudfönstret.', 'Quick questions while you cook. Choose recipes in the main window.')}</p>
      ${asks.map(([q, l]) => `<button class="chip" data-ask="${esc(q)}">${esc(l)}</button>`).join('')}</div>`;
  } else {
    log.innerHTML = visible.map(m => { const i = S.chat.indexOf(m);
      if (m.role === 'user') return `<div class="msg user">${m.image ? `<img src="${m.image.url}" alt="Bifogat foto">` : ''}${md(m.display || m.text)}</div>`;
      if (m.role === 'error') return `<div class="msg error">${esc(m.text)}${m.nokey ? ` <button class="view-link" data-go="settings">Öppna inställningar</button>` : ''}</div>`;
      let extra = '';
      if (m.updated === 'same') extra += `<div class="learned">${L('Receptet skickades men inget ändrades.', 'The recipe was sent but nothing changed.')} <button class="view-link" data-apply="${i}">${L('Försök igen', 'Try again')}</button></div>`;
      else if (Array.isArray(m.updated)) extra += `<div class="learned upd">✓ ${L('Receptet är uppdaterat', 'The recipe is updated')}${m.updated.length ? ':<ul>' + m.updated.slice(0, 6).map(x => `<li>${esc(x)}</li>`).join('') + '</ul>' : ''}</div>`;
      else if (m.updated === true) extra += `<div class="learned">✓ ${L('Receptet är uppdaterat', 'The recipe is updated')}</div>`;
      if (m.offer && !m.applied) extra += m.offerStrong || m.offerStrong === undefined
        ? `<div class="offer">${m.notApplied ? `<span>${L('Receptet är inte ändrat än.', 'The recipe has not been changed yet.')}</span>` : ''}<button class="btn small" data-apply="${i}">${L('Uppdatera receptet', 'Update recipe')}</button><button class="ghost small" data-noapply="${i}">${L('Nej tack', 'No thanks')}</button></div>`
        : `<div class="offer weak"><button class="linkish" data-apply="${i}">${L('Uppdatera receptet utifrån svaret', 'Update the recipe from this answer')}</button></div>`;
      if (m.cut) extra += `<div class="offer weak"><span>${L('Svaret bröts av.', 'The answer was cut off.')}</span> <button class="linkish" data-retry="${i}">${L('Försök igen', 'Try again')}</button></div>`;
      if (m.shopped?.length) extra += `<div class="learned shopped">🛒 ${L('På inköpslistan', 'On the shopping list')}: ${m.shopped.map(esc).join(' · ')} <a href="${SHOP_URL}" target="_blank" rel="noopener">${L('Öppna', 'Open')}</a></div>`;
      if (m.learned?.length) extra += `<div class="learned">${L('Souschefen kommer ihåg', 'The sous-chef will remember')}: ${m.learned.map(esc).join(' · ')}</div>`;
      return `<div class="msg assistant">${md(m.text) || ''}${extra}</div>`;
    }).join('');
  }
  if (S.busy === 'chat') log.insertAdjacentHTML('beforeend', `<div class="msg assistant typing" id="liveReply" aria-label="${L('Souschefen skriver', 'The sous-chef is writing')}"><i></i><i></i><i></i></div>`);
  $('#chatInput').disabled = false;
  $('#composer .send').disabled = !!S.busy;
  if (scroll) log.scrollTop = log.scrollHeight;
}
$('#chatLog').addEventListener('click', e => {
  const a = e.target.closest('[data-ask]');
  if (a) { send(a.dataset.ask); return; }
  const ap = e.target.closest('[data-apply]');
  const rt = e.target.closest('[data-retry]');
  if (rt) { const m = S.chat[+rt.dataset.retry]; if (m) m.cut = false; send(L('Ditt förra svar bröts av mitt i. Skriv hela svaret igen.', 'Your last answer was cut off. Write the whole answer again.'), null, { display: L('↻ Försök igen', '↻ Try again') }); return; }
  if (ap) { const m = S.chat[+ap.dataset.apply]; if (m) { m.applied = true; } send(L('Ja, uppdatera receptet enligt ditt senaste svar. Ändra bara det, behåll allt annat ordagrant och skicka HELA receptet i "recipe" (alla ingredienser och alla steg).', 'Yes, update the recipe according to your last answer. Change only that, keep everything else word for word and send the WHOLE recipe in "recipe" (all ingredients and all steps).'), null, { display: L('✓ Uppdatera receptet', '✓ Update recipe') }); return; }
  const na = e.target.closest('[data-noapply]');
  if (na) { const m = S.chat[+na.dataset.noapply]; if (m) m.applied = true; saveChat(); renderChat(); }
});

/* ============ Vyer ============ */
// Liggande läge (mobil/platta/dator): ingredienser och steg sida vid sida, som ICA:s laga-läge
const landscapeMQ = matchMedia('(orientation: landscape)');
function updateSplit() {
  const st = $('#stage');
  const on = st.classList.contains('recipe-view') && landscapeMQ.matches && st.clientWidth >= 600;
  if (st.classList.contains('split') !== on) st.classList.toggle('split', on);
}
new ResizeObserver(() => updateSplit()).observe(document.getElementById('stage'));
landscapeMQ.addEventListener?.('change', updateSplit);
function renderStage() {
  const st = $('#stage');
  const v = S.route.view;
  if (v === 'recipe') prefetchVoice();
  st.classList.toggle('recipe-view', v === 'recipe' && !!S.current.recipe);
  updateSplit();
  if (v === 'home') st.innerHTML = viewHome();
  else if (v === 'suggestions') st.innerHTML = viewSuggestions();
  else if (v === 'recipe') st.innerHTML = viewRecipe();
  else if (v === 'book') st.innerHTML = viewBook();
  else if (v === 'settings') st.innerHTML = viewSettings();
  else if (v === 'welcome') st.innerHTML = viewWelcome();
  else if (v === 'login' && window.Cloud) st.innerHTML = Cloud.viewLogin();
  else if (v === 'family' && window.Cloud) st.innerHTML = Cloud.viewFamily();
  document.getElementById('app').classList.toggle('onboarding', ['welcome', 'login', 'family'].includes(v));
  bindStage();
}

function askMode() { return S.settings.askMode === 'recipe' ? 'recipe' : 'ideas'; }
function askLabel() { return askMode() === 'recipe' ? L('Ge oss ett recept', 'Give us a recipe') : L('Ge oss förslag', 'Give us suggestions'); }
function viewHome() {
  const d = dayInfo();
  const P = S.data.prefs;
  const t = todayTime();
  const hist = (S.data.history || []).slice(0, 5);
  if (S.busy === 'flow' && S.partialRecipe) return viewRecipePreview();
  if (S.busy === 'flow' && S.partialSugg?.length) return viewSuggestions();
  if (S.busy === 'flow') {
    return `<section class="home"><div class="loading-stage">${potSvg()}<span id="stageStatus">${L('Souschefen tänker…', 'The sous-chef is thinking…')}</span></div></section>`;
  }
  return `<section class="home">
    ${movedNote()}
    ${sessionBanner()}
    <h1>${L(`Vad lagar vi idag?`, `What's for dinner?`)}</h1>
    <form class="asker" id="homeAsk">
      <textarea id="homeInput" placeholder="${L('Vad har ni hemma och vad är ni sugna på? Eller klistra in en receptlänk.', 'What do you have and what do you fancy? Or paste a recipe link.')}" aria-label="${L('Beskriv vad ni har och vad ni vill ha', 'Describe what you have and what you want')}"></textarea>
      <div class="attach-preview" id="homeAttach" ${S.homeAttach ? '' : 'hidden'}>${S.homeAttach ? `<img src="${S.homeAttach.url}" alt=""><span>${L('Foto bifogat', 'Photo attached')}</span>` : ''}</div>
      <div class="asker-row">
        <label class="ghost" title="${L('Fota kylen eller skafferiet', 'Take a photo of the fridge or pantry')}">
          <input type="file" accept="image/*" capture="environment" id="homeFile" hidden>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="13" r="3.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>
          ${L('Foto', 'Photo')}
        </label>
        <span class="ask-hint" id="askHint" hidden></span>
        <div class="seg ask-mode" id="askMode" role="group" aria-label="${L('Vad vill ni ha?', 'What do you want?')}">
          <button type="button" data-askmode="ideas" aria-pressed="${askMode() === 'ideas'}">${L('Förslag', 'Ideas')}</button>
          <button type="button" data-askmode="recipe" aria-pressed="${askMode() === 'recipe'}">${L('Recept direkt', 'Recipe now')}</button>
        </div>
        <button class="btn" type="submit" id="askBtn">${askLabel()}</button>
      </div>
    </form>
    ${hist.length || S.current.suggestions ? `<div class="recent-strip">
      ${syncNote()}
      <div class="strip-head"><h2>${L(`Senaste recept`, `Recent recipes`)}</h2>${hist.length ? `<button class="linkish" data-showhist>${L('Visa alla', 'Show all')} (${(S.data.history || []).length})</button>` : ''}</div>
      <div class="book-list home-list">
        ${S.current.suggestions ? `<button class="book-row" data-go="suggestions"><h3>${L('Senaste förslagen', 'Latest suggestions')}</h3><span class="sub">${S.current.suggestions.length} ${L('rätter', 'dishes')}</span></button>` : ''}
        ${hist.map(histRow).join('')}
      </div></div>` : ''}
  </section>`;
}
function potSvg() {
  return `<svg class="pot" viewBox="0 0 48 48" aria-hidden="true"><path class="steam" d="M17 6c2 3-2 4 0 8" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round"/><path class="steam" d="M24 4c2 3-2 4 0 8" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round"/><path class="steam" d="M31 6c2 3-2 4 0 8" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M6 22h36v4a14 14 0 0 1-14 14h-8A14 14 0 0 1 6 26z" fill="currentColor"/><path d="M2 24h4M42 24h4" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`;
}

// Receptet medan det skrivs: titel, ingredienser och steg dyker upp efter hand
function viewRecipePreview() {
  const r = S.partialRecipe;
  return `<article class="recipe preview" aria-busy="true">
  <header class="r-head">
    <h1>${esc(r.title || L('Receptet skrivs…', 'Writing the recipe…'))}</h1>
    ${r.time ? `<div class="r-meta"><span>${esc(r.time)}</span></div>` : ''}
    ${r.intro ? `<p class="r-intro">${esc(r.intro)}</p>` : ''}
  </header>
  <div class="r-split">
  <section class="r-sec ingredients" aria-label="${L('Ingredienser', 'Ingredients')}">
    <div class="sec-head"><h2>${L('Ingredienser', 'Ingredients')}</h2></div>
    ${r.ingredients.map(i => `<div class="ing"><span class="amt">${esc(i.amount || '')}</span><span><span class="name">${esc(i.name)}</span>${i.note ? ` <span class="note">${esc(i.note)}</span>` : ''}</span></div>`).join('')}
  </section>
  <div class="r-main">
  <section class="r-sec steps" aria-label="${L('Gör så här', 'Method')}">
    <div class="sec-head"><h2>${L('Gör så här', 'Method')}</h2></div>
    <ol>${r.steps.map((s, k) => `<li class="step" data-n="${k + 1}">${s.title ? `<h3 class="step-title">${esc(s.title)}</h3>` : ''}<div class="step-text">${esc(s.text)}</div></li>`).join('')}</ol>
  </section></div></div>
  <div class="preview-status" aria-live="polite">${potSvg()}<span id="stageStatus">${L('Souschefen skriver receptet…', 'The sous-chef is writing the recipe…')}</span></div>
</article>`;
}
function viewSuggestions() {
  if (S.busy === 'flow' && S.partialRecipe) return viewRecipePreview();
  const streaming = S.busy === 'flow' && S.partialSugg?.length;
  if (S.busy === 'flow' && !streaming) return `<section class="home"><div class="loading-stage">${potSvg()}<span id="stageStatus">${L('Souschefen tänker…', 'The sous-chef is thinking…')}</span></div></section>`;
  const list = streaming ? S.partialSugg : S.current.suggestions || [];
  const intro = streaming ? S.partialIntro : S.current.suggIntro;
  if (!list.length) return `<div class="empty"><h2>${L('Inga förslag än', 'No suggestions yet')}</h2><p>${L('Berätta vad ni har så föreslår souschefen rätter.', 'Tell the sous-chef what you have and get dish ideas.')}</p><button class="btn" data-go="home">${L('Till start', 'To start')}</button></div>`;
  return `<section>
    <div class="sugg-head"><h1>${streaming ? L(`Förslag till ${dayInfo().name}`, `Suggestions for ${dayName()}`) : L(`${list.length} förslag till ${dayInfo().name}`, `${list.length} suggestions for ${dayName()}`)}</h1></div>
    ${intro ? `<div class="sugg-intro">${md(intro)}</div>` : ''}
    <div class="sugg-grid">${list.map((s, i) => `
      <article class="sugg">
        <div class="tags">
          <span class="tag ${String(s.tag).toLowerCase() === 'helg' ? 'helg' : 'vardag'}">${String(s.tag).toLowerCase() === 'helg' ? L('Helg', 'Weekend') : L('Vardag', 'Weekday')}</span>
          ${s.health && HEALTH_TXT[s.health] ? `<span class="r-health h-${s.health.replace(' ', '-')}" title="${esc(healthText(s.health))}"><i></i>${esc({ bra: L('Bra', 'Good'), neutral: L('Neutral', 'Neutral'), 'mindre bra': L('Mindre bra', 'Less good') }[s.health])}</span>` : s.healthier ? `<span class="tag healthy">${esc(healthLabel())}</span>` : ''}
          ${s.vegetarian ? `<span class="tag veg">${L('Vegetarisk', 'Vegetarian')}</span>` : ''}
        </div>
        <h3>${esc(s.name)}</h3>
        ${s.origin || s.countries ? `<div class="origin">${flags(s)}<span>${esc(s.origin || '')}</span></div>` : ''}
        ${s.why ? `<p class="why">${esc(s.why)}</p>` : ''}
        <dl>
          ${s.time || s.difficulty ? `<dt>${L('Tid', 'Time')}</dt><dd>${esc([s.time, s.difficulty].filter(Boolean).join(', '))}</dd>` : ''}
          ${s.keyIngredients?.length ? `<dt>${L('Handla', 'Shop for')}</dt><dd>${esc(s.keyIngredients.join(', '))}</dd>` : ''}
          ${s.equipment ? `<dt>${L('Utrustning', 'Equipment')}</dt><dd>${esc(s.equipment)}</dd>` : ''}
        </dl>
        <button class="btn" data-pick="${i}" ${streaming ? 'disabled' : ''}>${L('Ge mig receptet', 'Give me the recipe')}</button>
      </article>`).join('')}
      ${streaming ? `<div class="sugg-more-loading" aria-live="polite">${potSvg()}<span>${L('Fler förslag på väg…', 'More suggestions coming…')}</span></div>` : ''}
    </div>
    ${streaming ? '' : `<div class="sugg-foot row" style="margin-top:20px"><button class="ghost" data-more>${L('Fler förslag', 'More suggestions')}</button></div>`}
  </section>`;
}

function viewRecipe() {
  const r = S.current.recipe;
  if (!r) return `<div class="empty"><h2>${L('Inget recept öppet', 'No recipe open')}</h2><p>${L('Välj ett förslag eller öppna en rätt i kokboken.', 'Pick a suggestion or open a dish in the cookbook.')}</p><button class="btn" data-go="home">${L('Till start', 'To start')}</button></div>`;
  const saved = S.current.recipeSavedId ? S.data.recipes.find(x => x.id === S.current.recipeSavedId) : null;
  const n = portionsFor(r), f = n / (r.servings || 4);
  if (S.rTabKey !== r.title) { S.rTab = 'ing'; S.rTabKey = r.title; }  // nytt recept: börja på Ingredienser
  let tab = S.rTab || 'ing'; if (tab === 'cook') tab = 'ing';
  const cook = tab === 'ing' || tab === 'steps';
  const streamingSteps = S.provisional === r;
  const groups = [];
  r.ingredients.forEach(ing => {
    let g = groups.find(x => x.name === (ing.group || ''));
    if (!g) groups.push(g = { name: ing.group || '', items: [] });
    g.items.push(ing);
  });
  const checkedCount = r.ingredients.filter(i => S.checked[i.id]).length;
  const doneCount = r.steps.filter((_, k) => S.doneSteps[k]).length;
  const isHelg = String(r.tag).toLowerCase() === 'helg';
  const back = S.current.recipeSavedId ? 'book' : S.current.suggestions ? 'suggestions' : 'home';
  const stepper = `<div class="stepper portions" role="group" aria-label="${L('Portioner', 'Servings')}"><button type="button" data-rport="-1" aria-label="${L('Färre portioner', 'Fewer servings')}">−</button><output>${n} ${L('portioner', 'servings')}</output><button type="button" data-rport="1" aria-label="${L('Fler portioner', 'More servings')}">+</button></div>`;
  syncTabs();
  const hasHeadMore = !!(r.intro || r.overview?.length || r.ahead || r.activeTime);
  return `${recipeTabsBar(r)}<article class="recipe${S.headOpen ? ' head-open' : ''}">
  <header class="r-head">
    <div class="r-corner">
      ${S.provisional === r ? '' : `<button class="icon-btn r-save${saved ? ' on' : ''}${S.current.dirty ? ' dirty' : ''}" ${!saved || S.current.dirty ? 'data-save' : 'data-rtab="more"'} aria-label="${!saved ? L('Spara i kokboken', 'Save to cookbook') : S.current.dirty ? L('Spara ändringarna', 'Save changes') : L('Sparad i kokboken – visa anteckningar', 'Saved – show notes')}" title="${!saved ? L('Spara i kokboken', 'Save to cookbook') : S.current.dirty ? L('Spara ändringarna', 'Save changes') : L('Sparad i kokboken', 'Saved in cookbook')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3.5h11a1 1 0 0 1 1 1v16l-6.5-4.2-6.5 4.2v-16a1 1 0 0 1 1-1Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></button>`}
      ${S.provisional === r ? '' : `<button class="icon-btn r-share" data-share aria-label="${L('Dela receptet med en länk', 'Share the recipe with a link')}" title="${L('Dela', 'Share')}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5.5" r="2.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="6" cy="12" r="2.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="18" cy="18.5" r="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8.2 10.8l7.6-4.1M8.2 13.2l7.6 4.1" stroke="currentColor" stroke-width="2"/></svg></button>
      <button class="icon-btn r-print" data-print aria-label="${L('Skriv ut receptet', 'Print the recipe')}" title="${L('Skriv ut', 'Print')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 9V3.5h10V9M7 17H4.5V10a1 1 0 0 1 1-1h13a1 1 0 0 1 1 1v7H17" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M7 14h10v6.5H7z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></button>`}
      <button class="icon-btn r-close" data-go="${back}" aria-label="${L('Stäng receptet', 'Close the recipe')}" title="${L('Stäng', 'Close')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>
    </div>
    <div class="r-origin origin">${r.origin || r.countries ? `${flags(r)}<span>${esc(r.origin || '')}</span>` : ''}</div>
    <h1>${esc(r.title)}</h1>
    <div class="r-meta">
      ${r.source ? `<a class="r-source" href="${esc(r.source)}" target="_blank" rel="noopener">${L('Källa', 'Source')}: ${esc((() => { try { return new URL(r.source).hostname.replace(/^www\./, ''); } catch { return L('länk', 'link'); } })())}</a>` : ''}
      ${r.tag ? `<span class="tag ${isHelg ? 'helg' : 'vardag'}">${isHelg ? L('Helg', 'Weekend') : L('Vardag', 'Weekday')}</span>` : ''}
      ${r.time ? `<span>${esc(r.time)}</span>` : ''}
      ${healthChip(r)}
      ${S.provisional !== r && ('speechSynthesis' in window || 'Audio' in window) ? `<span class="listen${S.speech && S.speech.title ? ' active' : ''}" id="listenCard">${listenCardHtml()}</span>` : ''}
      ${saved?.rating ? `<span class="r-stars" aria-label="${L(`${saved.rating} av 5`, `${saved.rating} of 5`)}">${'★'.repeat(saved.rating)}</span>` : ''}
      ${saved && !S.current.dirty ? `<span class="r-saved">${L('I kokboken', 'In cookbook')}</span>` : ''}
      ${hasHeadMore ? `<button type="button" class="r-headbtn${r.ahead ? ' ahead-on' : ''}" data-headtoggle aria-expanded="${!!S.headOpen}">${S.headOpen ? L('Dölj översikt ▴', 'Hide overview ▴') : r.ahead ? L('Börja i förväg ▾', 'Start ahead ▾') : L('Översikt ▾', 'Overview ▾')}</button>` : ''}
    </div>
    ${S.updating ? `<div class="r-updating" aria-live="polite">${potSvg()}<span>${esc(S.updating)}</span></div>` : ''}
    ${S.healthOpen && r.health?.why ? `<p class="r-health-why">${esc(r.health.why)}</p>` : ''}
    ${saved && S.current.dirty ? `<p class="r-dirty">${L('Receptet är ändrat sedan du sparade.', 'The recipe has changed since you saved it.')} <button class="linkish" data-save>${L('Spara ändringarna', 'Save changes')}</button></p>` : ''}
    ${r.intro ? `<p class="r-intro">${esc(r.intro)}</p>` : ''}
    ${recipeTop(r)}
  </header>

  <nav class="r-jump" aria-label="${L('Receptets delar', 'Recipe sections')}">
    <button class="only-split${cook ? ' on' : ''}" data-rtab="cook">${L('Laga', 'Cook')}</button>
    <button class="no-split${tab === 'ing' ? ' on' : ''}" data-rtab="ing">${L('Ingredienser', 'Ingredients')} <span>${checkedCount}/${r.ingredients.length}</span></button>
    <button class="no-split${tab === 'steps' ? ' on' : ''}" data-rtab="steps">${L('Gör så här', 'Method')} ${streamingSteps ? '<i class="tab-busy"></i>' : `<span>${doneCount}/${r.steps.length}</span>`}</button>
    <button class="${tab === 'drink' ? 'on' : ''}" data-rtab="drink">${L('Dryck', 'Drinks')}${S.drinksFor === r ? ' <i class="tab-busy"></i>' : ''}</button>
    <button class="${tab === 'more' ? 'on' : ''}" data-rtab="more">${L('Mer', 'More')}${S.extrasFor === r ? ' <i class="tab-busy"></i>' : ''}</button>
  </nav>
  ${tab === 'drink' ? `<div class="r-pane" id="r-drink">${drinksPane(r)}</div>` : tab === 'more' ? `<div class="r-pane" id="r-more">${morePane(r, saved)}</div>` : `
  <div class="r-split show-${tab}">
  <section class="r-sec ingredients" id="r-ing" aria-label="${L('Ingredienser', 'Ingredients')}">
    <div class="sec-head"><h2>${L('Ingredienser', 'Ingredients')}</h2>${stepper}</div>
    ${groups.map(g => `<div class="ing-group">${g.name ? `<h3 class="group-label">${esc(g.name)}</h3>` : ''}
      ${g.items.map(i => `<label class="ing ${S.checked[i.id] ? 'checked' : ''}" data-ing="${esc(i.id)}">
        <input type="checkbox" ${S.checked[i.id] ? 'checked' : ''} data-check="${esc(i.id)}">
        <span class="amt">${esc(scaleAmount(i.amount, f))}</span>
        <span><span class="name">${esc(i.name)}</span>${i.note ? ` <span class="note">${esc(i.note)}</span>` : ''}</span>
        ${(() => { const b = noteRefs(r, { ing: i.id }) + `<button type="button" class="cart-btn${S.inCart?.[cartKey(r, i)] ? ' on' : ''}" data-cart="${esc(i.id)}" aria-pressed="${!!S.inCart?.[cartKey(r, i)]}" aria-label="${S.inCart?.[cartKey(r, i)] ? L(`Ta bort ${esc(i.name)} från inköpslistan`, `Remove ${esc(i.name)} from the shopping list`) : L(`Lägg ${esc(i.name)} på inköpslistan`, `Add ${esc(i.name)} to the shopping list`)}" title="${L('Inköpslistan', 'Shopping list')}">${S.inCart?.[cartKey(r, i)] ? '✓' : CART_ICON}</button>` + (i.swaps?.length ? `<button type="button" class="swap-btn" data-swapopen="${esc(i.id)}" aria-expanded="${S.openSwap === i.id}">${L('Byt', 'Swap')}</button>` : ''); return b ? `<span class="ing-btns">${b}</span>` : ''; })()}
      </label>${noteInline(r, { ing: i.id })}${i.swaps?.length && S.openSwap === i.id ? swapPanel(i, f) : ''}`).join('')}</div>`).join('')}
    <div class="ing-actions"><button class="btn start-cook" data-startcook>${L('Allt är framme – börja laga', 'Everything is out – start cooking')}</button>
      <button class="ghost shop-open" data-shopopen>🛒 ${L('Till inköpslistan', 'To shopping list')}</button></div>
  </section>
  ${S.shop?.open ? shopSheet(r, f) : ''}

  <div class="r-main">
  <section class="r-sec steps" id="r-steps" aria-label="${L('Gör så här', 'Method')}">
    <div class="sec-head"><h2>${L('Gör så här', 'Method')}</h2><span class="muted step-hint">${L('Tryck på ett steg för att se hela och klarmarkera det', 'Tap a step to see it all and mark it done')}</span>${stepper}</div>
    ${r.steps.some(s => s.optional) ? `<button type="button" class="chip opt opt-toggle" data-hideopt aria-pressed="${!!S.hideOptional}">${L('Dölj steg som kan hoppas över', 'Hide optional steps')}</button>` : ''}
    ${streamingSteps && !r.steps.length ? `<div class="extras-loading">${potSvg()}<span>${L('Souschefen skriver stegen – kolla ingredienserna så länge…', 'The sous-chef is writing the steps – check the ingredients meanwhile…')}</span></div>` : ''}
    <ol>${r.steps.map((s, k) => `
      <li class="step ${S.activeStep === k ? 'active' : ''} ${S.doneSteps[k] ? 'done' : ''}" data-step="${k}" data-n="${k + 1}" ${s.optional && S.hideOptional ? 'hidden' : ''}>
        ${s.title ? `<h3 class="step-title">${esc(s.title)}${s.optional ? ` <span class="tag optional">${L('Kan hoppas över', 'Optional')}</span>` : ''}</h3>` : ''}
        <div class="step-text">${s.optional && !s.title ? `<span class="tag optional">${L('Kan hoppas över', 'Optional')}</span>` : ''}${highlightAmounts(scaleStepText(s.text, f))}</div>
        ${noteInline(r, { step: k + 1 })}
        <div class="step-tools">
          ${noteRefs(r, { step: k + 1 })}
          <button class="ghost step-done" data-done="${k}">${S.doneSteps[k] ? L('Ångra klar', 'Undo') : L('Klar ✓', 'Done ✓')}</button>
        </div>
      </li>`).join('')}</ol>
    ${streamingSteps && r.steps.length ? `<div class="extras-loading">${potSvg()}<span>${L('Fler steg på väg…', 'More steps coming…')}</span></div>` : ''}
  </section>

  </div>
  </div>`}
  </article>`;
}
// Jämför med förebilderna: sök rättens namn hos sajterna (Google-sökning begränsad till sajten)
function refLinks(r) {
  const list = REF_DEFAULTS[String(r.tag).toUpperCase() === 'HELG' ? 'refWeekend' : 'refWeekday'];
  if (!list.length || !r.title) return '';
  const sv = r.title.replace(/\(.*?\)/g, '').trim(), en = (r.titleEn || '').trim() || sv;
  const url = n => { const d = refDomain(n), q = /\.se(\/|$)/.test(d) ? sv : en; return `https://www.google.com/search?q=${encodeURIComponent((d ? `site:${d} ` : `${n} `) + q)}`; };
  return `<div class="r-extra"><h3>${L('Jämför med förebilderna', 'Compare with your inspiration')}</h3><div class="sb-chips">${list.map(n => `<a class="sb-chip" href="${url(n)}" target="_blank" rel="noopener">${esc(n)}</a>`).join('')}</div></div>`;
}
// Flikarna Dryck och Mer
function drinksPane(r) {
  if (S.provisional === r) return `<section class="r-sec"><div class="extras-loading">${potSvg()}<span>${L('Dryckestipsen kommer när receptet är klart…', 'Drink suggestions come when the recipe is done…')}</span></div></section>`;
  const busy = S.drinksFor === r;
  return `<section class="r-sec" aria-label="${L('Dryck', 'Drinks')}">${busy ? `<div class="extras-loading">${potSvg()}<span>${L('Sommeliern funderar…', 'The sommelier is thinking…')}</span></div>` : ''}
    ${S.drinksErr && !busy ? `<p class="wine-err">${esc(S.drinksErr)}</p>` : ''}
    ${!busy ? drinksBlock(r) : ''}</section>`;
}
function morePane(r, saved) {
  if (S.provisional === r) return `<section class="r-sec"><div class="extras-loading">${potSvg()}<span>${L('Noter, tillbehör och förvaring kommer när receptet är klart…', 'Notes, sides and storage come when the recipe is done…')}</span></div></section>`;
  const legacy = [...(r.tips || []), ...(r.health?.tips || [])];
  return `<section class="r-sec more" aria-label="${L('Mer', 'More')}">
    ${r.health && (r.health.why || r.health.summary) ? `<div class="r-extra"><h3>${L('Hälsomålet', 'Health goal')}${r.health.rating ? ` – ${esc(healthText(r.health.rating))}` : ''}</h3><p>${esc(r.health.why || r.health.summary)}</p></div>` : ''}
    ${refLinks(r)}
    ${recipeAfter(r)}
    ${notesSection(r)}
    ${legacy.length ? `<div class="r-extra"><h3>${L('Fler tips', 'More tips')}</h3><ul>${legacy.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>` : ''}
    <div class="notes-wrap">${saved ? notesBox(saved) : `<p class="hint">${L('Spara receptet i kokboken för att ge betyg och skriva egna anteckningar.', 'Save the recipe to the cookbook to rate it and write your own notes.')} <button class="linkish" data-save>${L('Spara', 'Save')}</button></p>`}</div>
  </section>`;
}
// Översikt och tid överst i receptet
function recipeTop(r) {
  const times = [r.activeTime && L(`Aktiv tid ${r.activeTime}`, `Active ${r.activeTime}`), r.activeTime && r.time && L(`totalt ${r.time}`, `total ${r.time}`)].filter(Boolean).join(', ');
  return `${r.ahead ? `<div class="ahead"><strong>${L('Börja i förväg', 'Start ahead')}</strong><span>${esc(r.ahead)}</span></div>` : ''}
    ${r.overview?.length ? `<div class="overview">${times ? `<p class="ov-time">${esc(times)}</p>` : ''}<ol>${r.overview.map(o => `<li>${esc(o)}</li>`).join('')}</ol></div>` : times ? `<p class="ov-time">${esc(times)}</p>` : ''}`;
}
// Kockens noter: markörer vid ingredienser och steg, noten fälls ut på plats (ingen scrollning)
const NOTE_LABEL = { val: ['Val', 'Choice'], teknik: ['Teknik', 'Technique'], byte: ['Byte', 'Swap'], inkop: ['Inköp', 'Shopping'], forvag: ['I förväg', 'Make ahead'], lattare: ['Lättare', 'Lighter'], genvag: ['Genväg', 'Shortcut'] };
const noteLabel = k => L(...(NOTE_LABEL[k] || NOTE_LABEL.teknik));
// Var en not visas: Val-noter vid ingrediensen; övriga vid sina steg – eller vid första steget som använder ingrediensen
function noteSteps(r, n) {
  if (n.steps.length) return n.steps;
  if (n.kind === 'val' || !n.ings.length) return [];
  const k = r.steps.findIndex(st => (st.uses || []).some(u => n.ings.includes(u)));
  return k >= 0 ? [k + 1] : [];
}
const notePlaced = (r, n) => (n.kind === 'val' && n.ings.some(id => r.ingredients.some(i => i.id === id))) || noteSteps(r, n).some(x => x <= r.steps.length);
function noteRefs(r, where) {
  const key = where.ing ? 'i:' + where.ing : 's:' + where.step;
  const ks = (r.notes || []).map((n, k) => [n, k]).filter(([n]) => where.ing ? n.kind === 'val' && n.ings.includes(where.ing) : noteSteps(r, n).includes(where.step)).map(([, k]) => k);
  return ks.map(k => { const n = r.notes[k]; return `<button type="button" class="note-ref k-${n.kind}" data-noteref="${k}" data-where="${esc(key)}" aria-expanded="${S.openNote === k + '|' + key}" title="${esc(n.title)}">${esc(noteLabel(n.kind))}</button>`; }).join('');
}
function noteInline(r, where) {
  const key = where.ing ? 'i:' + where.ing : 's:' + where.step;
  const m = /^(\d+)\|(.*)$/.exec(S.openNote || '');
  if (!m || m[2] !== key) return '';
  const n = r.notes?.[+m[1]]; if (!n) return '';
  return `<div class="note-pop"><strong>${esc(n.title)}</strong><div>${md(n.text)}</div>${n.switchTo ? `<button type="button" class="ghost note-switch" data-noteswitch="${+m[1]}">${L('Byt till', 'Switch to')} ${esc(n.switchTo)}</button>` : ''}</div>`;
}
function notesSection(r) {
  if (!r.notes?.length) return S.extrasFor === r ? '' : `<div class="enrich"><button class="ghost" data-extras>${L('Lägg till kockens noter', 'Add chef\'s notes')}</button></div>`;
  // Noter som visas vid en ingrediens eller ett steg upprepas inte här – bara de som saknar plats i receptet
  const loose = r.notes.map((n, k) => [n, k]).filter(([n]) => !notePlaced(r, n));
  if (!loose.length) return '';
  return `<div class="r-notes" id="r-notes"><h3>${L('Fler noter från kocken', 'More notes from the chef')}</h3><ol>${loose.map(([n, k]) => `<li id="note-${k}"><span class="tag note-kind">${esc(noteLabel(n.kind))}</span><div><strong>${esc(n.title)}</strong><div>${md(n.text)}</div></div></li>`).join('')}</ol></div>`;
}
function swapPanel(i, f) {
  return `<div class="swaps" role="group" aria-label="${L(`Byt ut ${esc(i.name)}`, `Swap ${esc(i.name)}`)}">${i.swaps.map((w, k) => `
    <button type="button" class="swap" data-swap="${esc(i.id)}" data-k="${k}"><strong>${w.amount ? esc(scaleAmount(w.amount, f)) + ' ' : ''}${esc(w.name)}</strong>${w.why ? `<span>${esc(w.why)}</span>` : ''}</button>`).join('')}</div>`;
}
// Efter stegen: om det går fel, servera med, förvaring – eller en knapp som kompletterar äldre recept
function recipeAfter(r) {
  const busy = S.extrasFor === r;
  const status = busy ? `<div class="extras-loading" aria-live="polite">${potSvg()}<span>${L('Souschefen skriver kockens noter, byten och tillbehör…', 'The sous-chef is writing chef\'s notes, swaps and sides…')}</span></div>`
    : S.extrasErr && S.current.recipe === r ? `<div class="enrich"><p class="hint">${L('Tipsen gick inte att hämta just nu.', 'The tips could not be fetched right now.')}</p><button class="ghost" data-extras>${L('Försök igen', 'Try again')}</button></div>` : '';
  return status + recipeAfterInner(r, busy);
}
function recipeAfterInner(r, busy) {
  const has = r.troubleshoot?.length || r.serveWith?.length || r.storage || r.overview?.length;
  if (busy && !has) return '';
  const enrich = !busy && (!has || !r.steps.some(x => x.title)) ? `<div class="enrich"><button class="ghost" data-enrich>${L('Lägg till stegrubriker, översikt och tips', 'Add step headings, overview and tips')}</button></div>` : '';
  if (!has) return enrich;
  const st = r.storage;
  return enrich + `${r.troubleshoot?.length ? `<div class="r-extra"><h3>${L('Om det går fel', 'If it goes wrong')}</h3><dl class="trouble">${r.troubleshoot.map(t => `<dt>${esc(t.problem)}</dt><dd>${esc(t.fix)}</dd>`).join('')}</dl></div>` : ''}
    ${r.serveWith?.length ? `<div class="r-extra"><h3>${L('Servera med', 'Serve with')}</h3><div class="serve">${r.serveWith.map((x, k) => `<button type="button" class="serve-btn" data-serve="${k}"><strong>${esc(x.name)}</strong>${x.why ? `<span>${esc(x.why)}</span>` : ''}</button>`).join('')}</div></div>` : ''}
    ${st ? `<div class="r-extra"><h3>${L('Förvaring och rester', 'Storage and leftovers')}</h3><dl class="store">
      ${st.fridge ? `<dt>${L('Kyl', 'Fridge')}</dt><dd>${esc(st.fridge)}</dd>` : ''}${st.freezer ? `<dt>${L('Frys', 'Freezer')}</dt><dd>${esc(st.freezer)}</dd>` : ''}${st.leftovers ? `<dt>${L('Rester', 'Leftovers')}</dt><dd>${esc(st.leftovers)}</dd>` : ''}</dl></div>` : ''}`;
}
// Dryck till maten: typ och stil, med länkar till Systembolagets sortiment filtrerat på typ, smakstil, land och druva.
// Bara vitlistade värden används, så länkarna kan inte bli påhittade.
const SB = 'https://www.systembolaget.se';
const sbSearch = q => `${SB}/sok/?textQuery=${encodeURIComponent(q)}`;
const SB_KIND = { rott: 'vin/rott-vin', vitt: 'vin/vitt-vin', rose: 'vin/rosevin', mousserande: 'vin/mousserande-vin', ol: 'ol', cider: 'cider-blanddrycker',
  'alkoholfritt-rott': 'alkoholfritt/rott', 'alkoholfritt-vitt': 'alkoholfritt/vitt', 'alkoholfritt-mousserande': 'alkoholfritt/mousserande', 'alkoholfri-ol': 'alkoholfritt/ol' };
const SB_TASTE = { rott: ['mjukt-barigt', 'fruktigt-smakrikt', 'kryddigt-mustigt', 'stramt-nyanserat'], vitt: ['friskt-fruktigt', 'fylligt-smakrikt'], rose: ['fruktigt-smakrikt'], mousserande: ['torrt-vitt'] };
const SB_COUNTRY = { italien: 'italien', frankrike: 'frankrike', spanien: 'spanien', portugal: 'portugal', tyskland: 'tyskland', osterrike: 'osterrike', grekland: 'grekland', ungern: 'ungern',
  sverige: 'sverige', usa: 'usa', chile: 'chile', argentina: 'argentina', sydafrika: 'sydafrika', australien: 'australien', 'nya zeeland': 'nya-zeeland' };
const fold = x => String(x || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/-/g, ' ').trim();
const TASTE_LABEL = { 'mjukt-barigt': 'Mjukt & bärigt', 'fruktigt-smakrikt': 'Fruktigt & smakrikt', 'kryddigt-mustigt': 'Kryddigt & mustigt', 'stramt-nyanserat': 'Stramt & nyanserat', 'friskt-fruktigt': 'Friskt & fruktigt', 'fylligt-smakrikt': 'Fylligt & smakrikt', 'torrt-vitt': 'Torrt' };
const COUNTRY_LABEL = { osterrike: 'Österrike', 'nya-zeeland': 'Nya Zeeland', usa: 'USA', sydafrika: 'Sydafrika' };
// Matsymboler och områden (sökvägar sedda hos Systembolaget, t.ex. /rott-vin/kryddigt-mustigt/fagel/ och /rott-vin/italien/toscana/)
const SB_FOOD = { aperitif: 'Apéritif', asiatiskt: 'Asiatiskt', buffemat: 'Buffémat', fisk: 'Fisk', flask: 'Fläsk', fagel: 'Fågel', gronsaker: 'Grönsaker', kryddstarkt: 'Kryddstarkt',
  lamm: 'Lamm', not: 'Nötkött', ost: 'Ost', pasta: 'Pasta', pizza: 'Pizza', grillat: 'Grillat', skaldjur: 'Skaldjur', vilt: 'Vilt' };
const SB_REGION = { italien: { piemonte: 'piemonte', toscana: 'toscana', venetien: 'venetien', veneto: 'venetien', sicilien: 'sicilien', apulien: 'apulien', puglia: 'apulien' },
  frankrike: { bourgogne: 'bourgogne', bordeaux: 'bordeaux', alsace: 'alsace', champagne: 'champagne' }, spanien: { rioja: 'rioja' }, tyskland: { mosel: 'mosel', pfalz: 'pfalz' } };
const EN_FOOD = { 'Apéritif': 'aperitif', 'Asiatiskt': 'Asian food', 'Buffémat': 'buffet', 'Fisk': 'fish', 'Fläsk': 'pork', 'Fågel': 'poultry', 'Grönsaker': 'vegetables', 'Kryddstarkt': 'spicy food',
  'Lamm': 'lamb', 'Nötkött': 'beef', 'Ost': 'cheese', 'Pasta': 'pasta', 'Pizza': 'pizza', 'Grillat': 'grilled food', 'Skaldjur': 'shellfish', 'Vilt': 'game' };
// Bygger länkar: huvudlänk (typ + smakstil + land/område), plus "till maten" och druva som egna länkar – allt på en gång blir ofta en tom lista
function sbLinks(o, dr) {
  const base = SB_KIND[o.kind];
  if (!base) return { main: { url: sbSearch(o.text || [o.grape, o.title].filter(Boolean).join(' ')), label: L('Sök på Systembolaget', 'Search Systembolaget') }, extra: [] };
  const wine = SB_TASTE[o.kind] !== undefined, P = S.data.prefs;
  const taste = wine && SB_TASTE[o.kind].includes(o.taste) ? o.taste : '';
  const country = wine ? SB_COUNTRY[fold(o.country)] || '' : '';
  const region = country && SB_REGION[country] ? SB_REGION[country][fold(o.region)] || '' : '';
  const food = wine && SB_FOOD[dr?.food] ? dr.food : '';
  const grape = wine && o.grape && /^[\p{L}][\p{L} '\-]{1,30}$/u.test(o.grape) ? o.grape.trim() : '';
  const packs = drinkArr(P, 'drinkPack'), ranges = drinkArr(P, 'drinkRange');
  const prefs = wine ? [packs.length === 1 && DRINK_PACKS[packs[0]], P.drinkEco && 'ekologiskt'].filter(Boolean) : [];
  // Sortiment som frågeparameter (Systembolaget skriver flera val som "A_eller_B")
  const rangeQ = wine && ranges.length && ranges.length < Object.keys(DRINK_RANGES).length ? 'sortiment=' + ranges.map(r => encodeURIComponent(DRINK_RANGES[r]).replace(/%20/g, '+')).join('_eller_') : '';
  // Prisintervall från inställningarna (pris per flaska – gäller vin, inte öl och cider)
  const pf = kr(P.drinkPriceFrom), pt = kr(P.drinkPriceTo);
  const priceQ = wine && (pf || pt) ? [pf && pt ? `pris-fran=${Math.min(pf, pt)}` : pf ? `pris-fran=${pf}` : '', pf && pt ? `pris-till=${Math.max(pf, pt)}` : pt ? `pris-till=${pt}` : ''].filter(Boolean).join('&') : '';
  const url = (segs, q = '', all = false) => { const qs = [q.replace(/^\?/, ''), priceQ, all ? '' : rangeQ].filter(Boolean).join('&'); return `${SB}/sortiment/${[base, ...segs, ...prefs].filter(Boolean).join('/')}/${qs ? '?' + qs : ''}`; };
  const cLabel = country ? (COUNTRY_LABEL[country] || country.charAt(0).toUpperCase() + country.slice(1)) : '';
  const rLabel = region ? o.region.trim() : '';
  const where = rLabel || tv(cLabel);
  const tasteL = taste ? tv(TASTE_LABEL[taste]).toLowerCase() : '';
  const mainBits = [tasteL, where].filter(Boolean).map(esc);
  const priceL = priceQ ? ` (${esc(priceText(P))})` : '';
  const main = { url: url([taste, country, region]), label: (mainBits.length ? L(`Visa ${mainBits.join(' från ')} på Systembolaget`, `Show ${mainBits.join(' from ')} at Systembolaget`) : L('Visa på Systembolaget', 'Show at Systembolaget')) + priceL };
  const extra = [];
  if (food) extra.push({ url: url([taste, food]), label: L(`Till ${SB_FOOD[food].toLowerCase()}`, `For ${EN_FOOD[SB_FOOD[food]]}`) });
  if (grape) extra.push({ url: url([], `druva=${encodeURIComponent(grape)}`), label: L(`Druva: ${esc(grape)}`, `Grape: ${esc(grape)}`) });
  if (rangeQ) extra.push({ url: url([taste, country, region], '', true), label: L('Hela sortimentet', 'Whole range') });
  return { main, extra };
}
function drinksBlock(r) {
  const dr = r.drinks;
  if (!dr) return `<div class="enrich drinks-start"><p class="hint">${L('Souschefen resonerar som en sommelier: vad i rätten som styr valet, 2–3 alternativ i er prisklass och länkar till Systembolaget.', 'The sous-chef reasons like a sommelier: what in the dish drives the choice, 2–3 options in your price range and links to Systembolaget.')}</p><button class="btn" data-drinks>🍷 ${L('Föreslå dryck till maten', 'Suggest a drink')}</button></div>`;
  const card = o => { const ln = sbLinks(o, dr); return `<div class="drink">
      <strong>${esc(o.title)}${o.pick ? ` <span class="tag pick">${L('Sommelierens val', 'Sommelier\'s pick')}</span>` : ''}</strong>
      ${o.why ? `<span class="b-why">${esc(o.why)}</span>` : ''}
      ${o.serve ? `<span class="b-look"><b>${L('Servera', 'Serve')}:</b> ${esc(o.serve)}</span>` : ''}
      ${o.lookFor ? `<span class="b-look"><b>${L('Leta efter', 'Look for')}:</b> ${esc(o.lookFor)}</span>` : ''}
      ${o.kind !== 'annat' ? `<span class="b-links"><a href="${ln.main.url}" target="_blank" rel="noopener">${ln.main.label}</a></span>
      ${ln.extra.length ? `<span class="sb-chips">${ln.extra.map(x => `<a class="sb-chip" href="${x.url}" target="_blank" rel="noopener">${x.label}</a>`).join('')}</span>` : ''}` : ''}
    </div>`; };
  return `<div class="r-extra drinks"><h3>${L('Dryck till maten', 'Drinks')}</h3>
    <p class="dr-style">${esc(dr.why)}</p>
    ${dr.approach ? `<p class="dr-style"><strong>${L('Strategi', 'Approach')}:</strong> ${esc(dr.approach)}</p>` : ''}
    ${dr.avoid ? `<p class="dr-style dr-avoid"><strong>${L('Undvik', 'Avoid')}:</strong> ${esc(dr.avoid)}</p>` : ''}
    ${dr.options.length ? `<div class="drink-list">${dr.options.map(card).join('')}</div>` : ''}
    ${dr.priceTip ? `<p class="dr-price"><strong>${L('I din prisklass', 'In your price range')}:</strong> ${esc(dr.priceTip)}</p>` : ''}
    ${dr.nonAlcoholic ? `<h4 class="dr-sub">${L('Alkoholfritt', 'Alcohol-free')}</h4><div class="drink-list">${card(dr.nonAlcoholic)}</div>` : ''}
    <p class="hint">${L('Länkarna öppnar Systembolagets sortiment filtrerat på typ, stil, område och mat', 'The links open Systembolaget\'s range filtered by type, style, region and food')}${(() => { const P = S.data.prefs, bits = [...drinkArr(P, 'drinkRange'), ...(drinkArr(P, 'drinkPack').length === 1 ? P.drinkPack : []), P.drinkEco && 'Ekologiskt'].filter(Boolean).map(x => tv(x).toLowerCase()); return bits.length ? ` (${bits.join(', ')})` : ''; })()}. ${L('Sortera på pris där och välj flaska.', 'Sort by price there and pick a bottle.')}</p>
  </div>`;
}
// Enkel JSON-fråga till Gemini (utan verktyg)
async function geminiJSON(prompt, opts = {}) {
  const key = ((window.Cloud?.active() && Cloud.geminiKey()) || S.settings.geminiKey || '').trim();
  if (!key) throw new Error(L('Souschefen behöver en Gemini-nyckel. Lägg in den under Inställningar.', 'The sous-chef needs a Gemini key. Add it under Settings.'));
  const mk = (schema, thinking) => JSON.stringify({ ...(opts.system ? { systemInstruction: { parts: [{ text: opts.system }] } } : {}), contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: { responseMimeType: 'application/json', ...(schema ? { responseSchema: schema } : {}), temperature: opts.temperature ?? 0.4, ...(thinking ? { thinkingConfig: { thinkingLevel: thinking } } : {}) } });
  let lastErr = '', schema = opts.schema;
  const t0 = performance.now();
  for (const model of [...new Set([...(opts.fast ? FAST_MODELS : []), S.settings.geminiModel || DEFAULT_MODELS.gemini, ...GEMINI_FALLBACKS])]) {
    let thinking = /3\.8|latest/.test(model) ? 'low' : 'minimal';
    for (let attempt = 0; attempt < 3; attempt++) {
      let res;
      try { res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }, body: mk(schema, thinking) }); }
      catch { throw new Error(L('Kunde inte nå Google. Kontrollera internetuppkopplingen.', 'Could not reach Google. Check your internet connection.')); }
      if (!res.ok) {
        const j = await res.json().catch(() => ({})), msg = j.error?.message || '';
        if (res.status === 400 && thinking && /think/i.test(msg)) { thinking = null; continue; }  // modellen godtar inte nivån
        if (res.status === 400 && schema && /schema/i.test(msg)) { schema = undefined; continue; }
        lastErr = res.status === 429 ? L('Gratiskvoten är slut för stunden.', 'The free quota is used up for now.') : `${model}: ${msg || res.status}`;
        if (/api key/i.test(lastErr)) throw new Error(lastErr);
        break;
      }
      const c = (await res.json()).candidates?.[0], txt = (c?.content?.parts || []).filter(p => !p.thought && p.text).map(p => p.text).join('');
      try {
        const o = JSON.parse(txt.slice(txt.indexOf('{'), txt.lastIndexOf('}') + 1));
        if (opts.kind) logTiming({ kind: opts.kind, model, first: null, total: Math.round(performance.now() - t0), retries: 0, chars: txt.length });
        return o;
      } catch { lastErr = L('Svaret gick inte att tolka.', 'The answer could not be read.'); break; }
    }
  }
  throw new Error(lastErr);
}
async function suggestPantry() {
  if (S.pantryBusy) return;
  const P = S.data.prefs;
  S.pantryBusy = true; S.pantryErr = ''; keepScroll(renderStage);
  try {
    const o = await geminiJSON(`Föreslå basvaror som en familj som lagar mat från dessa länder bör ha hemma i skafferiet, kylen eller frysen: ${P.cuisines.join(', ') || 'Sverige'}.
Utrustning: ${[...P.equipment, ...P.customEquipment].join(', ') || 'vanligt kök'}. De har redan: ${pantryOf(P).join(', ')}.
Bara sådant som håller länge och används i många rätter (såser, kryddor, oljor, torrvaror, konserver) – inte färskvaror. Föreslå ALDRIG självklarheter som alla kök har (${GIVENS.join(', ')}, mjölk, ägg, ättika) utan det som är typiskt för köken, t.ex. kokosmjölk, sesamolja, fisksås. 4–8 per grupp, hoppa över det de redan har. Namn på ${L('svenska, som de heter i en svensk butik', 'English')}.
Svara ENDAST med JSON: {"groups":[{"group":"${L('Thailand', 'Thailand')}","items":["${L('Fisksås', 'Fish sauce')}"]}]}`);
    const have = new Set(pantryOf(P).map(fold));
    S.pantrySugg = (Array.isArray(o.groups) ? o.groups : []).map(g => ({ group: String(g.group || ''), items: (Array.isArray(g.items) ? g.items : []).map(x => String(x).trim()).filter(x => x && !isGiven(x) && !have.has(fold(x))).slice(0, 10) })).filter(g => g.group && g.items.length);
    if (!S.pantrySugg.length) S.pantryErr = L('Souschefen hittade inget att lägga till.', 'The sous-chef found nothing to add.');
  } catch (e) { S.pantryErr = e.message || String(e); }
  finally { S.pantryBusy = false; keepScroll(renderStage); }
}
/* ---------- Inventering av skafferiet ---------- */
// Katalogen (grupper med varor) skapas en gång utifrån favoritköken och sparas i inställningarna, så inventeringen går snabbt
async function buildPantryCatalog() {
  const P = S.data.prefs;
  const o = await geminiJSON(`Gör en checklista för att inventera skafferi, kyl och frys hos en svensk familj som lagar mat från: ${P.cuisines.join(', ') || 'Sverige'}.
Utrustning: ${[...P.equipment, ...P.customEquipment].join(', ') || 'vanligt kök'}.
Grupper i denna ordning:
1. "Basvaror" – frukt, grönt och kylvaror man brukar ha hemma och som håller en vecka eller mer: t.ex. gul lök, rödlök, vitlök, morot, stjälkselleri, potatis, citron, lime, ingefära, ägg, grädde, parmesan. 10–14 st.
2. "Torrvaror" – pasta, ris, nudlar, bönor, linser, mjöl utöver vetemjöl m.m. 8–12 st.
3. "Kryddor" – torkade kryddor. 10–14 st.
4. "Såser, oljor och konserver" – 8–12 st.
5. En grupp per kök ovan (gruppnamn = landet) med det som är typiskt för det köket och inte redan finns i grupperna ovan. 5–8 st per kök.
Bara sådant man har hemma i förväg, inte huvudråvaror som kött och fisk. Ta INTE med självklarheter: ${GIVENS.join(', ')}, mjölk.
Namn ${L('på svenska som de heter i en svensk butik', 'in English')}, korta (t.ex. "Fisksås", "Kokosmjölk").
Svara ENDAST med JSON: {"groups":[{"group":"Basvaror","items":["Gul lök"]}]}`, { kind: 'skafferi', fast: true });
  const seen = new Set();
  return (Array.isArray(o.groups) ? o.groups : []).map(g => ({ group: String(g.group || '').trim(), items: (Array.isArray(g.items) ? g.items : []).map(x => String(x).trim())
    .filter(x => x && !isGiven(x) && !seen.has(fold(x)) && seen.add(fold(x))) })).filter(g => g.group && g.items.length);
}
async function openInventory() {
  const P = S.data.prefs;
  S.inv = { open: true, busy: !P.pantryCatalog?.length, err: '', removed: [], initial: new Set(pantryOf(P).map(fold)) };
  keepScroll(renderStage);
  absorbPantry();
  if (P.pantryCatalog?.length) return;
  try { P.pantryCatalog = await buildPantryCatalog(); prefsChanged(true); }
  catch (e) { S.inv.err = e.message || String(e); }
  S.inv.busy = false; keepScroll(renderStage);
}
function invGroups() {
  const P = S.data.prefs, cat = P.pantryCatalog || [], inCat = new Set(cat.flatMap(g => g.items.map(fold)));
  const extra = [...pantryOf(P), ...(S.inv?.removed || [])].filter((x, k, arr) => !inCat.has(fold(x)) && arr.findIndex(y => fold(y) === fold(x)) === k);
  return [...cat, ...(extra.length ? [{ group: L('Övrigt ni har', 'Other things you have'), items: extra }] : [])];
}
function inventorySheet() {
  const iv = S.inv, have = new Set(pantryOf(S.data.prefs).map(fold)), groups = invGroups();
  const n = have.size;
  return `<div class="sheet-backdrop" data-invclose></div>
  <div class="sheet inv-sheet" role="dialog" aria-modal="true" aria-labelledby="invTitle">
    <div class="sheet-head"><h2 id="invTitle">${L('Inventera skafferiet', 'Pantry check')}</h2><button class="icon-btn" data-invclose aria-label="${L('Stäng', 'Close')}">✕</button></div>
    <p class="muted sheet-sub">${L('Gröna = har hemma. Tryck för att ändra. Allt sparas direkt.', 'Green = at home. Tap to change. Everything saves right away.')}</p>
    <div class="sheet-body">
      ${iv.busy ? `<div class="extras-loading">${potSvg()}<span>${L('Souschefen gör en checklista utifrån era favoritkök…', 'The sous-chef is making a checklist from your favourite cuisines…')}</span></div>` : ''}
      ${iv.err ? `<p class="wine-err">${esc(iv.err)}</p><button class="ghost" data-invretry>${L('Försök igen', 'Try again')}</button>` : ''}
      ${groups.map((g, gi) => { const all = g.items.every(x => have.has(fold(x)));
        return `<div class="inv-group"><div class="pantry-g"><h3>${esc(g.group)}</h3><button type="button" class="linkish" data-invall="${gi}">${all ? L('Inget', 'None') : L('Har allt', 'Have all')}</button></div>
        <div class="chips compact">${g.items.map(v => `<button type="button" class="chip opt" data-invt="${esc(v)}" aria-pressed="${have.has(fold(v))}">${esc(v)}</button>`).join('')}</div></div>`; }).join('')}
      ${!iv.busy ? `<div class="add-row"><input id="invNew" placeholder="${L('Saknas något? T.ex. Gochujang', 'Missing something? E.g. Gochujang')}" aria-label="${L('Lägg till vara', 'Add item')}"><button class="ghost" data-invadd>${L('Lägg till', 'Add')}</button></div>
      ${P_catalogNote()}` : ''}
    </div>
    <div class="sheet-foot">
      ${iv.removed.length ? `<button class="btn" data-invshop>${L(`Lägg ${iv.removed.length} som är slut på inköpslistan`, `Put ${iv.removed.length} run-out items on the shopping list`)}</button>` : ''}
      <button class="${iv.removed.length ? 'ghost' : 'btn'}" data-invclose>${L(`Klar – ${n} varor hemma`, `Done – ${n} items at home`)}</button>
    </div>
  </div>`;
}
function P_catalogNote() {
  return S.data.prefs.pantryCatalog?.length ? `<p class="hint">${L('Har ni ändrat favoritkök?', 'Changed your favourite cuisines?')} <button class="linkish" data-invrebuild>${L('Gör en ny checklista', 'Make a new checklist')}</button></p>` : '';
}
function invToggle(v, on) {
  const P = S.data.prefs, has = pantryOf(P).some(x => fold(x) === fold(v));
  if (on === undefined) on = !has;
  if (on === has) return;
  pantryToggle(v, on);
  const iv = S.inv; if (!iv) return;
  if (on) iv.removed = iv.removed.filter(x => fold(x) !== fold(v));
  else if (iv.initial.has(fold(v))) iv.removed.push(v);
  keepScroll(renderStage);
}
// Det som fanns i skafferiet när inventeringen öppnades och bockas ur räknas som "slut"
async function invToShop() {
  const iv = S.inv; if (!iv?.removed.length) return;
  if (!window.Cloud?.active() || !Cloud.state.fid) { toast(L('Inköpslistan kräver familjekontot (Inställningar → Konto och familj).', 'The shopping list needs the family account (Settings → Account and family).')); return; }
  try {
    const lists = (await famCol('lists').get()).docs.map(d => ({ id: d.id, ...d.data() }));
    const list = lists.find(l => l.id === LS.get('fk.shopList', '') && isGroceryList(l)) || lists.find(isGroceryList) || lists[0];
    let listId = list?.id;
    if (!listId) { const ref = famCol('lists').doc(); await ref.set({ name: L('Mat', 'Groceries'), kind: 'grocery', order: 0, createdAt: Date.now() }); listId = ref.id; }
    const open = new Set(); (await famCol('items').where('listId', '==', listId).get()).forEach(d => { const x = d.data(); if (!x.done) open.add(fold(x.text)); });
    const batch = Cloud.state.db.batch(), t0 = Date.now(), who = Cloud.state.user?.displayName || Cloud.state.user?.email || '';
    const todo = iv.removed.filter(x => !open.has(fold(x)));
    todo.forEach((x, k) => batch.set(famCol('items').doc(), { listId, text: x, ...window.shopNew(L('Skafferiet', 'Pantry'), ''), done: false, addedAt: t0 + k, addedBy: who, stock: true }));
    await batch.commit();
    toast(L(`${iv.removed.length} varor på inköpslistan. De kommer tillbaka i skafferiet när ni bockar av dem.`, `${iv.removed.length} items on the shopping list. They return to the pantry when you tick them off.`), 4000);
    iv.removed = []; keepScroll(renderStage);
  } catch (e) { toast(L('Kunde inte lägga till: ', 'Could not add: ') + (e.message || e)); }
}
// Lär av inköpen: skafferivaror som bockats av i inköpslistan läggs i skafferiet (inköpslistan lämnar dem i en kö)
async function absorbPantry() {
  if (!window.Cloud?.active() || !Cloud.state.fid || absorbPantry.busy) return;
  absorbPantry.busy = true;
  try {
    const q = await famCol('items').where('listId', '==', '__pantry').get();
    if (q.empty) return;
    const P = S.data.prefs, batch = Cloud.state.db.batch(), added = [];
    q.forEach(d => { const t = String(d.data().text || '').trim(); batch.delete(d.ref);
      if (t && !isGiven(t) && !pantryOf(P).some(x => fold(x) === fold(t)) && !added.some(x => fold(x) === fold(t))) added.push(t); });
    await batch.commit();
    if (added.length) { P.pantry = [...pantryOf(P), ...added]; prefsChanged(true); toast(L(`Nytt i skafferiet: ${added.join(', ')}`, `New in the pantry: ${added.join(', ')}`), 4000); if (S.route.view === 'settings' || S.inv?.open) keepScroll(renderStage); }
  } catch (e) { console.warn('Skafferiet', e); }
  finally { absorbPantry.busy = false; }
}
window.absorbPantry = absorbPantry;
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') absorbPantry(); });
function pantryToggle(v, on) {
  const P = S.data.prefs, list = pantryOf(P), k = fold(v), has = list.some(x => fold(x) === k);
  if (on === undefined) on = !has;
  if (on && isGiven(v)) { toast(L(`${v.trim()} räknas redan som självklart – behövs inte i skafferiet`, `${v.trim()} already counts as a given – no need to add it`)); return; }
  P.pantry = on ? (has ? list : [...list, v.trim()]) : list.filter(x => fold(x) !== k);
  prefsChanged(); keepScroll(renderStage);
}
/* ============ Inköpslistan (data i familjens Firestore, appen finns på /lista/) ============ */
const SHOP_URL = 'lista/';
// Mataffärslista: kind 'grocery', eller (äldre listor utan kind) ett namn som låter som en matbutik
const GROCERY_NAME = /^(mat|maten|matvaror|mataffar(en)?|matbutik(en)?|livsmedel|groceries|grocery|food|ica|coop|willys|hemkop|lidl|city gross|citygross|mathem|matsmart|tempo|netto)\b/;
const isGroceryList = l => !!l && (l.kind ? l.kind === 'grocery' : GROCERY_NAME.test(fold(l.name)));
const shopIsGrocery = sh => isGroceryList(sh?.lists?.find(l => l.id === sh.listId));
const shopSelFor = (rows, grocery) => Object.fromEntries(rows.map(x => [x.id, grocery ? !x.have : true]));
function isPantryIng(i) {
  if (i.pantry || isGiven(i.name)) return true;
  const n = fold(i.name).replace(/\(.*?\)/g, '').replace(/,.*$/, '').trim();
  return pantryOf(S.data.prefs).some(p => { const q = fold(p); return q.length >= 3 && (n === q || n.includes(q) || (n.length >= 4 && q.includes(n))); });
}
function shopRows(r, f) {
  return r.ingredients.map(i => ({ id: i.id, name: i.name.trim(), qty: scaleAmount(i.amount, f), have: isPantryIng(i), stock: !!i.staple || isPantryIng(i) }));
}
const famCol = name => Cloud.state.db.collection('families').doc(Cloud.state.fid).collection(name);
async function openShop() {
  const r = S.current.recipe; if (!r) return;
  const rows = shopRows(r, portionsFor(r) / (r.servings || 4));
  S.shop = { open: true, sel: Object.fromEntries(rows.map(x => [x.id, !x.have])), lists: null, listId: LS.get('fk.shopList', ''), err: '', busy: false };
  if (!window.Cloud?.active() || !Cloud.state.fid) { S.shop.err = L('Inköpslistan delas via familjekontot. Logga in under Inställningar → Konto och familj.', 'The shopping list is shared through the family account. Sign in under Settings → Account and family.'); keepScroll(renderStage); return; }
  keepScroll(renderStage);
  try {
    let q = await famCol('lists').get();
    let lists = q.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    if (!lists.length) { const ref = famCol('lists').doc(); const l = { name: L('Mat', 'Groceries'), kind: 'grocery', order: 0, createdAt: Date.now() }; await ref.set(l); lists = [{ id: ref.id, ...l }]; }
    S.shop.lists = lists;
    if (!lists.some(l => l.id === S.shop.listId)) S.shop.listId = (lists.find(isGroceryList) || lists[0]).id;
    if (!shopIsGrocery(S.shop)) S.shop.sel = shopSelFor(rows, false);
  } catch (e) { S.shop.err = L('Kunde inte läsa inköpslistorna: ', 'Could not read the shopping lists: ') + (e.message || e); }
  keepScroll(renderStage);
}
function shopSheet(r, f) {
  const sh = S.shop, rows = shopRows(r, f), grocery = !sh.lists || shopIsGrocery(sh), buy = grocery ? rows.filter(x => !x.have) : rows, have = grocery ? rows.filter(x => x.have) : [];
  const n = rows.filter(x => sh.sel[x.id]).length;
  const row = x => `<label class="shop-row"><input type="checkbox" data-shopsel="${esc(x.id)}" ${sh.sel[x.id] ? 'checked' : ''}><span class="name">${esc(x.name)}</span><span class="amt">${esc(x.qty)}</span></label>`;
  return `<div class="sheet-backdrop" data-shopclose></div>
  <div class="sheet" role="dialog" aria-modal="true" aria-labelledby="shopTitle">
    <div class="sheet-head"><h2 id="shopTitle">${L('Till inköpslistan', 'To shopping list')}</h2><button class="icon-btn" data-shopclose aria-label="${L('Stäng', 'Close')}">✕</button></div>
    <p class="muted sheet-sub">${esc(r.title)}, ${portionsFor(r)} ${L('portioner', 'servings')}</p>
    ${sh.err ? `<p class="wine-err">${esc(sh.err)}</p>` : ''}
    ${sh.lists ? `<div class="chips shop-lists" role="radiogroup" aria-label="${L('Lista', 'List')}">${sh.lists.map(l => `<button type="button" class="chip opt" role="radio" data-shoplist="${esc(l.id)}" aria-pressed="${l.id === sh.listId}" aria-checked="${l.id === sh.listId}">${esc(l.name)}</button>`).join('')}</div>` : (sh.err ? '' : `<p class="muted">${L('Hämtar listorna…', 'Loading lists…')}</p>`)}
    <div class="sheet-body">
      ${buy.length ? `${grocery ? `<h3>${L('Att handla', 'To buy')}</h3>` : ''}${buy.map(row).join('')}` : ''}
      ${have.length ? `<h3>${L('Har ni troligen hemma', 'You probably have')}</h3><p class="hint">${L('Bocka i det som är slut.', 'Tick what you have run out of.')}</p>${have.map(row).join('')}` : ''}
    </div>
    <div class="sheet-foot"><button class="btn" data-shopadd ${!sh.lists || !n || sh.busy ? 'disabled' : ''}>${sh.busy ? L('Lägger till…', 'Adding…') : L(`Lägg till ${n} ${n === 1 ? 'vara' : 'varor'}`, `Add ${n} ${n === 1 ? 'item' : 'items'}`)}</button>
      <a class="ghost" href="${SHOP_URL}" target="_blank" rel="noopener">${L('Öppna inköpslistan', 'Open shopping list')}</a></div>
  </div>`;
}
// En enskild ingrediens till/från mataffärslistan (varukorgsikonen på ingrediensraden)
const CART_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9h14l-1.4 9.1a2 2 0 0 1-2 1.7H8.4a2 2 0 0 1-2-1.7L5 9Zm3 0 2-5m6 5-2-5M3.5 9h17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const cartKey = (r, i) => fold(r.title) + '|' + fold(i.name);
async function groceryListId() {
  const lists = (await famCol('lists').get()).docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  const pref = lists.find(l => l.id === LS.get('fk.shopList', '') && isGroceryList(l)) || lists.find(isGroceryList);
  if (pref) return pref.id;
  const ref = famCol('lists').doc(); await ref.set({ name: L('Mat', 'Groceries'), kind: 'grocery', order: lists.length, createdAt: Date.now() }); return ref.id;
}
async function toggleCart(id) {
  const r = S.current.recipe, i = r?.ingredients.find(x => x.id === id); if (!i) return;
  if (!window.Cloud?.active() || !Cloud.state.fid) { toast(L('Inköpslistan kräver familjekontot (Inställningar → Konto och familj).', 'The shopping list needs the family account (Settings → Account and family).')); return; }
  S.inCart = S.inCart || {};
  const key = cartKey(r, i), had = S.inCart[key];
  S.inCart[key] = had ? null : { pending: true }; keepScroll(renderStage);
  try {
    if (had?.ref) { await had.ref.delete(); S.inCart[key] = null; toast(L(`${i.name} borttagen från inköpslistan`, `${i.name} removed from the shopping list`), 2500); }
    else {
      const listId = await groceryListId(), x = shopRows(r, portionsFor(r) / (r.servings || 4)).find(y => y.id === id);
      const col = famCol('items'); let ex = null;
      (await col.where('listId', '==', listId).get()).forEach(d => { const v = d.data(); if (!v.done && fold(v.text) === fold(x.name)) ex = { ref: d.ref, ...v }; });
      if (ex) { await ex.ref.update({ ...window.shopMerge(ex, r.title, x.qty), updatedAt: Date.now() }); S.inCart[key] = { merged: true }; }
      else { const ref = col.doc(); await ref.set({ listId, text: x.name, ...window.shopNew(r.title, x.qty), done: false, addedAt: Date.now(), addedBy: Cloud.state.user?.displayName || Cloud.state.user?.email || '', ...(x.stock && !isGiven(x.name) ? { stock: true } : {}) }); S.inCart[key] = { ref }; }
      toast(L(`${i.name} på inköpslistan`, `${i.name} on the shopping list`), 2500);
    }
  } catch (e) { S.inCart[key] = had; toast(L('Kunde inte uppdatera inköpslistan: ', 'Could not update the shopping list: ') + (e.message || e)); }
  keepScroll(renderStage);
}
// Varor som souschefen lagt på inköpslistan från chatten
async function chatToShop(items, msg) {
  if (!window.Cloud?.active() || !Cloud.state.fid) { msg.text = (msg.text || '') + '\n\n' + L('*(Inköpslistan kräver familjekontot – Inställningar → Konto och familj.)*', '*(The shopping list needs the family account – Settings → Account and family.)*'); saveChat(); renderChat(true); return; }
  try {
    const listId = await groceryListId(), col = famCol('items'), open = {}, src = S.current.recipe?.title || '';
    (await col.where('listId', '==', listId).get()).forEach(d => { const v = d.data(); if (!v.done) open[fold(v.text)] = { ref: d.ref, ...v }; });
    const batch = Cloud.state.db.batch(), t0 = Date.now(), who = Cloud.state.user?.displayName || Cloud.state.user?.email || '';
    items.forEach((x, k) => { const ex = open[fold(x.name)];
      if (ex) batch.update(ex.ref, { ...window.shopMerge(ex, src, x.qty), updatedAt: t0 });
      else batch.set(col.doc(), { listId, text: x.name, ...window.shopNew(src, x.qty), done: false, addedAt: t0 + k, addedBy: who }); });
    await batch.commit();
    msg.shopped = items.map(x => x.qty ? `${x.name} (${x.qty})` : x.name);
    if (S.current.recipe) { S.inCart = S.inCart || {}; S.current.recipe.ingredients.forEach(i => { if (items.some(x => fold(x.name) === fold(i.name))) S.inCart[cartKey(S.current.recipe, i)] = { merged: true }; }); if (S.route.view === 'recipe') keepScroll(renderStage); }
    saveChat(); renderChat(true);
  } catch (e) { toast(L('Kunde inte lägga till på inköpslistan: ', 'Could not add to the shopping list: ') + (e.message || e)); }
}
async function addToShop() {
  const sh = S.shop, r = S.current.recipe; if (!sh?.lists || sh.busy || !r) return;
  const rows = shopRows(r, portionsFor(r) / (r.servings || 4)).filter(x => sh.sel[x.id]);
  if (!rows.length) return;
  sh.busy = true; keepScroll(renderStage);
  try {
    const col = famCol('items'), existing = {};
    (await col.where('listId', '==', sh.listId).get()).forEach(d => { const x = d.data(); if (!x.done) existing[fold(x.text)] = { ref: d.ref, ...x }; });
    const batch = Cloud.state.db.batch(), who = Cloud.state.user?.displayName || Cloud.state.user?.email || '', now0 = Date.now();
    let merged = 0;
    rows.forEach((x, k) => {
      const ex = existing[fold(x.name)];
      if (ex) { merged++; batch.update(ex.ref, { ...window.shopMerge(ex, r.title, x.qty), updatedAt: now0 }); }
      else batch.set(col.doc(), { listId: sh.listId, text: x.name, ...window.shopNew(r.title, x.qty), done: false, addedAt: now0 + k, addedBy: who, ...(x.stock && !isGiven(x.name) ? { stock: true } : {}) });
    });
    await batch.commit();
    LS.set('fk.shopList', sh.listId);
    const ln = sh.lists.find(l => l.id === sh.listId)?.name || '';
    S.shop = null; keepScroll(renderStage);
    toast(L(`${rows.length} ${rows.length === 1 ? 'vara' : 'varor'} i ${ln}${merged ? ` (${merged} ihopslagna)` : ''}`, `${rows.length} ${rows.length === 1 ? 'item' : 'items'} added to ${ln}${merged ? ` (${merged} merged)` : ''}`), 3500);
  } catch (e) { sh.busy = false; sh.err = L('Kunde inte lägga till: ', 'Could not add: ') + (e.message || e); keepScroll(renderStage); }
}
/* ============ Lyssna: talad sammanfattning ============ */
// Text: souschefen skriver den i receptet (r.spoken) eller när man trycker. Röst: Googles AI-röst (Gemini TTS) som standard,
// med enhetens röst som reserv. Ljudet sparas per enhet i IndexedDB så samma sammanfattning inte genereras två gånger.
const TTS_VOICES = [['Sulafat', 'Varm'], ['Achird', 'Vänlig'], ['Vindemiatrix', 'Mjuk'], ['Kore', 'Tydlig'], ['Charon', 'Informativ'], ['Puck', 'Glad']];
const EN_VOICE_DESC = { Varm: 'Warm', Vänlig: 'Friendly', Mjuk: 'Gentle', Tydlig: 'Firm', Informativ: 'Informative', Glad: 'Upbeat' };
const voiceMode = () => S.settings.voice === 'device' || S.settings.provider === 'claude' || !('Audio' in window) ? 'device' : 'ai';
const aiVoice = () => TTS_VOICES.some(v => v[0] === S.settings.aiVoice) ? S.settings.aiVoice : TTS_VOICES[0][0];
const SILENT_WAV = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
const audioDB = (() => {
  let p;
  const open = () => p || (p = new Promise((ok, bad) => { const r = indexedDB.open('souschefen', 1); r.onupgradeneeded = () => r.result.createObjectStore('audio'); r.onsuccess = () => ok(r.result); r.onerror = () => bad(r.error); }));
  return {
    get: async k => { try { const db = await open(); return await new Promise(ok => { const q = db.transaction('audio').objectStore('audio').get(k); q.onsuccess = () => ok(q.result || null); q.onerror = () => ok(null); }); } catch { return null; } },
    set: async (k, v) => { try { const db = await open(); db.transaction('audio', 'readwrite').objectStore('audio').put(v, k); } catch { /* privat läge */ } },
  };
})();
const strHash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
function pcmToWav(pcm, rate = 24000) {
  const h = new DataView(new ArrayBuffer(44)), w = (o, s) => [...s].forEach((c, i) => h.setUint8(o + i, c.charCodeAt(0)));
  w(0, 'RIFF'); h.setUint32(4, 36 + pcm.length, true); w(8, 'WAVE'); w(12, 'fmt '); h.setUint32(16, 16, true); h.setUint16(20, 1, true); h.setUint16(22, 1, true);
  h.setUint32(24, rate, true); h.setUint32(28, rate * 2, true); h.setUint16(32, 2, true); h.setUint16(34, 16, true); w(36, 'data'); h.setUint32(40, pcm.length, true);
  return new Blob([h.buffer, pcm], { type: 'audio/wav' });
}
const b64bytes = b => Uint8Array.from(atob(b), c => c.charCodeAt(0));
function audioFrom(data, mime) {
  const bytes = b64bytes(data), m = String(mime || '').toLowerCase();
  if (/wav|riff/.test(m) || (bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46)) return new Blob([bytes], { type: 'audio/wav' });
  if (/mpeg|mp3|ogg|opus|aac|mp4/.test(m)) return new Blob([bytes], { type: m.split(';')[0] });
  return pcmToWav(bytes, +(m.match(/rate=(\d+)/) || [])[1] || 24000);   // audio/l16 eller pcm
}
// Gemini TTS: Interactions-API:t (gemini-3.8-flash-tts, stöder svenska); äldre generateContent-formatet som reserv
const ttsPending = {};
function ttsAudio(text, voice) {
  const k = `${voice}|${strHash(text)}`;
  if (!ttsPending[k]) ttsPending[k] = ttsAudioRaw(text, voice).finally(() => { delete ttsPending[k]; });
  return ttsPending[k];
}
// Skapa rösten i bakgrunden när ett recept med sammanfattning visas, så Lyssna startar direkt.
// Görs bara med Googles röst, och slutar försöka resten av sessionen om rösten inte fungerar med nyckeln.
function prefetchVoice() {
  clearTimeout(prefetchVoice._t);
  prefetchVoice._t = setTimeout(() => {
    const r = S.current.recipe;
    if (S.route.view !== 'recipe' || !r || S.ttsFailed || voiceMode() !== 'ai' || S.busy) return;
    if (!r.spoken || r.spoken.sig !== spokenSig(r)) return;
    const key = `${aiVoice()}|${strHash(r.spoken.text)}`;
    if ((S.ttsDone ||= new Set()).has(key)) return;
    S.ttsDone.add(key);
    ttsAudio(r.spoken.text, aiVoice()).catch(e => { S.ttsFailed = e.message || String(e); S.ttsDone.delete(key); console.warn('Förhämtning av röst', e); });
  }, 1200);
}
async function ttsAudioRaw(text, voice) {
  const key = ((window.Cloud?.active() && Cloud.geminiKey()) || S.settings.geminiKey || '').trim();
  if (!key) throw new Error(L('ingen Gemini-nyckel', 'no Gemini key'));
  const cacheKey = `tts1|${voice}|${strHash(text)}`;
  const cached = await audioDB.get(cacheKey); if (cached) return cached;
  const base = 'https://generativelanguage.googleapis.com/v1beta/', hdr = { 'Content-Type': 'application/json', 'x-goog-api-key': key };
  const tries = [
    () => fetch(base + 'interactions', { method: 'POST', headers: hdr, body: JSON.stringify({ model: 'gemini-3.8-flash-tts', input: [{ type: 'user_input', content: [{ type: 'text', text }] }], response_format: { type: 'audio' }, generation_config: { speech_config: [{ voice }] } }) }),
    () => fetch(base + 'models/gemini-3.1-flash-tts-preview:generateContent', { method: 'POST', headers: hdr, body: JSON.stringify({ contents: [{ parts: [{ text }] }], generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } } } }) }),
  ];
  let lastErr = '';
  for (const t of tries) {
    let res; try { res = await t(); } catch { throw new Error(L('kunde inte nå Google', 'could not reach Google')); }
    if (!res.ok) {
      const j = await res.json().catch(() => ({})), msg = j.error?.message || String(res.status);
      console.warn('TTS', res.status, msg);
      lastErr = res.status === 429 ? L('gratiskvoten för röst är slut eller ingår inte i er nyckel', 'the free voice quota is used up or not included in your key') : /billing|paid|free tier/i.test(msg) ? L('rösten kräver betalkonto hos Google', 'the voice requires a paid Google account') : msg;
      if (/api key/i.test(msg)) break;
      continue;
    }
    const j = await res.json();
    // Leta upp ljuddatan oavsett svarsformat (steps[].content[].data eller candidates[].content.parts[].inlineData)
    let found = null;
    const walk = o => { if (found || !o || typeof o !== 'object') return; const d = o.inlineData || o.inline_data; if (d?.data) { found = { data: d.data, mime: d.mimeType || d.mime_type }; return; }
      if (typeof o.data === 'string' && o.data.length > 200) { found = { data: o.data, mime: o.mime_type || o.mimeType || o.type }; return; } Object.values(o).forEach(walk); };
    walk(j);
    if (!found) { lastErr = L('svaret innehöll inget ljud', 'the answer contained no audio'); continue; }
    const blob = audioFrom(found.data, found.mime);
    audioDB.set(cacheKey, blob);
    return blob;
  }
  throw new Error(lastErr || L('okänt fel', 'unknown error'));
}
function voiceSettings() {
  const mode = voiceMode(), vs = deviceVoices();
  return `<p class="hint ss-lead">${L('Rösten som läser upp receptets sammanfattning när du trycker på Lyssna. Gäller den här enheten.', 'The voice that reads the recipe summary when you tap Listen. Applies to this device.')}</p>
    <div class="field"><label>${L('Röst', 'Voice')}</label><div class="seg" role="group">
      <button type="button" data-voicemode="ai" aria-pressed="${mode === 'ai'}" ${S.settings.provider === 'claude' ? 'disabled' : ''}>${L('Googles AI-röst', 'Google AI voice')}</button>
      <button type="button" data-voicemode="device" aria-pressed="${mode === 'device'}">${L('Enhetens röst', 'Device voice')}</button></div>
      <span class="hint">${mode === 'ai' ? L('Naturlig röst från Gemini. Fungerar den inte med er nyckel används enhetens röst.', 'Natural voice from Gemini. If it does not work with your key, the device voice is used.') : L('Gratis och fungerar utan nät. På iPhone låter den bäst om du laddar ner en förbättrad svensk röst: Inställningar → Hjälpmedel → Uppläst innehåll → Röster → Svenska.', 'Free and works offline. On iPhone it sounds best if you download an enhanced voice: Settings → Accessibility → Spoken Content → Voices.')}</span></div>
    ${mode === 'ai' ? `<div class="field"><label for="aiVoice">${L('Googles röst', 'Google voice')}</label><select id="aiVoice" data-setsel="aiVoice">${TTS_VOICES.map(([k, d]) => `<option value="${k}"${aiVoice() === k ? ' selected' : ''}>${k} – ${L(d, EN_VOICE_DESC[d])}</option>`).join('')}</select></div>`
      : `<div class="field"><label for="deviceVoice">${L('Enhetens röst', 'Device voice')}</label><select id="deviceVoice" data-setsel="deviceVoice"><option value="">${L('Automatiskt – bästa tillgängliga', 'Automatic – best available')}</option>${vs.map(v => `<option value="${esc(v.name)}"${S.settings.deviceVoice === v.name ? ' selected' : ''}>${esc(v.name)}</option>`).join('')}</select>
        ${!vs.length ? `<span class="hint">${L('Inga röster hittades för språket på den här enheten.', 'No voices found for the language on this device.')}</span>` : ''}</div>`}
    <button class="ghost" data-voicetest>▶ ${L('Testa rösten', 'Test the voice')}</button>
    <div id="speechBar" class="speech-bar" ${S.speech && !S.speech.title ? '' : 'hidden'}>${S.speech && !S.speech.title ? speechBarHtml() : ''}</div>`;
}
const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
function speechBarHtml() {
  const sp = S.speech; if (!sp) return '';
  const label = sp.state === 'loading' ? (sp.step === 'voice' ? L('Skapar rösten…', 'Creating the voice…') : L('Souschefen skriver sammanfattningen…', 'The sous-chef is writing the summary…'))
    : sp.state === 'paused' ? L('Pausad', 'Paused') : L('Läser upp', 'Reading aloud');
  const prog = sp.mode === 'ai' && sp.dur ? `${mmss(sp.pos || 0)} / ${mmss(sp.dur)}` : sp.total ? `${sp.idx + 1}/${sp.total}` : '';
  return `<span class="sb-label">${sp.state === 'playing' ? '<span class="sb-wave" aria-hidden="true"><i></i><i></i><i></i></span>' : ''}${label}${prog ? ` <span class="muted">${prog}</span>` : ''}</span>
    ${sp.state !== 'loading' ? `<button class="ghost small" data-speechpause>${sp.state === 'paused' ? L('▶ Fortsätt', '▶ Resume') : L('⏸ Paus', '⏸ Pause')}</button>` : ''}
    <button class="ghost small" data-speechstop>${L('■ Stopp', '■ Stop')}</button>`;
}
const ICON_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5Z" fill="currentColor"/></svg>';
const ICON_PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/></svg>';
function listenCardHtml() {
  const sp = S.speech && S.speech.title ? S.speech : null;
  if (!sp) return `<button type="button" class="listen-btn listen-idle" data-listen aria-label="${L('Lyssna på receptet (ungefär en minut)', 'Listen to the recipe (about a minute)')}" title="${L('Lyssna på receptet', 'Listen to the recipe')}">${ICON_PLAY}</button>`;
  const pct = sp.mode === 'ai' && sp.dur ? Math.min(100, (sp.pos || 0) / sp.dur * 100) : sp.total ? (sp.idx / sp.total) * 100 : 0;
  const status = sp.state === 'loading' ? (sp.step === 'voice' ? L('Förbereder rösten…', 'Preparing the voice…') : L('Souschefen skriver sammanfattningen…', 'The sous-chef is writing the summary…'))
    : sp.state === 'paused' ? L('Pausad', 'Paused') : L('Läser upp', 'Reading aloud');
  const time = sp.mode === 'ai' && sp.dur ? `${mmss(sp.pos || 0)} / ${mmss(sp.dur)}` : '';
  return `<button type="button" class="listen-btn" ${sp.state === 'loading' ? 'disabled aria-busy="true"' : 'data-speechpause'} aria-label="${sp.state === 'playing' ? L('Pausa', 'Pause') : L('Spela', 'Play')}">${sp.state === 'loading' ? '<span class="listen-spin" aria-hidden="true"></span>' : sp.state === 'playing' ? ICON_PAUSE : ICON_PLAY}</button>
    <span class="listen-txt" aria-live="polite"><span class="sr-only">${status}</span><span class="listen-prog" aria-hidden="true"><i style="width:${pct.toFixed(1)}%"></i></span>${time ? `<span class="listen-time">${time}</span>` : ''}</span>
    <button type="button" class="icon-btn listen-stop" data-speechstop aria-label="${L('Stoppa uppläsningen', 'Stop reading')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>`;
}
function updateSpeechBar() {
  const card = $('#listenCard');
  if (card) { card.innerHTML = listenCardHtml(); card.classList.toggle('active', !!(S.speech && S.speech.title)); } const el = $('#speechBar'); if (!el) return; el.hidden = !S.speech; el.innerHTML = speechBarHtml(); const b = $('[data-listen]'); if (b) b.setAttribute('aria-pressed', String(!!S.speech)); }
// Enhetens röst: bästa svenska (eller engelska) rösten – Premium/Förbättrad före kompakta
function deviceVoices() { const want = L('sv', 'en'); try { return speechSynthesis.getVoices().filter(v => v.lang && v.lang.toLowerCase().replace('_', '-').startsWith(want)); } catch { return []; } }
function pickVoice() {
  const vs = deviceVoices();
  const chosen = S.settings.deviceVoice && vs.find(v => v.name === S.settings.deviceVoice); if (chosen) return chosen;
  const score = v => (/premium/i.test(v.name) ? 40 : 0) + (/enhanced|förbättrad|neural|natural/i.test(v.name) ? 30 : 0) + (/google/i.test(v.name) ? 15 : 0) + (/alva|klara|oskar/i.test(v.name) ? 5 : 0) + (v.localService ? 2 : 0);
  return vs.slice().sort((a, b) => score(b) - score(a))[0] || null;
}
function audioEl() {
  if (!S.audio) {
    const a = S.audio = new Audio(); a.preload = 'auto';
    a.addEventListener('timeupdate', () => { const sp = S.speech; if (!sp || sp.mode !== 'ai' || a.src === SILENT_WAV) return;
      if (sp.title && (S.route.view !== 'recipe' || S.current.recipe?.title !== sp.title)) { stopSpeech(); return; }
      sp.pos = a.currentTime; sp.dur = isFinite(a.duration) ? a.duration : sp.dur; const now = Date.now(); if (!sp._t || now - sp._t > 500) { sp._t = now; updateSpeechBar(); } });
    a.addEventListener('ended', () => { if (S.speech?.mode === 'ai' && a.src !== SILENT_WAV) stopSpeech(); });
  }
  return S.audio;
}
function stopSpeech() {
  S.speech = null;
  try { speechSynthesis.cancel(); } catch { }
  if (S.audio) { try { S.audio.pause(); } catch { } }
  updateSpeechBar();
}
async function spokenText(r) {
  if (r.spoken && r.spoken.sig === spokenSig(r)) return r.spoken.text;
  const f = portionsFor(r) / (r.servings || 4);
  const brief = { title: r.title, time: r.time, activeTime: r.activeTime, ahead: r.ahead, overview: r.overview, servings: portionsFor(r),
    ingredients: r.ingredients.map(i => i.name), steps: r.steps.map(x => (x.title ? x.title + ': ' : '') + scaleStepText(x.text, f)), tips: r.tips, troubleshoot: (r.troubleshoot || []).slice(0, 2) };
  const o = await geminiJSON(`Skriv en talad genomgång av receptet nedan, för uppläsning med en röst. Lyssnaren ska få en helhetsbild av hur arbetet går till utan att läsa receptet.
Längd: 90–150 ord, under en minut.
Gå rakt på sak: nämn INTE rättens namn och beskriv eller sälj inte rätten (inga omdömen som "krämig", "god", "klassiker", ingen hälsning eller avrundning) – lyssnaren vet redan vad den lagar. Börja direkt med upplägget: total tid och det som måste göras i förväg. Sedan huvudmomenten i ordning med det som avgör resultatet (värme, tider, klartecken), och vad som kan göras parallellt. Avsluta med 1–2 tips som påverkar resultatet.
Stil: som en erfaren kock som går igenom planen med en kollega. Korta meningar. Inga listor, rubriker, parenteser, emojis eller förkortningar – skriv "matskedar", "grader", "minuter". Tal i siffror går bra.
Språk: ${L('svenska', 'English')}.
Recept: ${JSON.stringify(brief)}
Svara ENDAST med JSON: {"text": "..."}`);
  const text = String(o.text || '').trim();
  if (!text) throw new Error(L('Souschefen gav ingen sammanfattning.', 'The sous-chef returned no summary.'));
  if (S.current.recipe === r) {
    r.spoken = { text, sig: spokenSig(r) };
    const sv = S.current.recipeSavedId && S.data.recipes.find(x => x.id === S.current.recipeSavedId);
    if (sv) { sv.spoken = r.spoken; touch(sv); saveData(); }
    saveCurrent();
  }
  return text;
}
// Spelar en text med vald röst. title = receptet som läses (null för provlyssning i inställningarna).
async function speakText(text, title) {
  const sp = S.speech;
  if (voiceMode() === 'ai' && !(S.ttsFailed && title)) {
    sp.step = 'voice'; updateSpeechBar();
    try {
      const blob = await ttsAudio(text, aiVoice());
      if (S.speech !== sp) return;
      const a = audioEl(); if (sp.url) URL.revokeObjectURL(sp.url);
      sp.url = URL.createObjectURL(blob); a.src = sp.url;
      Object.assign(sp, { mode: 'ai', state: 'playing', pos: 0, dur: 0 }); updateSpeechBar();
      await a.play();
      return;
    } catch (e) {
      if (S.speech !== sp) return;
      console.warn('AI-röst', e); S.ttsFailed = e.message || String(e);
      if (!S.ttsWarned) { S.ttsWarned = true; toast(L(`Googles röst gick inte att använda (${e.message}). Läser med enhetens röst.`, `Google's voice could not be used (${e.message}). Using the device voice.`), 6000); }
    }
  }
  if (S.ttsFailed && !S.ttsWarned && voiceMode() === 'ai') { S.ttsWarned = true; toast(L(`Googles röst gick inte att använda (${S.ttsFailed}). Läser med enhetens röst.`, `Google's voice could not be used (${S.ttsFailed}). Using the device voice.`), 6000); }
  const parts = text.replace(/\s+/g, ' ').match(/[^.!?]+[.!?]+["”»]?|[^.!?]+$/g)?.map(x => x.trim()).filter(Boolean) || [text];
  Object.assign(sp, { mode: 'device', state: 'playing', idx: 0, total: parts.length, parts, voice: pickVoice() }); updateSpeechBar();
  speakPart();
}
async function listen() {
  const r = S.current.recipe; if (!r) return;
  if (S.speech) { stopSpeech(); return; }
  S.speech = { state: 'loading', step: 'text', idx: 0, total: 0, title: r.title }; updateSpeechBar();
  unlockAudio();
  let text;
  try { text = await spokenText(r); } catch (e) { stopSpeech(); toast(e.message || String(e), 4500); return; }
  if (!S.speech || S.speech.title !== r.title) return;   // stoppad eller nytt recept under tiden
  speakText(text, r.title);
}
// iOS spelar bara upp ljud som startas direkt av ett tryck – lås upp båda vägarna medan texten och rösten tas fram
function unlockAudio() {
  try { if (voiceMode() === 'ai') { const a = audioEl(); a.src = SILENT_WAV; a.play().catch(() => {}); } } catch { }
  try { speechSynthesis.cancel(); speechSynthesis.speak(new SpeechSynthesisUtterance('')); } catch { }
}
async function testVoice() {
  if (S.speech) stopSpeech();
  S.speech = { state: 'loading', step: 'voice', idx: 0, total: 0, title: null }; updateSpeechBar();
  unlockAudio();
  speakText(L('Hej! Så här låter jag när jag berättar om ett recept. Först förbereder vi grönsakerna, sedan tar det ungefär tjugo minuter i ugnen.', 'Hi! This is how I sound when I tell you about a recipe. First we prepare the vegetables, then it takes about twenty minutes in the oven.'), null);
}
function speakPart() {
  const sp = S.speech; if (!sp || sp.state !== 'playing' || sp.mode !== 'device') return;
  if (sp.idx >= sp.parts.length || (sp.title && (S.route.view !== 'recipe' || S.current.recipe?.title !== sp.title))) { stopSpeech(); return; }
  const u = new SpeechSynthesisUtterance(sp.parts[sp.idx]);
  u.lang = L('sv-SE', 'en-GB'); if (sp.voice) u.voice = sp.voice; u.rate = 0.97;
  u.onend = () => { if (S.speech !== sp || sp.state !== 'playing') return; sp.idx++; updateSpeechBar(); speakPart(); };
  u.onerror = e => { if (e.error === 'interrupted' || e.error === 'canceled') return; stopSpeech(); toast(L('Uppläsningen avbröts.', 'Reading was interrupted.')); };
  speechSynthesis.speak(u);
}
// Paus. Enhetens röst: avbryt meningen och börja om på den (pause()/resume() är opålitligt i flera webbläsare).
function toggleSpeechPause() {
  const sp = S.speech; if (!sp || sp.state === 'loading') return;
  if (sp.mode === 'ai') { const a = audioEl(); if (sp.state === 'playing') { sp.state = 'paused'; a.pause(); } else { sp.state = 'playing'; a.play().catch(() => {}); } }
  else if (sp.state === 'playing') { sp.state = 'paused'; speechSynthesis.cancel(); }
  else { sp.state = 'playing'; speakPart(); }
  updateSpeechBar();
}
if ('speechSynthesis' in window) { try { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => { if (S.route?.view === 'settings' && S.openSecs?.has('voice')) keepScroll(renderStage); }; } catch { } }
const fmtMin = m => m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}` : `${m} min`;
function notesBox(saved) {
  return `<div class="notes-box">
    <div class="notes-head"><h3>${L(`Våra anteckningar`, `Our notes`)}</h3><button class="ghost small" data-cooked>✓ ${L('Vi lagade den idag', 'We cooked it today')}</button></div>
    <div class="row" style="margin-bottom:8px"><span class="muted">${L('Betyg', 'Rating')}</span><span class="stars" role="radiogroup" aria-label="${L('Betyg', 'Rating')}">${[1, 2, 3, 4, 5].map(n => `<button role="radio" aria-checked="${saved.rating === n}" aria-label="${L(`${n} av 5`, `${n} of 5`)}" class="${saved.rating >= n ? 'on' : ''}" data-rate="${n}">★</button>`).join('')}</span></div>
    <textarea id="notes" placeholder="${L('Vad blev bra, vad gör vi annorlunda nästa gång? Souschefen läser det här.', 'What went well, what would you change next time? The sous-chef reads this.')}">${esc(saved.notes || '')}</textarea>
    ${saved.cooked?.length ? `<div class="cooked-log">${L(`Lagad ${saved.cooked.length} ${saved.cooked.length === 1 ? 'gång' : 'gånger'}, senast`, `Cooked ${saved.cooked.length} ${saved.cooked.length === 1 ? 'time' : 'times'}, last on`)} ${new Date(saved.cooked[saved.cooked.length - 1]).toLocaleDateString(LOCALE())}</div>` : ''}
    <div class="row" style="margin-top:12px"><button class="ghost small danger" data-delete>${L('Ta bort ur kokboken', 'Remove from cookbook')}</button></div>
  </div>`;
}

const FLAG_WORDS = [
  [/svensk|sverige|swed|nordi|skandinav|scandinav/i, 'SE'], [/fransk|frankrike|french|france|proven/i, 'FR'], [/italien|ital/i, 'IT'], [/spansk|spanien|spanish|spain|katalan|catalan/i, 'ES'],
  [/grek|greek|greece/i, 'GR'], [/liban|leban|levant/i, 'LB'], [/turk/i, 'TR'], [/indisk|indien|indian|india/i, 'IN'], [/thai/i, 'TH'], [/malays|nyonya|peranakan/i, 'MY'],
  [/singapor/i, 'SG'], [/vietnam/i, 'VN'], [/kines|kina|chinese|china|sichuan|kanton|canton/i, 'CN'], [/korea/i, 'KR'], [/japan/i, 'JP'],
  [/amerikan|american|usa|texas|cajun|southern/i, 'US'], [/mexik|mexic|tex-mex/i, 'MX'], [/peru/i, 'PE'], [/argentin/i, 'AR'], [/brasil|brazil/i, 'BR'],
  [/marock|morocc|nordafrik|north afric/i, 'MA'], [/britt|brit|engelsk|english|england/i, 'GB'], [/tysk|german/i, 'DE'], [/indones/i, 'ID'], [/filippin|filipin|philippin/i, 'PH'],
  [/jamaica|karib/i, 'JM'], [/etiop/i, 'ET'], [/portug/i, 'PT'], [/ungern|ungersk/i, 'HU'], [/polsk|polen/i, 'PL'], [/israel/i, 'IL'], [/persisk|iran/i, 'IR'],
];
function countryCodes(x) {
  let c = Array.isArray(x.countries) ? x.countries.map(v => String(v).trim().toUpperCase()).filter(v => /^[A-Z]{2}$/.test(v)) : [];
  if (!c.length && x.origin) c = FLAG_WORDS.filter(([re]) => re.test(x.origin)).map(([, cc]) => cc);
  return [...new Set(c)].slice(0, 3);
}
function flags(x) {
  // Bilder i stället för emoji – Windows visar inte flagg-emoji
  return countryCodes(x).map(cc => `<img class="flag" src="https://flagcdn.com/w40/${cc.toLowerCase()}.png" alt="${cc}" title="${cc}" width="22" height="16" loading="lazy">`).join('');
}
// Hälsogradering mot familjens hälsomål: bra / neutral / mindre bra (äldre recept: kort sammanfattning)
const HEALTH_TXT = { bra: ['Bra för hälsomålet', 'Good for the health goal'], neutral: ['Neutral för hälsomålet', 'Neutral for the health goal'], 'mindre bra': ['Mindre bra för hälsomålet', 'Less good for the health goal'] };
const healthText = k => L(...(HEALTH_TXT[k] || HEALTH_TXT.neutral));
function healthChip(r) {
  const h = r.health; if (!h) return '';
  if (h.rating) return `<button type="button" class="r-health h-${h.rating.replace(' ', '-')}" data-healthwhy aria-expanded="${!!S.healthOpen}" title="${esc(h.why || '')}"><i></i>${esc(healthText(h.rating))}</button>`;
  return h.summary && h.summary.length <= 90 ? `<span class="r-health-old">${esc(h.summary)}</span>` : '';
}
function healthLabel() {
  const who = (S.data.prefs.healthWho || '').trim();
  return who ? L(`${who}s val`, `${who}'s choice`) : L('Nyttigare', 'Healthier');
}
function bookRow(r) {
  return `<button class="book-row" data-open="${esc(r.id)}">
    <h3><span class="origin">${flags(r)}</span>${esc(r.title)}</h3>
    <span class="rt" aria-label="${r.rating ? r.rating + L(' av 5', ' of 5') : L('Inget betyg', 'No rating')}">${r.rating ? '★'.repeat(r.rating) : ''}</span>
    <span class="sub">${esc([r.origin, r.time, r.cooked?.length ? L(`lagad ${r.cooked.length} ggr`, `cooked ${r.cooked.length}×`) : L('inte lagad än', 'not cooked yet')].filter(Boolean).join(', '))}</span>
    ${r.notes ? `<span class="note-snip">${esc(r.notes.slice(0, 140))}${r.notes.length > 140 ? '…' : ''}</span>` : ''}
  </button>`;
}
function syncNote() {
  if (window.Cloud?.configured()) return '';  // familjekontot synkar allt
  if (!S.settings.ghToken) return `<div class="sync-note">${L('Historiken finns bara på den här enheten.', 'The history is only on this device.')} <button class="linkish" data-go="settings">${L('Slå på delning', 'Turn on sharing')}</button> ${L('för att fortsätta på en annan enhet.', 'to continue on another device.')}</div>`;
  if (/misslyckades|Fel token/.test(S.sync.state || '')) return `<div class="sync-note err">${L('Delningen fungerar inte just nu', 'Sharing is not working right now')} (${esc(tv(S.sync.state))}${$('#sync')?.title ? ': ' + esc($('#sync').title) : ''}). <button class="linkish" data-go="settings">${L('Kontrollera kopplingen', 'Check the connection')}</button></div>`;
  return '';
}
function histDate(h) { return new Date(h.viewedAt).toLocaleDateString(LOCALE(), { weekday: 'short', day: 'numeric', month: 'short' }); }
function histSaved(h) { return h.savedId && S.data.recipes.some(x => x.id === h.savedId); }
function histRow(h) {
  return `<button class="book-row" data-hist="${h.id}">
    <h3><span class="origin">${flags(h.recipe)}</span>${esc(h.recipe.title)}</h3>
    <span class="rt">${histSaved(h) ? `<span class="saved-badge">${L('I kokboken', 'In cookbook')}</span>` : ''}</span>
    <span class="sub">${esc([histDate(h), h.recipe.origin, h.recipe.time].filter(Boolean).join(' · '))}${h.recipe.source ? ' · ' + esc((() => { try { return new URL(h.recipe.source).hostname.replace(/^www\./, ''); } catch { return ''; } })()) : ''}</span>
  </button>`;
}
function viewBook() {
  const tab = S.bookTab || 'saved';
  const hist = S.data.history || [];
  const tabs = `<div class="book-tabs" role="tablist">
    <button role="tab" aria-selected="${tab === 'saved'}" data-booktab="saved">${L('Sparade', 'Saved')} <span>${S.data.recipes.length}</span></button>
    <button role="tab" aria-selected="${tab === 'hist'}" data-booktab="hist">${L('Senaste', 'Recent')} <span>${hist.length}</span></button></div>`;
  if (tab === 'hist') {
    const q = S.bookQuery.toLowerCase();
    const list = q ? hist.filter(h => [h.recipe.title, h.recipe.origin, ...(h.recipe.ingredients || []).map(i => i.name)].join(' ').toLowerCase().includes(q)) : hist;
    return `<section>
    <div class="book-head"><h1>${L('Kokboken', 'Cookbook')}</h1>
      <input class="search" id="bookSearch" type="search" placeholder="${L('Sök bland senaste recepten', 'Search recent recipes')}" value="${esc(S.bookQuery)}" aria-label="${L('Sök bland senaste recepten', 'Search recent recipes')}"></div>
    ${tabs}
    <p class="muted" style="margin:0 0 12px">${L(`Alla recept ni tittat på de senaste veckorna, även de som inte är sparade.`, `All recipes you have viewed in the last few weeks, including unsaved ones.`)}</p>
    ${syncNote()}
    ${hist.length === 0 ? `<div class="empty"><h2>${L('Ingen historik än', 'No history yet')}</h2><p>${L('Recept ni öppnar hamnar här automatiskt.', 'Recipes you open end up here automatically.')}</p><button class="btn" data-go="home">${L('Till start', 'To start')}</button></div>`
      : list.length ? `<div class="book-list">${list.map(histRow).join('')}</div>` : `<p class="muted">${L('Inget matchar.', 'No matches.')}</p>`}
  </section>`;
  }
  const q = S.bookQuery.toLowerCase();
  let list = S.data.recipes.slice();
  if (S.bookFilter === 'favoriter') list = list.filter(r => (r.rating || 0) >= 4);
  if (S.bookFilter === 'vardag') list = list.filter(r => String(r.tag).toLowerCase() !== 'helg');
  if (S.bookFilter === 'helg') list = list.filter(r => String(r.tag).toLowerCase() === 'helg');
  if (q) list = list.filter(r => [r.title, r.origin, r.notes, ...(r.ingredients || []).map(i => i.name)].join(' ').toLowerCase().includes(q));
  list.sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''));
  const f = (k, l) => `<button class="chip" aria-pressed="${S.bookFilter === k}" data-filter="${k}">${l}</button>`;
  return `<section>
    <div class="book-head"><h1>${L('Kokboken', 'Cookbook')}</h1>
      <input class="search" id="bookSearch" type="search" placeholder="${L('Sök rätt, råvara eller anteckning', 'Search dish, ingredient or note')}" value="${esc(S.bookQuery)}" aria-label="${L('Sök i kokboken', 'Search the cookbook')}"></div>
    ${tabs}
    <div class="filters">${f('alla', L('Alla', 'All'))}${f('favoriter', L('Favoriter', 'Favourites'))}${f('vardag', L('Vardag', 'Weekday'))}${f('helg', L('Helg', 'Weekend'))}</div>
    ${S.data.recipes.length === 0
      ? `<div class="empty"><h2>${L('Kokboken är tom', 'The cookbook is empty')}</h2><p>${L('Be souschefen om ett recept och tryck på <strong>Spara i kokboken</strong>. Betyg och anteckningar hjälper souschefen att lära sig vad ni gillar.', 'Ask the sous-chef for a recipe and tap <strong>Save to cookbook</strong>. Ratings and notes help the sous-chef learn what you like.')}</p><button class="btn" data-go="home">${L('Till start', 'To start')}</button></div>`
      : list.length ? `<div class="book-list">${list.map(bookRow).join('')}</div>` : `<p class="muted">${L('Inget i kokboken matchar.', 'Nothing in the cookbook matches.')}</p>`}
  </section>`;
}

/* Inställningarna: en lista med hopfällda sektioner. Varje rad visar vad som är valt. */
function secSummary(key) {
  const P = S.data.prefs, s = S.settings;
  const list = (a, none) => a.length ? a.map(tv).join(', ') : none;
  const lab = (opts, k) => k ? tv((opts.find(x => x[0] === k) || [, ''])[1]) : '';
  switch (key) {
    case 'household': return L(`${P.portions} portioner`, `${P.portions} servings`) + (P.bigEaters ? L(', rejäla', ', generous') : '') + (P.allergies.trim() ? `. ${L('Allergier', 'Allergies')}: ${P.allergies.trim()}` : '');
    case 'days': return `${L('Vardag', 'Weekday')} ${timeLabel(P.weekdayTime)}, ${L('helg', 'weekend')} ${timeLabel(P.weekendTime)}`;
    case 'health': return P.healthNote.trim() ? (P.healthWho.trim() ? `${P.healthWho.trim()}: ` : '') + P.healthNote.trim() : L('Inget mål', 'No goal');
    case 'cuisines': return list(P.cuisines, L('Alla kök', 'All cuisines'));
    case 'equipment': return list([...P.equipment, ...P.customEquipment], L('Vanligt kök', 'Regular kitchen'));
    case 'pantry': { const n = pantryOf(P).length; return n ? L(`${n} basvaror`, `${n} staples`) : L('Tomt', 'Empty'); }
    case 'voice': return voiceMode() === 'ai' ? L(`Googles AI-röst, ${tv(TTS_VOICES.find(v => v[0] === aiVoice())[1]).toLowerCase()}`, `Google AI voice, ${EN_VOICE_DESC[TTS_VOICES.find(v => v[0] === aiVoice())[1]].toLowerCase()}`) : L('Enhetens röst', 'Device voice') + (S.settings.deviceVoice ? `, ${S.settings.deviceVoice}` : '');
    case 'drinks': return priceText(P).replace(/^./, c => c.toUpperCase()) + (P.drinkNA ? L(', alkoholfritt alternativ', ', alcohol-free option') : '') + (P.drinkWeekday ? L(', även vardag', ', weekdays too') : '') + (drinkArr(P, 'drinkLike').length ? ', ' + P.drinkLike.map(tv).join('/').toLowerCase() : '') + (drinkArr(P, 'drinkRange').length ? ', ' + P.drinkRange.map(tv).join('/').toLowerCase() : '') + (drinkArr(P, 'drinkPack').length === 1 ? ', ' + tv(P.drinkPack[0]).toLowerCase() : '') + (P.drinkEco ? L(', ekologiskt', ', organic') : '');
    case 'bread': { const b = [...P.breadLeaven.map(tv), lab(BREAD_OPT.proof, P.breadProof), lab(BREAD_OPT.knead, P.breadKnead), lab(BREAD_OPT.hydration, P.breadHydration), ...P.breadFlour.map(tv), ...P.breadBake.map(tv)].filter(Boolean);
      return b.length ? b.join(', ') : L('Efter receptet', 'Follow the recipe'); }
    case 'memory': { const n = S.data.memory.filter(m => !m.deleted).length;
      return n ? L(`${n} ${n === 1 ? 'sak' : 'saker'}`, `${n} ${n === 1 ? 'thing' : 'things'}`) : L('Inget ännu', 'Nothing yet'); }
    case 'account': {
      if (window.Cloud?.configured()) { const u = Cloud.state.user, k = Cloud.geminiKey(); return (u?.email || L('Inte inloggad', 'Not signed in')) + (k ? '' : L('. Ingen nyckel ännu', '. No key yet')); }
      return s[s.provider === 'claude' ? 'claudeKey' : 'geminiKey'] ? L('Nyckel sparad', 'Key saved') : L('Ingen nyckel ännu', 'No key yet'); }
    case 'advanced': return `${s.provider === 'claude' ? 'Claude' : 'Gemini'}, ${L('tema', 'theme')} ${({ auto: L('som enheten', 'match device'), light: L('ljust', 'light'), dark: L('mörkt', 'dark') })[s.theme] || ''}`;
  }
  return '';
}
function refreshSummaries() { document.querySelectorAll('[data-sum]').forEach(el => { el.textContent = secSummary(el.dataset.sum); }); }
function sec(key, title, body) {
  const open = (S.openSecs ||= new Set()).has(key);
  return `<details class="set-sec" data-sec="${key}"${open ? ' open' : ''}>
      <summary><span class="ss-title">${title}</span><span class="ss-sum" data-sum="${key}">${esc(secSummary(key))}</span></summary>
      <div class="ss-body">${body}</div></details>`;
}
function prefsSections() {
  const P = S.data.prefs;
  ['drinkLike', 'drinkPack', 'drinkRange'].forEach(k => drinkArr(P, k));
  const chip = (key, val, label = tv(val)) => `<button type="button" class="chip opt" data-ptoggle="${key}" data-val="${esc(val)}" aria-pressed="${P[key].includes(val)}">${esc(label)}</button>`;
  const seg = (key, opts) => `<div class="seg" role="group">${opts.map(([k, l]) => `<button type="button" data-pset="${key}" data-val="${k}" aria-pressed="${P[key] === k}">${k === 'lang' ? L('Eftermiddag', 'Afternoon') : tv(l)}</button>`).join('')}</div>`;
  const sel = (key, label, opts) => `<div class="field"><label for="${key}">${label}</label><select id="${key}" data-psel="${key}">${opts.map(([k, l]) => `<option value="${k}"${P[key] === k ? ' selected' : ''}>${esc(tv(l))}</option>`).join('')}</select></div>`;
  const groups = (gs, render) => gs.map(([g, list]) => `<div class="opt-group"><h3>${esc(tv(g))}</h3><div class="chips">${list.map(render).join('')}</div></div>`).join('');
  return [
    sec('household', L('Hushållet', 'Household'), `
      <div class="field"><label>${L('Portioner', 'Servings')}</label>
        <div class="row"><div class="stepper"><button type="button" data-portions="-1" aria-label="${L('Färre portioner', 'Fewer servings')}">−</button><output>${P.portions}</output><button type="button" data-portions="1" aria-label="${L('Fler portioner', 'More servings')}">+</button></div>
        <button type="button" class="chip opt" data-pbool="bigEaters" aria-pressed="${P.bigEaters}">${L('Vi äter mycket', 'We eat a lot')}</button></div></div>
      <div class="field"><label for="allergies">${L('Allergier och äter inte', 'Allergies and foods to avoid')}</label><input id="allergies" data-ptext="allergies" value="${esc(P.allergies)}" placeholder="${L('T.ex. nötter, koriander', 'E.g. nuts, coriander')}"><span class="hint">${L('Souschefen bryter aldrig mot det här.', 'The sous-chef never breaks this.')}</span></div>
      <div class="field"><label for="profile">${L('Om familjen', 'About the family')}</label><textarea id="profile" data-ptext="profile" rows="3" class="short">${esc(S.data.profile)}</textarea></div>`),
    sec('days', L('Vardag och helg', 'Weekdays and weekends'), `
      <div class="day-grid">
        <div><h3>${L('Vardag', 'Weekday')} <span class="muted">${L('mån–tor', 'Mon–Thu')}</span></h3>
          <div class="field"><label>${L('Tidsram', 'Time frame')}</label>${seg('weekdayTime', TIMES.slice(0, 3))}</div>
          <div class="field"><label for="dinnerWeekday">${L('Middag serveras', 'Dinner is served')}</label><input type="time" id="dinnerWeekday" data-ptext="dinnerWeekday" value="${esc(P.dinnerWeekday)}"></div></div>
        <div><h3>${L('Helg', 'Weekend')} <span class="muted">${L('fre–sön', 'Fri–Sun')}</span></h3>
          <div class="field"><label>${L('Tidsram', 'Time frame')}</label>${seg('weekendTime', TIMES.slice(3))}</div>
          <div class="field"><label for="dinnerWeekend">${L('Middag serveras', 'Dinner is served')}</label><input type="time" id="dinnerWeekend" data-ptext="dinnerWeekend" value="${esc(P.dinnerWeekend)}"></div>
          <button type="button" class="chip opt" data-pbool="weekendGear" aria-pressed="${P.weekendGear}">${L('Använd specialutrustning', 'Use special equipment')}</button></div>
      </div>`),
    sec('health', L('Hälsomål', 'Health goal'), `
      <div class="field"><label for="healthWho">${L('Gäller', 'Applies to')}</label><input id="healthWho" data-ptext="healthWho" value="${esc(P.healthWho)}" placeholder="${L('T.ex. Pappa, alla', 'E.g. Dad, everyone')}"></div>
      <div class="field"><label for="healthNote">${L('Målet med egna ord', 'The goal in your own words')}</label><textarea id="healthNote" data-ptext="healthNote" rows="3" class="short">${esc(P.healthNote)}</textarea></div>
      <button type="button" class="chip opt" data-pbool="healthyAlt" aria-pressed="${P.healthyAlt}">${L('Avsluta receptet med ett lättare alternativ', 'End the recipe with a lighter option')}</button>`),
    sec('cuisines', L('Favoritländer', 'Favourite countries'), groups(OPT.cuisines, ([cc, name]) => `<button type="button" class="chip opt flagchip" data-ptoggle="cuisines" data-val="${esc(name)}" aria-pressed="${P.cuisines.includes(name)}">${flags({ countries: [cc] })}${esc(tv(name))}</button>`)),
    sec('equipment', L('Specialutrustning', 'Special equipment'), `
      <p class="hint ss-lead">${L('Utöver spis, ugn, stekpannor, kastruller och stavmixer.', 'Beyond hob, oven, pans, saucepans and a stick blender.')}</p>
      ${groups(OPT.equipment, v => chip('equipment', v))}
      ${P.customEquipment.length ? `<div class="chips">${P.customEquipment.map(v => `<button type="button" class="chip opt" data-premove="${esc(v)}" aria-pressed="true" title="${L('Tryck för att ta bort', 'Tap to remove')}">${esc(v)} ×</button>`).join('')}</div>` : ''}
      <div class="add-row"><input id="equipNew" placeholder="${L('Lägg till egen, t.ex. Plancha', 'Add your own, e.g. Plancha')}" aria-label="${L('Egen utrustning', 'Your own equipment')}"><button class="ghost" data-equipadd>${L('Lägg till', 'Add')}</button></div>`),
    sec('pantry', L('Skafferiet', 'Pantry'), (() => {
      const have = pantryOf(P), MAX = 12, shown = S.pantryAll ? have : have.slice(0, MAX);
      return `
      <p class="hint ss-lead">${L('Det ni har hemma: basvaror som lök och morot, kryddor, såser och torrvaror. På vardagar bygger recepten på skafferiet. På helgen får de innehålla mer, och det ni saknar hamnar på inköpslistan. Skafferivaror ni bockar av i inköpslistan läggs till här automatiskt.', 'What you have at home: basics like onion and carrot, spices, sauces and dry goods. On weekdays recipes build on the pantry. At weekends they can include more, and what you lack goes on the shopping list. Pantry items you tick off in the shopping list are added here automatically.')}</p>
      <div class="row"><button class="btn" data-invopen>${P.pantryCatalog?.length ? L('Inventera skafferiet', 'Check the pantry') : L('Kom igång – bocka för det ni har', 'Get started – tick what you have')}</button></div>
      ${have.length ? `<h3 class="pantry-h">${L('Ni har', 'You have')} (${have.length})</h3><div class="chips compact">${shown.map(v => `<button type="button" class="chip rm" data-pantryrm="${esc(v)}" aria-label="${L(`Ta bort ${esc(v)}`, `Remove ${esc(v)}`)}">${esc(v)}</button>`).join('')}${have.length > MAX ? `<button type="button" class="chip more" data-pantrymore>${S.pantryAll ? L('Visa färre', 'Show fewer') : L(`+${have.length - MAX} till`, `+${have.length - MAX} more`)}</button>` : ''}</div>
        <p class="hint pantry-tip">${L('Tryck på en vara för att ta bort den.', 'Tap an item to remove it.')}</p>` : ''}`;
    })()),
    sec('drinks', L('Dryck', 'Drinks'), `
      <p class="hint ss-lead">${L('Souschefen föreslår vilken typ av dryck som passar till helgens recept, med länkar till Systembolagets sortiment.', 'The sous-chef suggests what kind of drink suits weekend recipes, with links to Systembolaget\'s range.')}</p>
      <div class="field"><label>${L('Pris per flaska (kr)', 'Price per bottle (SEK)')}</label>
        <div class="price-row"><input type="number" inputmode="numeric" min="0" step="10" id="drinkPriceFrom" data-ptext="drinkPriceFrom" value="${esc(P.drinkPriceFrom ?? '')}" placeholder="${L('Från', 'From')}" aria-label="${L('Från, kronor', 'From, SEK')}">
        <span aria-hidden="true">–</span>
        <input type="number" inputmode="numeric" min="0" step="10" id="drinkPriceTo" data-ptext="drinkPriceTo" value="${esc(P.drinkPriceTo ?? '')}" placeholder="${L('Till', 'To')}" aria-label="${L('Till, kronor', 'To, SEK')}"></div>
        <span class="hint">${L('Lämna en ruta tom för ingen gräns.', 'Leave a box empty for no limit.')}</span></div>
      <div class="chips"><button type="button" class="chip opt" data-pbool="drinkNA" aria-pressed="${P.drinkNA}">${L('Alltid ett alkoholfritt alternativ', 'Always an alcohol-free option')}</button>
        <button type="button" class="chip opt" data-pbool="drinkWeekday" aria-pressed="${P.drinkWeekday}">${L('Även på vardagar', 'On weekdays too')}</button></div>
      <div class="opt-group" style="margin-top:14px"><h3>${L('Vi dricker helst', 'We prefer')}</h3><div class="chips">${DRINK_KINDS.map(v => chip('drinkLike', v)).join('')}</div></div>
      <div class="field"><label for="drinkLikes">${L('Vi gillar', 'We like')}</label><input id="drinkLikes" data-ptext="drinkLikes" value="${esc(P.drinkLikes || '')}" placeholder="${L('T.ex. friskt och syrligt, Riesling, Piemonte, naturvin', 'E.g. fresh and crisp, Riesling, Piedmont, natural wine')}"></div>
      <div class="field"><label for="drinkAvoid">${L('Vi undviker', 'We avoid')}</label><input id="drinkAvoid" data-ptext="drinkAvoid" value="${esc(P.drinkAvoid || '')}" placeholder="${L('T.ex. strävt rött, tydlig ek, sött', 'E.g. tannic reds, heavy oak, sweet')}"></div>
      <div class="opt-group"><h3>${L('Sortiment', 'Range')}</h3><div class="chips">${Object.keys(DRINK_RANGES).map(v => chip('drinkRange', v)).join('')}</div><span class="hint">${L('Länkarna visar bara valda sortiment. Inget valt = allt.', 'Links show only the chosen ranges. None chosen = all.')}</span></div>
      <div class="opt-group"><h3>${L('Förpackning och märkning', 'Packaging and labels')}</h3><div class="chips">${Object.keys(DRINK_PACKS).map(v => chip('drinkPack', v)).join('')}
        <button type="button" class="chip opt" data-pbool="drinkEco" aria-pressed="${P.drinkEco}">${L('Ekologiskt', 'Organic')}</button></div></div>`),
    sec('bread', L('Bakning av bröd', 'Bread baking'), `
      <p class="hint ss-lead">${L('Det ni lämnar tomt väljer souschefen efter receptet.', 'Whatever you leave empty, the sous-chef picks to suit the recipe.')}</p>
      <div class="opt-group"><h3>${L('Jäsmedel', 'Leavening')}</h3><div class="chips">${BREAD_OPT.leaven.map(v => chip('breadLeaven', v)).join('')}<button type="button" class="chip opt" data-pbool="breadStarter" aria-pressed="${P.breadStarter}">${L('Levande surdegsgrund', 'Live sourdough starter')}</button></div></div>
      <div class="sel-grid">${sel('breadProof', L('Jäsning', 'Proofing'), BREAD_OPT.proof)}${sel('breadKnead', L('Knådning', 'Kneading'), BREAD_OPT.knead)}${sel('breadHydration', L('Degens fuktighet', 'Dough hydration'), BREAD_OPT.hydration)}</div>
      <div class="opt-group"><h3>${L('Mjöl vi gillar', 'Flours we like')}</h3><div class="chips">${BREAD_OPT.flour.map(v => chip('breadFlour', v)).join('')}</div></div>
      <div class="opt-group"><h3>${L('Gräddning', 'Baking')}</h3><div class="chips">${BREAD_OPT.bake.map(v => chip('breadBake', v)).join('')}</div></div>
      <div class="field"><label for="breadNote">${L('Övrigt om bakning', 'More about baking')}</label><textarea id="breadNote" data-ptext="breadNote" rows="2" class="short" placeholder="${L('T.ex. gärna frön, ljus skorpa', 'E.g. seeds welcome, light crust')}">${esc(P.breadNote)}</textarea></div>`),
  ].join('');
}

/* ============ Introduktion för nya familjer ============ */
const W_STEPS = ['Välkommen', 'Nyckel', 'Hushållet', 'Vardag och helg', 'Smak', 'Hälsa', 'Utrustning', 'Klart'];
function viewWelcome() {
  const k = S.wStep || 0, P = S.data.prefs, s = S.settings;
  const seg = (key, opts) => `<div class="seg wrap" role="group">${opts.map(([v, l]) => `<button type="button" data-pset="${key}" data-val="${v}" aria-pressed="${P[key] === v}">${tv(l)}</button>`).join('')}</div>`;
  const chip = (key, val, label = tv(val)) => `<button type="button" class="chip opt" data-ptoggle="${key}" data-val="${esc(val)}" aria-pressed="${P[key].includes(val)}">${label}</button>`;
  let body = '';
  if (k === 0) body = `
    <h1>${L(`Välkommen till Souschefen`, `Welcome to Souschefen`)}</h1>
    <p class="w-lead">${L(`Berätta vad ni har hemma, eller fota kylen, så föreslår souschefen middagar och skriver receptet efter er familj. Under matlagningen kan ni ställa frågor, och era favoriter sparas i kokboken.`, `Tell the sous-chef what you have at home, or take a photo of the fridge, and get dinner ideas with recipes written for your family. Ask questions while you cook, and keep your favourites in the cookbook.`)}</p>
    <p>${L('Det tar ungefär fem minuter att komma igång. Allt kan ändras senare under Inställningar.', 'Getting started takes about five minutes. You can change everything later under Settings.')}</p>
    <div class="field"><label>Språk / Language</label>${langPicker()}</div>
    ${window.Cloud?.configured() ? '' : `<p class="hint">${L('Har ni redan Souschefen på en annan enhet? Öppna i stället länken från <em>Inställningar → Koppling → Kopiera länk till annan enhet</em> där.', 'Already have Souschefen on another device? Open the link from <em>Settings → Connection → Copy link to another device</em> there instead.')}</p>`}`;
  else if (k === 1) body = `
    <h1>${L(`Koppla souschefen`, `Connect the sous-chef`)}</h1>
    <p class="w-lead">${L(`Souschefen använder Googles AI Gemini. Ni behöver en egen gratis nyckel, och det kostar inget.`, `The sous-chef uses Google's AI, Gemini. You need your own free key, and it costs nothing.`)}</p>
    <ol class="w-steps"><li>${L('Öppna', 'Open')} <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a> ${L('och logga in med ert Google-konto.', 'and sign in with your Google account.')}</li><li>${L('Tryck på <strong>Create API key</strong> och kopiera nyckeln.', 'Tap <strong>Create API key</strong> and copy the key.')}</li><li>${L('Klistra in den här:', 'Paste it here:')}</li></ol>
    <div class="field"><input id="geminiKey" type="password" autocomplete="off" value="${esc(s.geminiKey || (window.Cloud?.geminiKey() || ''))}" placeholder="${L('Klistra in nyckeln', 'Paste the key')}"></div>
    <div class="row"><button class="ghost" data-wtest>${L('Testa nyckeln', 'Test the key')}</button>${S.aiStatus ? `<strong class="status-line" style="display:inline">${esc(S.aiStatus)}</strong>` : ''}</div>
    <p class="hint">${window.Cloud?.active() ? L('Nyckeln sparas i familjens konto och gäller alla era enheter.', 'The key is saved in the family account and works on all your devices.') : L('Nyckeln sparas bara på den här enheten.', 'The key is saved only on this device.')} ${L('På gratisnivån får Google använda frågorna för att förbättra sina tjänster.', 'On the free tier, Google may use your questions to improve its services.')}</p>`;
  else if (k === 2) body = `
    <h1>${L('Hushållet', 'Household')}</h1>
    <div class="field"><label>${L(`Hur många portioner lagar ni oftast?`, `How many servings do you usually cook?`)}</label>
      <div class="row"><div class="stepper"><button type="button" data-portions="-1" aria-label="${L('Färre', 'Fewer')}">−</button><output>${P.portions}</output><button type="button" data-portions="1" aria-label="${L('Fler', 'More')}">+</button></div>
      <button type="button" class="chip opt" data-pbool="bigEaters" aria-pressed="${P.bigEaters}">${L('Vi äter mycket – räkna rejält', 'We eat a lot – be generous')}</button></div></div>
    <div class="field"><label for="profile">${L(`Berätta kort om er`, `Tell us briefly about yourselves`)}</label><textarea id="profile" data-ptext="profile" rows="3" placeholder="${L('T.ex. två vuxna och två tonåringar. Vana i köket, gillar starkt. Handlar på ICA.', 'E.g. two adults and two teenagers. Experienced cooks, like it spicy. Shop at ICA.')}">${esc(S.data.profile)}</textarea></div>
    <div class="field"><label for="allergies">${L(`Allergier och sådant någon inte äter`, `Allergies and foods someone avoids`)}</label><input id="allergies" data-ptext="allergies" value="${esc(P.allergies)}" placeholder="${L('T.ex. nötter, koriander, inga svampar', 'E.g. nuts, coriander, no mushrooms')}"><span class="hint">${L(`Souschefen bryter aldrig mot det här.`, `The sous-chef never breaks this.`)}</span></div>`;
  else if (k === 3) body = `
    <h1>${L('Vardag och helg', 'Weekdays and weekends')}</h1>
    <p class="w-lead">${L(`Hur mycket tid har ni för matlagningen? Appen väljer vardag eller helg efter veckodagen, och ni kan ändra det för stunden uppe till höger.`, `How much time do you have for cooking? The app picks weekday or weekend by the day of the week, and you can change it for now at the top right.`)}</p>
    <div class="day-cols">
      <div class="day-col"><h3>${L('Vardag', 'Weekday')} <span class="muted">${L('mån–tor', 'Mon–Thu')}</span></h3>${seg('weekdayTime', TIMES.slice(0, 3))}<div style="margin-top:10px"><div class="field"><label for="dinnerWeekday">${L(`Middag serveras`, `Dinner is served`)}</label><input type="time" id="dinnerWeekday" data-ptext="dinnerWeekday" value="${esc(P.dinnerWeekday)}" class="time-input"></div></div></div>
      <div class="day-col"><h3>${L('Helg', 'Weekend')} <span class="muted">${L('fre–sön', 'Fri–Sun')}</span></h3>${seg('weekendTime', TIMES.slice(3))}<div style="margin-top:10px"><div class="field"><label for="dinnerWeekend">${L(`Middag serveras`, `Dinner is served`)}</label><input type="time" id="dinnerWeekend" data-ptext="dinnerWeekend" value="${esc(P.dinnerWeekend)}" class="time-input"></div></div>
        <div style="margin-top:10px"><button type="button" class="chip opt" data-pbool="weekendGear" aria-pressed="${P.weekendGear}">${L(`Använd gärna specialutrustning på helgen`, `Feel free to use special equipment at weekends`)}</button></div></div>
    </div>`;
  else if (k === 4) body = `
    <h1>${L(`Vilken mat gillar ni?`, `What food do you like?`)}</h1>
    <p class="w-lead">${L(`Välj de länders kök ni tycker om. Förslagen sprids över dem.`, `Choose the countries whose cuisines you like. Suggestions are spread across them.`)}</p>
    ${OPT.cuisines.map(([reg, list]) => `<div class="opt-group"><h3>${esc(tv(reg))}</h3><div class="chips">${list.map(([cc, name]) => `<button type="button" class="chip opt flagchip" data-ptoggle="cuisines" data-val="${esc(name)}" aria-pressed="${P.cuisines.includes(name)}">${flags({ countries: [cc] })}${esc(tv(name))}</button>`).join('')}</div></div>`).join('')}`;
  else if (k === 5) body = `
    <h1>${L('Hälsa', 'Health')} <span class="muted" style="font-size:.5em">${L('valfritt', 'optional')}</span></h1>
    <p class="w-lead">${L(`Har någon i familjen ett mål med maten? Då anpassar souschefen recepten och föreslår ett lättare alternativ.`, `Does someone in the family have a food goal? The sous-chef will then adapt recipes and suggest a lighter option.`)}</p>
    <div class="field"><label for="healthWho">${L('Gäller', 'Applies to')}</label><input id="healthWho" data-ptext="healthWho" value="${esc(P.healthWho)}" placeholder="${L('T.ex. Pappa, alla – lämna tomt om inget', 'E.g. Dad, everyone – leave empty if none')}"></div>
    <div class="field"><label for="healthNote">${L(`Målet med egna ord`, `The goal in your own words`)}</label><textarea id="healthNote" data-ptext="healthNote" rows="3" placeholder="${L('T.ex. mer protein, mindre socker, gå ner lite i vikt men maten ska vara god', 'E.g. more protein, less sugar, lose a little weight but the food must taste good')}">${esc(P.healthNote)}</textarea></div>
    <button type="button" class="chip opt" data-pbool="healthyAlt" aria-pressed="${P.healthyAlt}">${L(`Avsluta alltid receptet med ett lättare alternativ`, `Always end the recipe with a lighter option`)}</button>`;
  else if (k === 6) body = `
    <h1>${L('Specialutrustning', 'Special equipment')}</h1>
    <p class="w-lead">${L(`Bocka i det ni har utöver ett vanligt kök. Spis, ugn, stekpannor, kastruller och stavmixer räknas alltid med.`, `Tick what you have beyond a regular kitchen. Hob, oven, frying pans, saucepans and a stick blender are always included.`)}</p>
    ${OPT.equipment.map(([grp, list]) => `<div class="opt-group"><h3>${esc(tv(grp))}</h3><div class="chips">${list.map(v => chip('equipment', v)).join('')}</div></div>`).join('')}`;
  else body = `
    <h1>${L('Klart!', 'All set!')}</h1>
    <p class="w-lead">${L(`Souschefen är redo. Skriv vad ni har hemma, fota kylen eller välj ett av snabbvalen på startsidan.`, `The sous-chef is ready. Write what you have at home, take a photo of the fridge or pick one of the quick options on the home page.`)}</p>
    <ul class="w-tips"><li>${L('<strong>Fråga souschefen</strong> finns i kanten. Där kan ni ställa frågor medan ni lagar och be om ändringar i receptet.', '<strong>Ask the sous-chef</strong> sits at the edge of the screen. Ask questions while you cook and request changes to the recipe.')}</li>
    <li>${L('Spara favoriter i <strong>Kokboken</strong> och ge dem betyg. Souschefen lär sig vad ni gillar.', 'Save favourites in the <strong>Cookbook</strong> and rate them. The sous-chef learns what you like.')}</li>
    <li>${L('Lägg appen på hemskärmen via webbläsarens meny.', 'Add the app to your home screen from the browser menu.')}</li>
    <li>${L('Vill flera i familjen dela kokboken mellan mobiler: se <em>Inställningar → Koppling</em>.', 'To share the cookbook between phones in the family, see <em>Settings → Connection</em>.')}</li></ul>`;
  const last = W_STEPS.length - 1;
  return `<section class="welcome">
    <div class="w-progress" aria-label="${L(`Steg ${k + 1} av ${W_STEPS.length}`, `Step ${k + 1} of ${W_STEPS.length}`)}">${W_STEPS.map((n, i) => `<span class="${i < k ? 'done' : i === k ? 'on' : ''}" title="${tv(n)}"></span>`).join('')}</div>
    <div class="w-card">${body}</div>
    <div class="w-nav">
      ${k > 0 ? `<button class="ghost" data-wnav="-1">${L('Tillbaka', 'Back')}</button>` : '<span></span>'}
      ${k === 0 ? `<button class="linkish" data-wskip>${L('Hoppa över', 'Skip')}</button>` : ''}
      <button class="btn" data-wnav="1">${k === 0 ? L('Kom igång', 'Get started') : k === last ? L('Börja laga mat', 'Start cooking') : k === 1 && !s.geminiKey ? L('Gör senare', 'Do it later') : L('Nästa', 'Next')}</button>
    </div>
  </section>`;
}
function finishWelcome() {
  S.settings.onboarded = true; saveSettings(); S.wStep = 0;
  S.data.textUpdatedAt = now(); saveData();
  go('home');
}

// (E) Senaste svarstiderna: hjälper oss se om det är modellen, omförsöken eller gratisnivån som bromsar
function timingsHtml() {
  const list = LS.get('fk.timings', []);
  if (!list.length) return '';
  const sec = ms => ms == null ? '–' : (ms / 1000).toLocaleString(LOCALE(), { maximumFractionDigits: 1 }) + ' s';
  const kinds = { chatt: L('Fråga', 'Question'), 'förslag': L('Förslag', 'Suggestions'), recept: L('Recept', 'Recipe'), 'ändring': L('Ändring', 'Change'), extradelar: L('Tips och dryck', 'Tips and drinks') };
  return `<div class="field"><label>${L('Senaste svarstider', 'Recent response times')}</label>
    <table class="timings"><thead><tr><th>${L('Vad', 'What')}</th><th>${L('Första ord', 'First word')}</th><th>${L('Totalt', 'Total')}</th><th>${L('Modell', 'Model')}</th><th>${L('Omförsök', 'Retries')}</th></tr></thead><tbody>
    ${list.slice(0, 8).map(t => `<tr><td>${esc(kinds[t.kind] || t.kind)}</td><td>${sec(t.first)}</td><td>${sec(t.total)}</td><td>${esc(String(t.model || '').replace(/^gemini-/, ''))}</td><td>${t.retries || 0}</td></tr>`).join('')}
    </tbody></table></div>`;
}
function viewSettings() {
  const s = S.settings, p = s.provider;
  const mem = S.data.memory.filter(m => !m.deleted);
  const keyField = p === 'claude' ? 'claudeKey' : 'geminiKey';
  const ai = S.aiStatus || (s[keyField] ? '' : L('Ingen nyckel ännu', 'No key yet'));
  const sync = !s.ghToken ? L('Av – kokboken finns bara på den här enheten', 'Off – the cookbook is only on this device') : (S.sync.state === 'Synkad' ? `✓ ${L('På', 'On')} – ${$('#sync').title || tv('Synkad').toLowerCase()}` : tv(S.sync.state) || L('Kopplar…', 'Connecting…'));
  const connection = `
      <p class="hint ss-lead">${L('Görs en gång per enhet. Nycklarna sparas bara i webbläsaren.', 'Done once per device. Keys are saved only in the browser.')}</p>
      <div class="field"><label for="${keyField}">${p === 'claude' ? L('Claude-nyckel', 'Claude key') : L('Gemini-nyckel (gratis)', 'Gemini key (free)')}</label>
        <input id="${keyField}" type="password" autocomplete="off" value="${esc(s[keyField])}" placeholder="${L('Klistra in nyckeln', 'Paste the key')}">
        <span class="hint">${p === 'claude' ? L('Från', 'From') + ' <a href="https://console.anthropic.com/settings/keys" target="_blank" rel="noopener">console.anthropic.com</a>.' : L('Hämtas på', 'Get it at') + ' <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a>.'}${ai ? ` <strong class="status-line">${esc(ai)}</strong>` : ''}</span></div>
      <div class="field"><label for="ghToken">${L('GitHub-token för att dela kokboken', 'GitHub token to share the cookbook')} <span class="muted">(${L('valfritt', 'optional')})</span></label>
        <input id="ghToken" type="password" autocomplete="off" value="${esc(s.ghToken)}" placeholder="ghp_…">
        <span class="hint"><a href="https://github.com/settings/tokens/new?scopes=gist&description=Souschefen" target="_blank" rel="noopener">${L('Skapa token', 'Create token')}</a> (${L('bara behörigheten', 'only the permission')} "gist"). <strong class="status-line">${esc(sync)}</strong></span></div>
      <div class="row"><button class="btn" data-connect>${L('Spara och testa', 'Save and test')}</button>
        ${s[keyField] ? `<button class="ghost" data-sharelink>${L('Kopiera länk till annan enhet', 'Copy link to another device')}</button>` : ''}</div>
      ${s[keyField] ? `<p class="hint" style="margin:10px 0 0">${L('Länken innehåller nycklarna. Skicka den bara till er själva.', 'The link contains your keys. Only send it to yourselves.')}</p>` : ''}`;
  const advanced = `
      ${timingsHtml()}
      <div class="field"><label>${L('Tema', 'Theme')}</label><div class="seg" role="group">${[['auto', L('Som enheten', 'Match device')], ['light', L('Ljust', 'Light')], ['dark', L('Mörkt', 'Dark')]].map(([k, l]) => `<button type="button" data-theme="${k}" aria-pressed="${s.theme === k}">${l}</button>`).join('')}</div></div>
      <div class="field"><label>${L('AI-tjänst', 'AI service')}</label>
        <div class="seg" role="group"><button type="button" data-prov="gemini" aria-pressed="${p === 'gemini'}">Google Gemini</button><button type="button" data-prov="claude" aria-pressed="${p === 'claude'}">Anthropic Claude</button></div></div>
      <div class="field"><label for="${p === 'claude' ? 'claudeModel' : 'geminiModel'}">${L('Modell', 'Model')}</label><input id="${p === 'claude' ? 'claudeModel' : 'geminiModel'}" value="${esc(p === 'claude' ? s.claudeModel : s.geminiModel)}">
        <span class="hint">${L('Standard', 'Default')}: ${DEFAULT_MODELS[p]}.${p === 'gemini' ? L(' Är modellen upptagen provar appen andra gratismodeller automatiskt.', ' If the model is busy, the app tries other free models automatically.') : ''}</span></div>
      <div class="field"><label for="gistId">${L('Gist-id för delad kokbok', 'Gist ID for shared cookbook')}</label><input id="gistId" value="${esc(s.gistId)}" placeholder="${L('Hittas eller skapas automatiskt', 'Found or created automatically')}"></div>
      <div class="row" style="margin-bottom:18px"><button class="ghost" data-savekeys>${L('Spara', 'Save')}</button>${s.gistId ? `<button class="ghost" data-syncnow>${L('Synka nu', 'Sync now')}</button>` : ''}</div>
      <div class="row"><button class="ghost" data-showwelcome>${L('Visa introduktionen igen', 'Show the introduction again')}</button>
        <button class="ghost" data-export>${L('Ladda ner säkerhetskopia', 'Download backup')}</button>
        <label class="ghost">${L('Läs in säkerhetskopia', 'Restore backup')}<input type="file" accept="application/json" id="importFile" hidden></label></div>`;
  return `${S.inv?.open ? inventorySheet() : ''}<section class="settings">
    <h1>${L('Inställningar', 'Settings')}</h1>
    <h2 class="set-group">${L('Matlagning', 'Cooking')}</h2>
    <div class="set-list">
      ${prefsSections()}
      ${sec('memory', L('Smakminne', 'Taste memory'), `
      <p class="hint ss-lead">${L('Det souschefen lärt sig av era samtal.', 'What the sous-chef has learned from your conversations.')}</p>
      ${mem.length ? `<ul class="memory-list">${mem.map(m => `<li><span>${esc(m.text)}</span><button class="ghost small" data-forget="${m.id}">${L('Ta bort', 'Remove')}</button></li>`).join('')}</ul>` : ''}
      <div class="add-row"><input id="memNew" placeholder="${L('T.ex. Vi älskar sambal', 'E.g. We love sambal')}" aria-label="${L('Ny sak att minnas', 'New thing to remember')}"><button class="ghost" data-memadd>${L('Lägg till', 'Add')}</button></div>`)}
    </div>
    <h2 class="set-group">${L('App och konto', 'App and account')}</h2>
    <div class="set-list">
      <div class="set-row"><span class="ss-title">${L('Inköpslistan', 'Shopping list')}</span><a class="ghost small" href="${SHOP_URL}" target="_blank" rel="noopener">${L('Öppna', 'Open')}</a></div>
      ${sec('voice', L('Uppläsning', 'Read-aloud'), voiceSettings())}
      <div class="set-row"><span class="ss-title">Språk / Language</span>${langPicker()}</div>
      ${sec('account', window.Cloud?.configured() ? L('Konto och familj', 'Account and family') : L('Koppling', 'Connection'), window.Cloud?.configured() ? Cloud.accountCard() : connection)}
      ${sec('advanced', L('Avancerat', 'Advanced'), advanced)}
    </div>
  </section>`;
}

/* ============ Händelser i vyerna ============ */
function bindStage() {
  const st = $('#stage');
  const homeAsk = $('#homeAsk', st);
  if (homeAsk) {
    homeAsk.onsubmit = e => {
      e.preventDefault();
      const v = $('#homeInput').value, img = S.homeAttach; S.homeAttach = null;
      let q = (v || '').trim();
      const link = (q.match(/https?:\/\/[^\s]+/) || [])[0];
      if (link) q = L(`Renskriv receptet från länken: ${link}`, `Clean up the recipe from this link: ${link}`) + (q.replace(link, '').trim() ? L(`\nÖnskemål: `, `\nRequests: `) + q.replace(link, '').trim() : '');
      else if (q.length > 250 && q.split('\n').length > 4) q = L(`Renskriv det här receptet:\n${q}`, `Clean up this recipe:\n${q}`);
      const mode = link || q !== (v || '').trim() ? null : askMode();  // länk eller inklistrat recept: renskrivs som vanligt
      const fallback = mode === 'recipe' ? L('Det här har vi hemma. Ge oss ett recept.', 'This is what we have at home. Give us a recipe.') : L('Det här har vi hemma. Ge förslag.', 'This is what we have at home. Give suggestions.');
      send(q || (img ? fallback : ''), img, { flow: true, mode, fast: mode ? mode === 'ideas' : !/recept på|receptet på|recipe for/i.test(q || '') });
    };
    const updAsk = () => {
      const v = $('#homeInput').value, isLink = /https?:\/\/\S+/.test(v), isPaste = v.length > 250 && v.split('\n').length > 4;
      $('#askBtn').textContent = isLink || isPaste ? L('Renskriv receptet', 'Clean up the recipe') : askLabel();
      $('#askMode').hidden = isLink || isPaste;
      const lh = isLink ? (() => { try { return new URL(v.match(/https?:\/\/\S+/)[0]).hostname.replace(/^www\./, ''); } catch { return L('webben', 'the web'); } })() : '';
      $('#askHint').hidden = !(isLink || isPaste);
      $('#askHint').textContent = isLink ? L(`🔗 Länk från ${lh} – receptet renskrivs troget med era portioner`, `🔗 Link from ${lh} – the recipe is cleaned up faithfully with your servings`) : isPaste ? L('📋 Recepttext – renskrivs med era portioner', '📋 Recipe text – cleaned up with your servings') : L('🔗 Klistra in en receptlänk så renskrivs receptet med era portioner', '🔗 Paste a recipe link to have it cleaned up with your servings');
    };
    $('#homeInput').addEventListener('input', updAsk);
    $('#askMode').onclick = e => {
      const b = e.target.closest('[data-askmode]'); if (!b) return;
      S.settings.askMode = b.dataset.askmode; saveSettings();
      $('#askMode').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
      updAsk();
    };
    $('#homeInput').onkeydown = e => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) homeAsk.requestSubmit(); };
    $('#homeFile').onchange = async e => {
      const f = e.target.files[0]; if (!f) return;
      S.homeAttach = await fileToImage(f);
      const el = $('#homeAttach'); el.hidden = false; el.innerHTML = `<img src="${S.homeAttach.url}" alt=""><span>${L('Foto bifogat', 'Photo attached')}</span>`;
    };
  }
  const search = $('#bookSearch', st);
  if (search) search.oninput = e => { S.bookQuery = e.target.value; const pos = e.target.selectionStart; renderStage(); const n = $('#bookSearch'); n.focus(); n.setSelectionRange(pos, pos); };
  const notes = $('#notes', st);
  if (notes) notes.oninput = debounce(e => { const r = savedRecipe(); if (r) { r.notes = e.target.value; touch(r); saveData(); } }, 600);
  st.querySelectorAll('[data-ptext]').forEach(el => {
    el.oninput = debounce(() => { const k = el.dataset.ptext; if (k === 'profile') S.data.profile = el.value; else S.data.prefs[k] = el.value; prefsChanged(true); }, 500);
  });
  st.querySelectorAll('[data-setsel]').forEach(el => { el.onchange = () => { S.settings[el.dataset.setsel] = el.value; saveSettings(); refreshSummaries(); }; });
  st.querySelectorAll('[data-psel]').forEach(el => { el.onchange = () => { S.data.prefs[el.dataset.psel] = el.value; prefsChanged(); }; });
  const imp = $('#importFile', st);
  if (imp) imp.onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    try { const d = JSON.parse(await f.text()); mergeData(d); saveData(); toast(L('Säkerhetskopian är inläst', 'The backup is restored')); renderStage(); }
    catch { toast(L('Filen kunde inte läsas som en kokbok', 'The file could not be read as a cookbook')); }
  };
}
$('#stage').addEventListener('toggle', e => {
  const d = e.target;
  if (d.matches && d.matches('details[data-sec]')) { (S.openSecs ||= new Set())[d.open ? 'add' : 'delete'](d.dataset.sec); }
}, true);
const debounce = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
const savedRecipe = () => S.current.recipeSavedId && S.data.recipes.find(x => x.id === S.current.recipeSavedId);
const touch = r => { r.updatedAt = now(); };

$('#stage').addEventListener('click', async e => {
  const t = e.target;
  const lg = t.closest('[data-lang]');
  if (lg) { setLang(lg.dataset.lang); return; }
  const q = t.closest('[data-quick]');
  if (q) { send(q.dataset.quick, null, { flow: true, fast: true }); return; }
  const pick = t.closest('[data-pick]');
  if (pick) { const s = S.current.suggestions[+pick.dataset.pick]; send(L(`Ge mig det kompletta receptet på ${s.name}.`, `Give me the complete recipe for ${s.name}.`), null, { flow: true }); return; }
  if (t.closest('[data-more]')) { send(L('Ge mig fler förslag, gärna åt ett annat håll.', 'Give me more suggestions, ideally in a different direction.'), null, { flow: true, fast: true }); return; }

  // Recept: kockens noter, byten, valfria steg, tillbehör, komplettering
  const cb = t.closest('[data-cart]'); if (cb) { e.preventDefault(); e.stopPropagation(); toggleCart(cb.dataset.cart); return; }
  const nr = t.closest('[data-noteref]');
  if (nr) { e.preventDefault(); e.stopPropagation(); const key = nr.dataset.noteref + '|' + nr.dataset.where; S.openNote = S.openNote === key ? null : key; keepScroll(renderStage); return; }
  const nsw = t.closest('[data-noteswitch]');
  if (nsw) { const n = S.current.recipe?.notes?.[+nsw.dataset.noteswitch]; if (n) { S.openNote = null; send(L(`Ändra receptet enligt kockens not "${n.title}": byt till ${n.switchTo}. Justera bara de mängder och steg som berörs, behåll resten ordagrant och skicka HELA receptet i "recipe".`, `Change the recipe according to the chef's note "${n.title}": switch to ${n.switchTo}. Adjust only the amounts and steps affected, keep the rest word for word and send the WHOLE recipe in "recipe".`), null, { display: L(`Byt till ${n.switchTo}`, `Switch to ${n.switchTo}`), inPlace: L(`Byter till ${n.switchTo}…`, `Switching to ${n.switchTo}…`) }); } return; }
  if (t.closest('.note-pop')) return;
  const so = t.closest('[data-swapopen]');
  if (so) { e.preventDefault(); S.openSwap = S.openSwap === so.dataset.swapopen ? null : so.dataset.swapopen; keepScroll(renderStage); return; }
  const sw = t.closest('[data-swap]');
  if (sw) {
    const r = S.current.recipe, ing = r.ingredients.find(x => x.id === sw.dataset.swap), w = ing?.swaps?.[+sw.dataset.k]; if (!w) return;
    S.openSwap = null;
    const to = `${w.amount ? w.amount + ' ' : ''}${w.name}`;
    send(L(`Byt ${ing.name} mot ${to} i receptet. Justera bara de steg som berörs, behåll resten ordagrant och skicka HELA receptet i "recipe".`, `Swap ${ing.name} for ${to} in the recipe. Adjust only the steps affected, keep the rest word for word and send the WHOLE recipe in "recipe".`), null, { display: L(`Byt ${ing.name} mot ${w.name}`, `Swap ${ing.name} for ${w.name}`), inPlace: L(`Byter ${ing.name} mot ${w.name}…`, `Swapping ${ing.name} for ${w.name}…`) });
    return;
  }
  if (t.closest('[data-headtoggle]')) { S.headOpen = !S.headOpen; keepScroll(renderStage); return; }
  if (t.closest('[data-hideopt]')) { S.hideOptional = !S.hideOptional; keepScroll(renderStage); return; }
  const sv = t.closest('[data-serve]');
  if (sv) { const r = S.current.recipe, x = r.serveWith?.[+sv.dataset.serve]; if (x) send(L(`Ge mig det kompletta receptet på ${x.name} som tillbehör till ${r.title}, för samma antal portioner.`, `Give me the complete recipe for ${x.name} as a side for ${r.title}, for the same number of servings.`), null, { flow: true, newDish: true }); return; }
  if (t.closest('[data-listen]')) { listen(); return; }
  const vm = t.closest('[data-voicemode]'); if (vm) { S.settings.voice = vm.dataset.voicemode; S.ttsWarned = false; S.ttsFailed = null; saveSettings(); keepScroll(renderStage); return; }
  if (t.closest('[data-voicetest]')) { testVoice(); return; }
  if (t.closest('[data-speechpause]')) { toggleSpeechPause(); return; }
  if (t.closest('[data-speechstop]')) { stopSpeech(); return; }
  if (t.closest('[data-shopopen]')) { openShop(); return; }
  if (t.closest('[data-shopclose]')) { S.shop = null; keepScroll(renderStage); return; }
  const shl = t.closest('[data-shoplist]'); if (shl) { const was = shopIsGrocery(S.shop); S.shop.listId = shl.dataset.shoplist; const now = shopIsGrocery(S.shop);
    if (was !== now && S.current.recipe) { const r = S.current.recipe; S.shop.sel = shopSelFor(shopRows(r, portionsFor(r) / (r.servings || 4)), now); }
    keepScroll(renderStage); return; }
  const shs = t.closest('[data-shopsel]'); if (shs) { S.shop.sel[shs.dataset.shopsel] = shs.checked; keepScroll(renderStage); return; }
  if (t.closest('[data-shopadd]')) { addToShop(); return; }
  if (t.closest('[data-invopen]')) { openInventory(); return; }
  if (t.closest('[data-invclose]')) { S.inv = null; keepScroll(renderStage); absorbPantry(); return; }
  if (t.closest('[data-invretry]') || t.closest('[data-invrebuild]')) { S.data.prefs.pantryCatalog = null; openInventory(); return; }
  const ivt = t.closest('[data-invt]'); if (ivt) { invToggle(ivt.dataset.invt); return; }
  const iva = t.closest('[data-invall]'); if (iva) { const g = invGroups()[+iva.dataset.invall]; if (g) { const have = new Set(pantryOf(S.data.prefs).map(fold)), all = g.items.every(x => have.has(fold(x))); g.items.forEach(x => invToggle(x, !all)); } return; }
  if (t.closest('[data-invadd]')) { const el = $('#invNew'); (el?.value || '').split(/[,\n]/).map(x => x.trim()).filter(Boolean).forEach(x => invToggle(x, true)); return; }
  if (t.closest('[data-invshop]')) { invToShop(); return; }
  const prm = t.closest('[data-pantryrm]'); if (prm) { pantryToggle(prm.dataset.pantryrm, false); return; }
  const ppk = t.closest('[data-pantrypick]'); if (ppk) { pantryToggle(ppk.dataset.pantrypick, true); return; }
  if (t.closest('[data-pantrymore]')) { S.pantryAll = !S.pantryAll; keepScroll(renderStage); return; }
  if (t.closest('[data-pantryclose]')) { S.pantrySugg = null; keepScroll(renderStage); return; }
  const pag = t.closest('[data-pantryallg]'); if (pag) { const g = S.pantrySugg?.[+pag.dataset.pantryallg]; if (g) { const P = S.data.prefs; g.items.forEach(x => { if (!isGiven(x) && !pantryOf(P).some(y => fold(y) === fold(x))) P.pantry = [...pantryOf(P), x]; }); prefsChanged(); keepScroll(renderStage); } return; }
  if (t.closest('[data-pantrysuggest]')) { suggestPantry(); return; }
  if (t.closest('[data-pantryadd]')) { const el = $('#pantryNew'); const v = (el?.value || '').trim(); if (v) { v.split(/[,\n]/).map(x => x.trim()).filter(Boolean).forEach(x => { const P = S.data.prefs; if (!isGiven(x) && !pantryOf(P).some(y => fold(y) === fold(x))) P.pantry = [...pantryOf(P), x]; }); prefsChanged(); keepScroll(renderStage); } return; }
  if (t.closest('[data-drinks]')) { if (S.current.recipe) fetchDrinks(S.current.recipe); return; }
  if (t.closest('[data-extras]')) { if (S.current.recipe) fetchExtras(S.current.recipe); return; }
  if (t.closest('[data-enrich]') && S.current.recipe?.steps.some(x => x.title)) { fetchExtras(S.current.recipe); return; }
  if (t.closest('[data-enrich]')) { openChat(true); send(L('Komplettera receptet med "title" för varje steg, översikt, aktiv tid, det som måste göras i förväg, byten för ingredienser, valfria steg, om det går fel, servera med och förvaring. Ändra INTE ingredienserna eller stegens text. Skicka HELA receptet i "recipe".', 'Add a "title" to every step, an overview, active time, what must be done ahead, ingredient swaps, optional steps, troubleshooting, serve-with ideas and storage to the recipe. Do NOT change the ingredients or the steps. Send the WHOLE recipe in "recipe".'), null, { display: L('Lägg till stegrubriker, översikt och tips', 'Add step headings, overview and tips'), enrich: true }); return; }
  // Recept
  const chk = t.closest('[data-check]');
  if (chk) { S.checked[chk.dataset.check] = chk.checked; const row = chk.closest('.ing'); row.classList.toggle('checked', chk.checked); updateCount(); saveSession(); return; }
  const wn = t.closest('[data-wnav]');
  if (wn) {
    if ((S.wStep || 0) === 1) { const el = document.getElementById('geminiKey'); if (el) { S.settings.geminiKey = el.value.trim(); saveSettings(); if (window.Cloud?.active() && S.settings.geminiKey) Cloud.saveKey(S.settings.geminiKey); } }
    const next = (S.wStep || 0) + +wn.dataset.wnav;
    if (next >= W_STEPS.length) { finishWelcome(); return; }
    S.wStep = Math.max(0, next); renderStage(); $('#stage').scrollTop = 0; return;
  }
  if (t.closest('[data-wskip]')) { finishWelcome(); return; }
  if (t.closest('[data-wtest]')) { const el = document.getElementById('geminiKey'); S.settings.geminiKey = el.value.trim(); saveSettings(); if (window.Cloud?.active() && S.settings.geminiKey) Cloud.saveKey(S.settings.geminiKey); S.aiStatus = L('Testar…', 'Testing…'); renderStage(); testAI().then(r => { S.aiStatus = r; if (S.route.view === 'welcome') renderStage(); }); return; }
  if (t.closest('[data-showwelcome]')) { S.wStep = 0; go('welcome'); return; }
  const rp = t.closest('[data-rport]');
  if (rp) { const r = S.current.recipe; const n = Math.max(1, Math.min(24, portionsFor(r) + +rp.dataset.rport)); S.portions = { title: r.title, n }; keepScroll(renderStage); saveSession(); return; }
  if (t.closest('[data-resume]')) { const ss = otherSession(); if (ss) { applySession(ss); go('recipe'); renderChat(true); saveSession(); } return; }
  if (t.closest('[data-endsession]')) { if (S.data.session) { S.data.session.ended = true; S.data.session.updatedAt = now(); saveData(); } renderStage(); return; }
  const oh = t.closest('[data-hist]');
  if (oh) { const h = (S.data.history || []).find(x => x.id === oh.dataset.hist); if (h) { const saved = h.savedId && S.data.recipes.find(x => x.id === h.savedId); S.current.recipe = JSON.parse(JSON.stringify(saved || h.recipe)); S.current.recipeSavedId = saved ? saved.id : null; S.current.dirty = false; S.checked = {}; S.doneSteps = {}; S.activeStep = null; S.portions = null; if (joinIfActive(S.current.recipe)) { go('recipe'); renderChat(true); return; } newSession(); S.chat = []; saveChat(); saveCurrent(); go('recipe'); addHistory(S.current.recipe, S.current.recipeSavedId); saveSession(); } return; }
  if (t.closest('[data-healthwhy]')) { S.healthOpen = !S.healthOpen; keepScroll(renderStage); return; }
  const tsw = t.closest('[data-rtabsw]'); if (tsw) { switchTab(tsw.dataset.rtabsw); return; }
  const tsx = t.closest('[data-rtabx]'); if (tsx) { closeTab(tsx.dataset.rtabx); return; }
  if (t.closest('[data-copylink]')) { const u = location.href.split('#')[0]; navigator.clipboard?.writeText(u).then(() => toast(L('Länken är kopierad – klistra in den i Safari eller Chrome.', 'Link copied – paste it into Safari or Chrome.'), 4000), () => prompt(L('Kopiera länken:', 'Copy the link:'), u)); return; }
  const rt = t.closest('[data-rtab]');
  if (rt) {
    const was = S.rTab || 'ing'; S.rTab = rt.dataset.rtab === 'cook' ? 'ing' : rt.dataset.rtab;
    if (was !== S.rTab) { renderStage(); $('#stage').scrollTop = 0; }
    if (rt.dataset.jump) requestAnimationFrame(() => scrollToSec(rt.dataset.jump));
    return;
  }
  const jump = t.closest('[data-jump]');
  if (jump) { scrollToSec(jump.dataset.jump); return; }
  if (t.closest('[data-startcook]')) { if (S.activeStep == null) { const f = S.current.recipe.steps.findIndex((_, i) => !S.doneSteps[i]); S.activeStep = f >= 0 ? f : 0; } if (!S.cookStart) S.cookStart = Date.now(); if (!$('#stage').classList.contains('split')) { S.rTab = 'steps'; renderStage(); $('#stage').scrollTop = 0; } else refreshSteps(); requestAnimationFrame(() => scrollToSec('r-steps')); saveSession(); return; }
  // Steg: alla är ihopfällda (rubrik + början av texten). Tryck för att öppna; Klar stryker steget och öppnar nästa.
  const dn = t.closest('[data-done]');
  if (dn) {
    const n = +dn.dataset.done, steps = S.current.recipe.steps;
    S.doneSteps[n] = !S.doneSteps[n];
    if (S.doneSteps[n]) { const next = steps.findIndex((_, i) => i > n && !S.doneSteps[i]); S.activeStep = next >= 0 ? next : null; if (next < 0 && steps.every((_, i) => S.doneSteps[i])) toast(L('Smaklig måltid!', 'Enjoy your meal!')); }
    if (!S.cookStart) S.cookStart = Date.now();
    keepScroll(renderStage); requestAnimationFrame(() => { const el = document.querySelector('.step.active'); if (el) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); });
    saveSession(); return;
  }
  const step = t.closest('[data-step]');
  if (step && !t.closest('button') && !t.closest('.note-pop')) { const n = +step.dataset.step; S.activeStep = S.activeStep === n ? null : n; if (!S.cookStart) S.cookStart = Date.now(); refreshSteps(); saveSession(); return; }
  if (t.closest('[data-save]')) { saveRecipe(); return; }
  if (t.closest('[data-share]')) { shareRecipe(); return; }
  if (t.closest('[data-print]')) { printRecipe(); return; }
  if (t.closest('[data-cooked]')) { const r = savedRecipe(); r.cooked = [...(r.cooked || []), now()]; touch(r); saveData(); toast(L('Antecknat! Sätt gärna betyg och skriv vad som blev bra.', 'Noted! Add a rating and write what went well.')); renderStage(); const n = $('#notes'); if (n) n.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
  const rate = t.closest('[data-rate]');
  if (rate) { const r = savedRecipe(); r.rating = r.rating === +rate.dataset.rate ? 0 : +rate.dataset.rate; touch(r); saveData(); const sc = $('#stage').scrollTop; renderStage(); $('#stage').scrollTop = sc; return; }
  if (t.closest('[data-delete]')) {
    const r = savedRecipe();
    if (r && confirm(L(`Ta bort "${r.title}" ur kokboken?`, `Remove "${r.title}" from the cookbook?`))) {
      S.data.recipes = S.data.recipes.filter(x => x.id !== r.id); S.data.deleted[r.id] = now();
      S.current.recipeSavedId = null; saveData(); saveCurrent(); toast(L('Borttagen ur kokboken', 'Removed from the cookbook')); go('book');
    }
    return;
  }

  // Kokboken
  const op = t.closest('[data-open]');
  if (op) {
    const r = S.data.recipes.find(x => x.id === op.dataset.open);
    if (r) { S.current.recipe = JSON.parse(JSON.stringify(r)); S.current.recipeSavedId = r.id; S.current.dirty = false; S.checked = {}; S.doneSteps = {}; S.activeStep = null; if (joinIfActive(r)) { S.current.recipeSavedId = r.id; go('recipe'); renderChat(true); return; } newSession(); saveCurrent(); go('recipe'); addHistory(r, r.id); saveSession(); }
    return;
  }
  const fl = t.closest('[data-filter]');
  if (fl) { S.bookFilter = fl.dataset.filter; renderStage(); return; }
  const bt = t.closest('[data-booktab]');
  if (bt) { S.bookTab = bt.dataset.booktab; renderStage(); return; }
  if (t.closest('[data-showhist]')) { S.bookTab = 'hist'; S.bookQuery = ''; go('book'); return; }

  // Preferenser (sparas direkt)
  const pt = t.closest('[data-ptoggle]');
  if (pt) { const k = pt.dataset.ptoggle, v = pt.dataset.val, P = S.data.prefs; P[k] = P[k].includes(v) ? P[k].filter(x => x !== v) : [...P[k], v]; pt.setAttribute('aria-pressed', P[k].includes(v)); prefsChanged(); return; }
  const ps = t.closest('[data-pset]');
  if (ps) { S.data.prefs[ps.dataset.pset] = ps.dataset.val; ps.parentElement.querySelectorAll('[data-pset]').forEach(b => b.setAttribute('aria-pressed', b === ps)); prefsChanged(); return; }
  const pb = t.closest('[data-pbool]');
  if (pb) { const k = pb.dataset.pbool; S.data.prefs[k] = !S.data.prefs[k]; pb.setAttribute('aria-pressed', S.data.prefs[k]); prefsChanged(); return; }
  const pp = t.closest('[data-portions]');
  if (pp) { const P = S.data.prefs; P.portions = Math.max(1, Math.min(20, P.portions + +pp.dataset.portions)); pp.parentElement.querySelector('output').textContent = P.portions; prefsChanged(); return; }
  const pr = t.closest('[data-premove]');
  if (pr) { const P = S.data.prefs; P.customEquipment = P.customEquipment.filter(x => x !== pr.dataset.premove); prefsChanged(); renderStage(); return; }
  if (t.closest('[data-equipadd]')) { const v = $('#equipNew').value.trim(); if (v) { S.data.prefs.customEquipment.push(v); prefsChanged(); renderStage(); } return; }
  if (t.closest('[data-status]')) { e.stopPropagation(); toggleStatusPop(true); return; }

  // Inställningar
  const prov = t.closest('[data-prov]');
  if (prov) { readKeyFields(); S.settings.provider = prov.dataset.prov; saveSettings(); renderStage(); return; }
  if (t.closest('[data-savekeys]')) { readKeyFields(); saveSettings(); toast(L('Sparat', 'Saved')); return; }
  if (t.closest('[data-connect]')) { readKeyFields(); readSyncFields(); saveSettings(); connectAll(); return; }
  if (t.closest('[data-testai]')) { readKeyFields(); saveSettings(); openChat(true); send(L('Snabbtest: svara med en mening om vad du kan hjälpa oss med ikväll.', 'Quick test: reply with one sentence about what you can help us with tonight.')); return; }
  if (t.closest('[data-savesync]')) { readSyncFields(); saveSettings(); toast(L('Sparat', 'Saved')); if (S.settings.gistId) syncNow(); return; }
  if (t.closest('[data-gistcreate]')) { readSyncFields(); saveSettings(); createGist(); return; }
  if (t.closest('[data-syncnow]')) { readSyncFields(); saveSettings(); syncNow(true); return; }
  if (t.closest('[data-sharelink]')) { readKeyFields(); readSyncFields(); saveSettings(); copyShareLink(); return; }
  if (t.closest('[data-saveinstr]')) { S.data.instructions = $('#instructions').value; S.data.textUpdatedAt = now(); saveData(); toast(L('Instruktionerna är sparade', 'The instructions are saved')); return; }
  if (t.closest('[data-resetinstr]')) { if (confirm(L('Återställ kockens instruktioner till originalet?', 'Reset the chef\'s instructions to the original?'))) { S.data.instructions = DEFAULT_INSTRUCTIONS; S.data.textUpdatedAt = now(); saveData(); renderStage(); toast(L('Återställt', 'Reset')); } return; }
  const fg = t.closest('[data-forget]');
  if (fg) { const m = S.data.memory.find(x => x.id === fg.dataset.forget); if (m) { m.deleted = true; m.updatedAt = now(); saveData(); renderStage(); } return; }
  if (t.closest('[data-memadd]')) { const v = $('#memNew').value.trim(); if (v) { S.data.memory.push({ id: uid(), text: v, at: now(), updatedAt: now() }); saveData(); renderStage(); } return; }
  const th = t.closest('[data-theme]');
  if (th) { S.settings.theme = th.dataset.theme; saveSettings(); applyTheme(); renderStage(); return; }
  if (t.closest('[data-export]')) {
    const blob = new Blob([JSON.stringify(S.data, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `souschefen-kokbok-${new Date().toISOString().slice(0, 10)}.json`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
});
function readKeyFields() {
  ['geminiKey', 'geminiModel', 'claudeKey', 'claudeModel'].forEach(k => { const el = document.getElementById(k); if (el) S.settings[k] = el.value.trim(); });
}
function readSyncFields() {
  ['ghToken', 'gistId'].forEach(k => { const el = document.getElementById(k); if (el) S.settings[k] = el.value.trim(); });
}
function updateCount() {
  const r = S.current.recipe; if (!r) return;
  const [a, b] = document.querySelectorAll('.r-jump span');
  if (a) a.textContent = `${r.ingredients.filter(i => S.checked[i.id]).length}/${r.ingredients.length}`;
  if (b) b.textContent = `${r.steps.filter((_, n) => S.doneSteps[n]).length}/${r.steps.length}`;
}
function keepScroll(fn) {
  const els = ['#stage', '#r-ing', '#r-steps', '.r-main', '.r-pane', '.sheet-body'].map(q => [q, $(q)?.scrollTop || 0]);
  fn();
  els.forEach(([q, top]) => { const el = $(q); if (el) el.scrollTop = top; });
}
function scrollToSec(id) {
  const el = document.getElementById(id), st = $('#stage'), nav = $('.r-jump');
  if (!el) return;
  if (st.classList.contains('split')) { if (id === 'r-tips') { el.scrollIntoView({ block: 'start', behavior: 'smooth' }); return; } if (id === 'r-steps') { const a = el.querySelector('.step.active'); if (a) a.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } return; }
  const top = el.getBoundingClientRect().top - st.getBoundingClientRect().top + st.scrollTop - (nav ? nav.offsetHeight + 8 : 0);
  st.scrollTo({ top, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}
$('#stage').addEventListener('scroll', () => {
  const nav = $('.r-jump'); if (!nav) return;
  const top0 = $('#stage').getBoundingClientRect().top + nav.offsetHeight + 80;
  let cur = 'r-ing';
  ['r-steps'].forEach(id => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < top0) cur = id; });
  return;  // ingredienser och steg är flikar nu
  nav.querySelectorAll('[data-jump]').forEach(b => b.classList.toggle('on', b.dataset.jump === cur));
}, { passive: true });
function refreshSteps() {
  document.querySelectorAll('.step').forEach(li => {
    const n = +li.dataset.step;
    li.classList.toggle('active', S.activeStep === n); li.classList.toggle('done', !!S.doneSteps[n]);
    const b = li.querySelector('[data-done]'); if (b) b.textContent = S.doneSteps[n] ? L('Ångra klar', 'Undo') : L('Klar ✓', 'Done ✓');
  });
  updateCount();
  const a = document.querySelector('.step.active');
  if (a) a.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}
function flashIngredient(id) {
  document.querySelectorAll('.ing.lit').forEach(x => x.classList.remove('lit'));
  const el = document.querySelector(`.ing[data-ing="${CSS.escape(id)}"]`);
  if (!el) return;
  el.classList.add('lit');
  el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  clearTimeout(flashIngredient._t); flashIngredient._t = setTimeout(() => el.classList.remove('lit'), 2400);
}
function saveRecipe() {
  const r = S.current.recipe; if (!r) return;
  const existing = savedRecipe();
  if (existing) {
    Object.assign(existing, stripRecipe(r)); touch(existing);
    toast(L('Ändringarna är sparade i kokboken', 'The changes are saved in the cookbook'));
  } else {
    const rec = { ...stripRecipe(r), id: uid(), savedAt: now(), updatedAt: now(), notes: '', rating: 0, cooked: [] };
    S.data.recipes.push(rec); S.current.recipeSavedId = rec.id;
    toast(L('Sparad i kokboken', 'Saved to the cookbook'));
  }
  S.current.dirty = false; saveData(); saveCurrent(); renderStage();
}

/* ============ Dela och skriva ut ============ */
// Receptet som det ser ut just nu: valda portioner och eventuella byten
function recipeAsShown() {
  const r = S.current.recipe; if (!r) return null;
  const n = portionsFor(r), f = n / (r.servings || 4);
  return { ...r, servings: n, ingredients: r.ingredients.map(i => ({ ...i, amount: scaleAmount(i.amount, f) })), steps: r.steps.map(x => ({ ...x, text: scaleStepText(x.text, f) })) };
}
async function shareRecipe() {
  const r = recipeAsShown(); if (!r || !window.Recept) return;
  let link;
  try { link = new URL('recept/', location.href).href + '#' + await Recept.encode(r); }
  catch { toast(L('Receptet gick inte att dela', 'The recipe could not be shared')); return; }
  if (navigator.share && matchMedia('(pointer: coarse)').matches) {
    try { await navigator.share({ title: r.title, text: L(`${r.title} – recept från Souschefen`, `${r.title} – recipe from Souschefen`), url: link }); return; }
    catch (e) { if (e?.name === 'AbortError') return; }
  }
  try { await navigator.clipboard.writeText(link); toast(L('Länken till receptet är kopierad', 'The recipe link is copied')); }
  catch { prompt(L('Kopiera länken:', 'Copy the link:'), link); }
}
function printRecipe() {
  const r = recipeAsShown(); if (!r || !window.Recept) return;
  let area = document.getElementById('printArea');
  if (!area) { area = document.createElement('div'); area.id = 'printArea'; document.body.appendChild(area); }
  area.innerHTML = Recept.html(r, { lang: S.settings.lang, portions: r.servings });
  document.body.classList.add('printing');
  const done = () => { document.body.classList.remove('printing'); window.removeEventListener('afterprint', done); };
  window.addEventListener('afterprint', done);
  setTimeout(() => window.print(), 50);
}
// Öppna ett recept som någon delat (souschefen.pages.dev/#recept=…). Det sparas inte förrän man trycker Spara.
async function readRecipeLink() {
  const m = location.hash.match(/#recept=(.+)$/);
  if (!m || !window.Recept) return false;
  history.replaceState(null, '', location.pathname + location.search);
  try {
    const r = normalizeRecipe(await Recept.decode(m[1]));
    if (!r) throw new Error('bad');
    const same = S.data.recipes.find(x => recipeKey(x) === recipeKey(r));
    S.current.recipe = r; S.current.recipeSavedId = null; S.current.dirty = false;
    S.checked = {}; S.doneSteps = {}; S.activeStep = null; S.portions = null;
    newSession(); S.chat = []; saveChat(); saveCurrent();
    LS.set('fk.lastView', 'recipe');
    if (S.settings.onboarded && S.route?.view !== 'login') go('recipe');
    toast(same ? L('Delat recept öppnat – det finns redan en rätt med samma namn i kokboken', 'Shared recipe opened – there is already a dish with the same name in the cookbook')
      : L('Delat recept öppnat – spara det om du vill ha det i kokboken', 'Shared recipe opened – save it to keep it in the cookbook'), 4000);
    return true;
  } catch { toast(L('Det delade receptet gick inte att läsa', 'The shared recipe could not be read')); return false; }
}

function prefsChanged(quiet) {
  S.data.textUpdatedAt = now(); saveData(); renderStatus();
  if (S.route.view === 'settings') refreshSummaries();
  if (!quiet) { clearTimeout(prefsChanged._t); prefsChanged._t = setTimeout(() => toast(L('Sparat', 'Saved')), 400); }
}

/* ============ Statusrad / snabbval ============ */
function statusLabel() {
  const d = dayInfo(), P = S.data.prefs, t = todayTime();
  const day = d.weekend ? L('Helg', 'Weekend') : L('Vardag', 'Weekday');
  return { short: `${day} · ${t.label}`, tiny: t.label, day, long: `${day}${d.manual ? '' : ' (auto)'} · ${t.label} · ${P.portions} ${L('port', 'serv')}` };
}
function renderStatus() {
  const b = $('#statusBtn'); if (!b) return;
  const l = statusLabel();
  b.innerHTML = `<span class="long">${esc(l.long)}</span><span class="short">${esc(l.short)}</span><span class="tiny">${esc(l.tiny)}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`;
  const pop = $('#statusPop');
  if (!pop.hidden) pop.innerHTML = statusPopHtml();
}
function statusPopHtml() {
  const P = S.data.prefs, m = dayMode(), d = dayInfo(), t = todayTime();
  return `<div class="field"><label>${L('Idag är det', 'Today is')}</label><div class="seg" role="group">${[['auto', `Auto (${dayName().slice(0, 3)})`], ['vardag', L('Vardag', 'Weekday')], ['helg', L('Helg', 'Weekend')]].map(([k, l]) => `<button type="button" data-day="${k}" aria-pressed="${m === k}">${l}</button>`).join('')}</div></div>
    <div class="field"><label>${L('Tid idag', 'Time today')}</label><div class="chips">${TIMES.map(([k, l]) => `<button type="button" class="chip opt" data-time="${k}" aria-pressed="${t.key === k}">${tv(l)}${k === t.def ? ' ·&nbsp;' + L('standard', 'default') : ''}</button>`).join('')}</div>
      <span class="hint">${L(`${d.weekend ? 'Helg' : 'Vardag'}ens standard är ${timeLabel(t.def)}. Ändras under Inställningar.`, `The ${d.weekend ? 'weekend' : 'weekday'} default is ${timeLabel(t.def)}. Change it under Settings.`)}</span></div>
    <div class="field"><label>${L('Portioner', 'Servings')}</label><div class="stepper"><button type="button" data-portions="-1" aria-label="${L('Färre portioner', 'Fewer servings')}">−</button><output>${P.portions}</output><button type="button" data-portions="1" aria-label="${L('Fler portioner', 'More servings')}">+</button></div></div>
    <p class="hint" style="margin:0 0 10px">${L(`Dag och tid gäller resten av dagen, sedan automatiskt igen. Portioner sparas tills du ändrar.`, `Day and time apply for the rest of the day, then return to automatic. Servings stay until you change them.`)}</p>
    <button class="ghost small" data-go="settings">${L('Alla inställningar', 'All settings')}</button>`;
}
function toggleStatusPop(open) {
  const pop = $('#statusPop'), b = $('#statusBtn');
  open = open ?? pop.hidden;
  pop.hidden = !open; b.setAttribute('aria-expanded', String(open));
  if (open) pop.innerHTML = statusPopHtml();
}
$('#statusBtn').addEventListener('click', e => { e.stopPropagation(); toggleStatusPop(); });
$('#statusPop').addEventListener('click', e => {
  e.stopPropagation();
  const t = e.target;
  const dd = t.closest('[data-day]');
  if (dd) { S.settings.dayMode = { mode: dd.dataset.day, date: new Date().toDateString() }; S.settings.timeOverride = null; saveSettings(); renderStatus(); if (['home', 'settings'].includes(S.route.view)) renderStage(); return; }
  const tm = t.closest('[data-time]');
  if (tm) { const v = tm.dataset.time; S.settings.timeOverride = v === todayTime().def ? null : { val: v, date: new Date().toDateString() }; saveSettings(); renderStatus(); if (S.route.view === 'home') renderStage(); return; }
  const ps = t.closest('[data-pset]');
  if (ps) { S.data.prefs[ps.dataset.pset] = ps.dataset.val; prefsChanged(true); if (S.route.view === 'settings') renderStage(); return; }
  const pp = t.closest('[data-portions]');
  if (pp) { const P = S.data.prefs; P.portions = Math.max(1, Math.min(20, P.portions + +pp.dataset.portions)); prefsChanged(true); if (S.route.view === 'settings') renderStage(); return; }
  if (t.closest('[data-go]')) toggleStatusPop(false);
});
document.addEventListener('click', e => { if (!e.target.closest('#statusPop') && !$('#statusPop').hidden) toggleStatusPop(false); });

/* ============ Timers ============ */
let audioCtx;
function startTimer(label, minutes) {
  S.timers.push({ id: uid(), label, end: Date.now() + minutes * 60000, done: false });
  try { audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)(); audioCtx.resume(); } catch { }
  toast(L(`Timer startad: ${fmtMin(minutes)}`, `Timer started: ${fmtMin(minutes)}`));
  tickTimers();
}
function beep() {
  try {
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.frequency.value = 880; o.connect(g); g.connect(audioCtx.destination);
    g.gain.setValueAtTime(0.25, audioCtx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.6);
    o.start(); o.stop(audioCtx.currentTime + 0.6);
  } catch { }
  if (navigator.vibrate) navigator.vibrate([300, 150, 300]);
}
function tickTimers() {
  const el = $('#timers');
  el.innerHTML = S.timers.map(t => {
    const left = Math.max(0, Math.round((t.end - Date.now()) / 1000));
    if (left === 0 && !t.done) { t.done = true; beep(); toast(L(`${t.label}: tiden är ute!`, `${t.label}: time's up!`), 5000); }
    if (t.done && Date.now() % 4000 < 1000) beep();
    const mm = Math.floor(left / 60), ss = String(left % 60).padStart(2, '0');
    return `<button class="timer-chip ${t.done ? 'done' : ''}" data-tid="${t.id}" title="${L('Tryck för att stänga', 'Tap to close')}">${esc(t.label)} ${t.done ? L('klar!', 'done!') : `${mm}:${ss}`}</button>`;
  }).join('');
}
setInterval(() => { if (S.timers.length) tickTimers(); }, 1000);
let pollTick = 0;
setInterval(() => {
  if (document.visibilityState !== 'visible') return;
  pollTick++;
  const fast = $('#app').dataset.chat === 'open' || S.route.view === 'recipe';
  if (fast ? pollTick % 2 === 0 : pollTick % 4 === 0) syncNow();
}, 5000);
$('#timers').addEventListener('click', e => {
  const b = e.target.closest('[data-tid]'); if (!b) return;
  const t = S.timers.find(x => x.id === b.dataset.tid);
  if (t && (t.done || confirm(L(`Stoppa timern "${t.label}"?`, `Stop the timer "${t.label}"?`)))) { S.timers = S.timers.filter(x => x !== t); tickTimers(); }
});

/* ============ Skärmen vaken ============ */
let wakeLock = null;
async function updateWakeLock() {
  try {
    if (S.route.view === 'recipe' && 'wakeLock' in navigator && document.visibilityState === 'visible') {
      if (!wakeLock) { wakeLock = await navigator.wakeLock.request('screen'); wakeLock.addEventListener('release', () => { wakeLock = null; }); }
    } else if (wakeLock) { await wakeLock.release(); wakeLock = null; }
  } catch { wakeLock = null; }
}

/* ============ Synk via GitHub Gist ============ */
function setSync(state, title = '') { S.sync.state = state; const el = $('#sync'); el.textContent = tv(state); el.title = title; }
function scheduleSync() {
  if (window.Cloud?.active()) { Cloud.queueWrite(); return; }
  if (!S.settings.ghToken || !S.settings.gistId) return;
  clearTimeout(S.sync.timer); S.sync.timer = setTimeout(() => syncNow(), 1500);
}
function gh(path, opts = {}) {
  return fetch('https://api.github.com' + path, {
    ...opts, headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${S.settings.ghToken}`, 'X-GitHub-Api-Version': '2022-11-28', ...(opts.body ? { 'Content-Type': 'application/json' } : {}) },
  });
}
async function testAI() {
  const p = S.settings.provider;
  if (!S.settings[p === 'claude' ? 'claudeKey' : 'geminiKey'] && !(p === 'gemini' && window.Cloud?.geminiKey())) return L('Ingen nyckel ännu', 'No key yet');
  const sysBackup = S.chat; S.chat = [{ role: 'user', text: 'Test: svara bara med reply "OK".' }];
  try { await callModel(); return L('✓ Souschefen svarar', '✓ The sous-chef is responding'); }
  catch (e) { return '✗ ' + (e.message === 'NOKEY' ? L('Ingen nyckel', 'No key') : e.message); }
  finally { S.chat = sysBackup; }
}
async function findOrCreateGist() {
  try {
    const res = await gh('/gists?per_page=100');
    if (res.ok) {
      const list = await res.json();
      const g = list.find(x => x.files && x.files[DATA_FILE]);
      if (g) { S.settings.gistId = g.id; saveSettings(); await syncNow(); return; }
    } else if (res.status === 401) { setSync('Fel token'); return; }
  } catch { /* skapa ny nedan */ }
  await createGist();
}
async function connectAll() {
  S.aiStatus = L('Testar…', 'Testing…'); renderStage();
  const jobs = [testAI().then(r => { S.aiStatus = r; })];
  if (S.settings.ghToken) jobs.push(S.settings.gistId ? syncNow() : findOrCreateGist());
  else setSync('');
  await Promise.all(jobs);
  if (S.route.view === 'settings') renderStage();
  toast(S.aiStatus.startsWith('✓') ? L('Allt är kopplat', 'Everything is connected') : L('Kolla kopplingen', 'Check the connection'));
}
async function createGist() {
  if (!S.settings.ghToken) { toast(L('Lägg in en GitHub-token först', 'Add a GitHub token first')); return; }
  setSync('Skapar…');
  const res = await gh('/gists', { method: 'POST', body: JSON.stringify({ description: 'Souschefen – kokbok', public: false, files: { [DATA_FILE]: { content: JSON.stringify(S.data, null, 1) } } }) });
  const j = await res.json().catch(() => ({}));
  if (!res.ok) { setSync('Synk misslyckades', j.message || ''); toast(L('Kunde inte skapa: ', 'Could not create: ') + (j.message || res.status)); return; }
  S.settings.gistId = j.id; saveSettings(); setSync('Synkad'); toast(L('Delad kokbok skapad', 'Shared cookbook created')); renderStage();
}
let syncing = false;
function afterMerge() {
  renderStatus();
  const ss = S.data.session;
  if (S.route.view === 'recipe' && ss && ss.id === S.current.sessionId && ss.device !== S.settings.deviceId) {
    // Samma matlagning pågår på annan enhet: ta in bockar, steg och chatt
    applySession(ss); keepScroll(renderStage); renderChat(true);
  } else if (['book', 'home', 'settings'].includes(S.route.view)) {
    const ae = document.activeElement;
    if (!(ae && ae.matches && ae.matches('input, textarea') && $('#stage').contains(ae))) renderStage();
  }
  if (applyRemoteChat()) { renderChat(true); if ($('#app').dataset.chat !== 'open') $('#chatDot').hidden = false; }
}
async function syncNow(manual) {
  if (window.Cloud?.active()) return;
  if (!S.settings.ghToken || !S.settings.gistId || syncing) return;
  syncing = true; setSync('Synkar…');
  try {
    const res = await gh('/gists/' + S.settings.gistId);
    const j = await res.json();
    if (!res.ok) throw new Error(j.message || res.status);
    const f = j.files?.[DATA_FILE];
    let remote = null;
    if (f) {
      const txt = f.truncated ? await (await fetch(f.raw_url)).text() : f.content;
      try { remote = JSON.parse(txt); } catch { remote = null; }
    }
    const before = canon(S.data);
    if (remote) mergeData(remote);
    LS.set('fk.data', S.data);
    const merged = canon(S.data);
    if (!remote || merged !== canon(Object.assign(freshData(), remote))) {
      const up = await gh('/gists/' + S.settings.gistId, { method: 'PATCH', body: JSON.stringify({ files: { [DATA_FILE]: { content: JSON.stringify(S.data, null, 1) } } }) });
      if (!up.ok) { const e = await up.json().catch(() => ({})); throw new Error(e.message || up.status); }
    }
    setSync('Synkad', L('Senast ', 'Last ') + new Date().toLocaleTimeString(LOCALE()));
    if (before !== merged) afterMerge();
    if (manual) toast(L('Kokboken är synkad', 'The cookbook is synced'));
  } catch (e) {
    setSync('Synk misslyckades', String(e.message || e));
    if (manual) toast(L('Synk misslyckades: ', 'Sync failed: ') + (e.message || e));
  } finally { syncing = false; }
}
function canon(d) {
  const recipes = (d.recipes || []).slice().sort((a, b) => a.id.localeCompare(b.id)).map(r => r.id + '|' + (r.updatedAt || ''));
  const memory = (d.memory || []).map(m => m.id + '|' + (m.updatedAt || '')).sort();
  return JSON.stringify([d.textUpdatedAt, recipes, memory, Object.keys(d.deleted || {}).sort(), d.session?.updatedAt || '', d.chatSync?.updatedAt || '', (d.history || []).map(h => h.id + '|' + h.viewedAt)]);
}
function mergeData(remote) {
  const L = S.data, R = Object.assign(freshData(), remote || {});
  const newer = (a, b) => (a?.updatedAt || a?.savedAt || '') >= (b?.updatedAt || b?.savedAt || '') ? a : b;
  const deleted = { ...(R.deleted || {}), ...(L.deleted || {}) };
  const byId = new Map();
  [...(R.recipes || []), ...(L.recipes || [])].forEach(r => { const e = byId.get(r.id); byId.set(r.id, e ? newer(e, r) : r); });
  L.recipes = [...byId.values()].filter(r => !deleted[r.id] || (r.updatedAt || '') > deleted[r.id]).sort((a, b) => a.id.localeCompare(b.id));
  const mem = new Map();
  [...(R.memory || []), ...(L.memory || [])].forEach(m => { const e = mem.get(m.id); mem.set(m.id, e ? newer(e, m) : m); });
  L.memory = [...mem.values()].sort((a, b) => (a.at || '').localeCompare(b.at || ''));
  if (R.prefs && ((R.textUpdatedAt || '') > (L.textUpdatedAt || '') || (String(L.textUpdatedAt || '').startsWith('1970') && !String(R.textUpdatedAt || '').startsWith('1970')) || (String(L.textUpdatedAt || '').startsWith('1970') && String(R.textUpdatedAt || '').startsWith('1970') && !HAD_DATA))) { L.instructions = R.instructions; L.profile = R.profile; if (R.prefs) L.prefs = Object.assign(JSON.parse(JSON.stringify(DEFAULT_PREFS)), L.prefs || {}, R.prefs); L.textUpdatedAt = R.textUpdatedAt; }
  L.deleted = deleted;
  if (R.session && (!L.session || (R.session.updatedAt || '') > (L.session.updatedAt || ''))) L.session = R.session;
  if (R.chatSync && (!L.chatSync || (R.chatSync.updatedAt || '') > (L.chatSync.updatedAt || ''))) L.chatSync = R.chatSync;
  const hm = new Map();
  [...(R.history || []), ...(L.history || [])].forEach(h => { const k = recipeKey(h.recipe); const e = hm.get(k); if (!e || (h.viewedAt || '') > (e.viewedAt || '')) hm.set(k, h); });
  L.history = [...hm.values()].sort((a, b) => (b.viewedAt || '').localeCompare(a.viewedAt || '')).slice(0, 30);
  migrateData();
}
async function copyShareLink() {
  const payload = { geminiKey: S.settings.geminiKey, claudeKey: S.settings.claudeKey, provider: S.settings.provider, ghToken: S.settings.ghToken, gistId: S.settings.gistId };
  const link = location.origin + location.pathname + '#koppla=' + btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
  try { await navigator.clipboard.writeText(link); toast(L('Länken är kopierad', 'The link is copied')); }
  catch { prompt(L('Kopiera länken:', 'Copy the link:'), link); }
}
function readShareLink() {
  const m = location.hash.match(/#koppla=([^&]+)/);
  if (!m) return;
  try {
    const p = JSON.parse(decodeURIComponent(escape(atob(m[1]))));
    Object.keys(p).forEach(k => { if (p[k]) S.settings[k] = p[k]; });
    saveSettings(); toast(L('Enheten är kopplad till Souschefen', 'This device is connected to Souschefen'));
  } catch { toast(L('Kopplingslänken gick inte att läsa', 'The connection link could not be read')); }
  history.replaceState(null, '', location.pathname);
}

/* ============ Tema & start ============ */
function applyTheme() {
  const t = S.settings.theme;
  if (t === 'auto') document.documentElement.removeAttribute('data-theme');
  else document.documentElement.dataset.theme = t;
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') { syncNow(); updateWakeLock(); }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && $('#app').dataset.chat === 'open' && document.activeElement?.closest('#chat')) openChat(false);
});

readShareLink();
applyStaticLang();
applyTheme();
renderStatus();
if (HAD_DATA && !S.settings.onboarded) { S.settings.onboarded = true; saveSettings(); }
if (S.settings.geminiKey && !S.settings.onboarded) { S.settings.onboarded = true; saveSettings(); }
// Appen har flyttat till Cloudflare Pages. Skicka vidare från den gamla adressen –
// men bara när inget osparat ligger kvar lokalt (annars: be om inloggning först så att datan följer med).
const NEW_HOME = 'https://souschefen.pages.dev/';
const OLD_HOST = !!NEW_HOME && location.hostname === 'carlhedin-droid.github.io';
if (OLD_HOST) {
  let hasLocal = false, inCloud = false;
  try { hasLocal = !!localStorage.getItem('fk.data'); inCloud = localStorage.getItem('fk.cloudSynced') === '1'; } catch { }
  if (!hasLocal || inCloud) location.replace(NEW_HOME + location.search + location.hash);
}
function movedNote() {
  return OLD_HOST ? `<div class="sync-note err"><strong>${L('Souschefen har flyttat till', 'Souschefen has moved to')} <a href="${NEW_HOME}">souschefen.pages.dev</a>.</strong> ${L('Logga in här först och skapa eller gå med i er familj, så följer kokboken och historiken på den här enheten med. Sedan skickas du vidare automatiskt.', 'Sign in here first and create or join your family, so the cookbook and history on this device come along. You will then be redirected automatically.')}</div>` : '';
}
function startView() { return !S.settings.onboarded ? 'welcome' : S.current.recipe && LS.get('fk.lastView', '') === 'recipe' ? 'recipe' : 'home'; }
if (window.Cloud?.configured()) { Cloud.init(); go(Cloud.signedInHint() ? startView() : 'login'); }
else go(startView());
renderChat(true);
syncNow();
readRecipeLink();
window.addEventListener('hashchange', () => { if (/^#recept=/.test(location.hash)) readRecipeLink(); });

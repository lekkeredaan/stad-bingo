// ── Firebase config ───────────────────────────────────────────────────────────
// 👇 Vul hier de URL van jouw Firebase Realtime Database in
const DB_URL = 'https://stad-bingo-default-rtdb.europe-west1.firebasedatabase.app';

// Als DB_URL niet is ingesteld → lokale modus (geen Firebase vereist)
const LOCAL_MODE = DB_URL.includes('YOUR-PROJECT');

// ── Verzilvercodes & admin ──────────────────────────────────────────────────────
// Masterscode werkt altijd (geen verzilvering/verloop) en ontgrendelt het adminpaneel.
// De code staat niet meer hier maar wordt op de server gecontroleerd (/api/check-master).
const HOUR         = 60 * 60 * 1000;
const VALIDITY_MS  = 72 * HOUR; // codes en lobby's zijn 72 uur geldig na verzilvering

// ── Media-upload (foto + video) ─────────────────────────────────────────────────
// Directe unsigned upload naar Cloudinary (browser → Cloudinary), zodat ook grote
// telefoonvideo's werken zonder de ~10MB serverlimiet.
const CLOUD_NAME    = 'dxgedixra';
const UPLOAD_PRESET = 'lockout_bingo';
const MAX_VIDEO_SEC = 300; // 5 min — sommige opdrachten duren langer dan een snelle clip

// ── Icon library ──────────────────────────────────────────────────────────────

/* Mode card icons — amber line art, 36 × 36 */
const ICONS = {
  family: `<svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="#e89520" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="10" cy="9" r="3.5"/>
    <path d="M4 27v-4a6 6 0 0 1 12 0v4"/>
    <circle cx="26" cy="9" r="3.5"/>
    <path d="M20 27v-4a6 6 0 0 1 12 0v4"/>
    <circle cx="18" cy="15.5" r="2.8"/>
    <path d="M13.5 27v-3a4.5 4.5 0 0 1 9 0v3"/>
  </svg>`,

  kids: `<svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="#e89520" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="18" cy="13.5" r="9.5"/>
    <path d="M18 23v6"/>
    <path d="M15 28.5q3 2.5 6 0"/>
    <circle cx="14" cy="12.5" r="1.5" fill="#e89520" stroke="none"/>
    <circle cx="22" cy="12.5" r="1.5" fill="#e89520" stroke="none"/>
    <path d="M15.5 18q2.5 2 5 0"/>
  </svg>`,

  adult18: `<svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="#e89520" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12 5h12l-4 13h-4L12 5z"/>
    <line x1="18" y1="18" x2="18" y2="28"/>
    <path d="M13 28h10"/>
    <circle cx="15.5" cy="11" r="1.3" fill="#e89520" stroke="none"/>
    <circle cx="21" cy="8.5" r="1.1" fill="#e89520" stroke="none"/>
    <circle cx="19.5" cy="15" r="1" fill="#e89520" stroke="none"/>
  </svg>`,

  adults: `<svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="#e89520" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <rect x="2" y="19" width="7" height="13" rx="1.5"/>
    <rect x="10" y="13" width="7" height="19" rx="1.5"/>
    <rect x="18" y="7" width="9" height="25" rx="1.5"/>
    <rect x="28" y="16" width="6" height="16" rx="1.5"/>
    <path d="M1 32h34"/>
    <path d="M22.5 4v3M20.5 5.5h4"/>
  </svg>`,

  loco: `<svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="#e89520" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M18 3l2.5 6.5L27 8l-4.5 5.5L26 20l-6.5-3L13 22l1.5-7L9 11l6.5-.5z" fill="#e89520" fill-opacity=".18"/>
    <path d="M18 3l2.5 6.5L27 8l-4.5 5.5L26 20l-6.5-3L13 22l1.5-7L9 11l6.5-.5z"/>
    <path d="M6 26c2-3 5-2 7-4" stroke-linecap="round"/>
    <path d="M30 26c-2-3-5-2-7-4" stroke-linecap="round"/>
    <path d="M12 30c1-2 3-3 6-3s5 1 6 3" stroke-linecap="round"/>
    <circle cx="13" cy="13" r="1.2" fill="#e89520" stroke="none"/>
    <circle cx="25" cy="16" r="1" fill="#e89520" stroke="none"/>
    <circle cx="9" cy="22" r=".9" fill="#e89520" stroke="none"/>
  </svg>`,

  custom: `<svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="#e89520" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M24 5l7 7-18 18H6v-7L24 5z"/>
    <path d="M20 9l7 7"/>
    <path d="M6 25l5 5"/>
    <path d="M3 33l3-7 4 4z" fill="#e89520"/>
  </svg>`,
};

/* Inline button icons — inherits currentColor, used via innerHTML */
const BTN = {
  camera:  `<svg width="15" height="15" viewBox="0 0 15 15" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;margin-right:5px;flex-shrink:0"><rect x="1" y="4.5" width="13" height="9" rx="2"/><circle cx="7.5" cy="9" r="2.3"/><path d="M5 4.5l1-2h3l1 2"/><circle cx="12" cy="6.8" r=".7" fill="currentColor" stroke="none"/></svg>`,
  camSm:   `<svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><rect x=".5" y="3" width="9" height="6.5" rx="1.5"/><circle cx="5" cy="6.2" r="1.6"/><path d="M3.2 3l.8-1.5h2l.8 1.5"/></svg>`,
};

// ── Data ──────────────────────────────────────────────────────────────────────

const MODES = [
  { id: 'family',  icon: ICONS.family,  name: 'Familie',     desc: 'Leuk voor alle leeftijden' },
  { id: 'kids',    icon: ICONS.kids,    name: 'Kids',        desc: 'Speciaal voor kinderen' },
  { id: 'adults',  icon: ICONS.adults,  name: 'Volwassenen', desc: 'Uitdagend, geen vieze content' },
  { id: 'adult18', icon: ICONS.adult18, name: '18+',         desc: 'Vrijgezellenfeest & teamuitjes' },
  { id: 'loco',    icon: ICONS.loco,    name: 'KNETTERGEK',  desc: 'Voor wie geen schaamte meer heeft' },
  { id: 'custom',  icon: ICONS.custom,  name: 'Vrij',        desc: 'Eigen opdrachten invoeren' },
];

// Sticker-stijl per spelmodus: accentkleur + sprite-icoon
const MODE_STYLE = {
  family:  { c: '--lb-orange', icon: 'lb-fam' },
  kids:    { c: '--lb-teal',   icon: 'lb-kite' },
  adults:  { c: '--lb-green',  icon: 'lb-target' },
  adult18: { c: '--lb-purple', icon: 'lb-glass' },
  loco:    { c: '--lb-pink',   icon: 'lb-spark' },
  custom:  { c: '--lb-amber',  icon: 'lb-pencil' },
};

// Bepaal het opdrachttype (kleur + glyph) uit de opdrachttekst
function tileType(text) {
  const t = (text || '').trim().toLowerCase();
  if (/^(foto|selfie|groepsfoto)/.test(t) || /foto/.test(t.slice(0, 22))) return { cls: 'lb-tile--cam',  icon: 'lb-cam' };
  if (/^vraag/.test(t))                                                    return { cls: 'lb-tile--ask',  icon: 'lb-ask' };
  return { cls: 'lb-tile--find', icon: 'lb-find' };
}

const TASKS = {
  family: [
    'Maak een foto met een hond','Vind een bankje en ga zitten','Foto met iemand in een felle kleur',
    'Vind een bloem buiten','Foto met een fiets','Zwaai naar een vreemde — krijg een zwaai terug',
    'Vind iets ronds buiten','Selfie met een boom','Koop iets voor minder dan €1','Vind een rood voertuig',
    'Foto van een dier','Vraag iemand hoe laat het is','Winkel met een grappige naam',
    'Foto bij een brievenbus','Vind iemand met een hoed','Foto van iets blauw',
    'Vind een fontein of waterpartij','Gekke pose voor een gebouw','Vind iets ouder dan 50 jaar',
    'Groepsfoto met drie mensen','Foto bij een straatnaambord','Doe iemand na die je ziet',
    'Vind een paraplu','Foto van iets groen','Koop een snoepje en eet het op',
    'Vind een kind dat speelt','Foto van een mooie gekleurde deur','Vind iemand met zonnebril',
    'Groepsfoto met vijf mensen','Vind een kat','Foto op een brug','Vind iets van hout buiten',
    'Ga zitten op een terras','Selfie bij winkelingang','Vind iets geel',
    'Foto met iemand ouder dan 60','Vind een speelplaats','Foto van het hoogste gebouw dat je ziet',
    'Vind iemand met koptelefoon','Foto van een standbeeld of kunstwerk','Vind een glazen gebouw',
    'Vraag iemand een caféaanbeveling','Foto met grappig opschrift','Vind een straat zonder auto\'s',
    'Foto van jezelf in een spiegelruit','Vind iets oranje','Foto van een kerk of historisch gebouw',
    'Vind een ijskar','Maak een schaduwfoto','Maak een foto van iets symmetrisch',
    'Vind een speelgoedwinkel','Foto bij een ijssalon','Vind iets met een hartje erop',
    'Foto van een brandweerauto of politieauto','Vind een muurschildering','Foto met iemand die een bril draagt',
    'Vind een wenteltrap','Foto van een kerktoren','Vind een dierenwinkel','Foto bij een visvijver',
    'Vind iets wat drijft op water','Foto van een molen','Vind een speeltuintje met een schommel',
    'Foto met een opa of oma (vraag het netjes)','Vind een fietsenstalling met minstens 10 fietsen',
    'Foto van iets met wieltjes erop dat geen voertuig is','Vind een bibliotheek','Foto bij een uitgestald terras',
    'Vind iets dat naar bloemen ruikt','Foto van een schip of boot','Vind een muur met klimop',
    'Foto bij een groentenkraam','Vind iemand die honden uitlaat','Foto van een vlag',
    'Vind een put of brandkraan','Foto bij een markt','Vind een bankje gemaakt van steen',
    'Foto van een raam met luiken','Vind een speelautomaat','Foto bij een carrousel',
    'Vind iets dat tikt of piept','Foto van een lantaarnpaal','Vind een straat met kinderhoofdjes (kasseien)',
    'Foto bij een waterput','Vind een buurtwinkel','Foto van een vogel op een dak',
    'Vind iets met een pijl erop','Foto bij een speelplek voor peuters','Vind een hek met een hangslot erop',
    'Foto van twee gebouwen die op elkaar lijken','Vind een trap met meer dan 10 treden',
    'Foto bij een fontein zonder water','Vind iemand die aan het skaten of fietsen is',
    'Foto van een huis met een puntdak','Vind een speelgoed dat is achtergelaten op straat',
    'Foto bij een kringloopwinkel','Vind een straatlamp die nog overdag aan is',
    'Foto van een geparkeerde caravan','Vind een container met graffiti erop',
  ],
  kids: [
    'Vind een hond en geef hem een aai','Foto van iets roze','Vind een vogel',
    'Raap afval op en gooi het weg','Grappig gezicht voor de camera','Vind iets groter dan jijzelf',
    'Foto met iemand die lacht','Rol over het gras','Foto van jouw schoenen naast andermans schoenen',
    'Vind een regenboogkleur buiten','Klim op iets en maak een foto','Vind iets dat je nog nooit zag',
    'Foto met een heel dikke boom','Zoek een vlinder of lieveheersbeestje','Tekening op de grond',
    'Gooi een muntje in een fontein','Vind iemand met een grappige tas','Doe een dansje in het openbaar',
    'Vind iets met wielen','Foto van iets dat je lekker vindt','Vind een ijskar of snackbar',
    'Foto van een vliegtuig in de lucht','Vind iemand met krullen','Foto van iets super klein',
    'Vind een put of rioolrooster','Vind iets met een getal erop','Foto van je favoriete etalage',
    'Vind iets met stippen','Zing een liedje buiten','Foto van iets doorschijnend',
    'Vind iemand die hardloopt','Foto van heel veel treden','Vind iets dat beweegt zonder motor',
    'Foto van iets hartvormig','Vind een bakker en ruik de geur','Foto van iets dat je bang maakt',
    'Vind iets roestig','Foto terwijl je springt','Vind iets eetbaars in de natuur',
    'Foto van iets paars','Vind een regenplas en spring erin','Maak een foto van iets met strepen',
    'Doe een handstand ergens','Vind een bushalte','Foto van een tunnel of doorgang',
    'Vind iets met een smiley erop','Foto met iemand die een fiets heeft',
    'Maak een schaduwfiguur','Vind iets glimmends','Foto van iets heel groots','Vind iets met een grappige vorm',
    'Maak een sprongetje en foto het moment in de lucht','Vind iets dat naar chocolade ruikt',
    'Doe je beste robotdans','Vind een blaadje in de vorm van een hart',
    'Maak een grappig geluid en film de reactie van je team','Vind iets wat je kan laten stuiteren',
    'Doe alsof je een kikker bent en hop drie keer','Vind een steentje dat op een dier lijkt',
    'Maak een gekke wandeling (zoals een eend)','Vind iets met je lievelingskleur',
    'Tel hardop tot 10 in een rare stem','Vind een wolk die op iets lijkt en maak een foto',
    'Doe een dansje met je schaduw','Vind iets dat je kan verzamelen (steentje, blaadje, etc.)',
    'Maak een knuffelfoto met je team','Vind een vogel en luister naar zijn geluid',
    'Doe een wedstrijdje hinkelen','Vind iets dat glanst in de zon',
    'Maak een grappige stem-imitatie','Vind iets met meer dan 4 wielen',
    'Doe een spinnetje (3 keer ronddraaien) zonder duizelig te worden','Vind een blad dat groter is dan je hand',
    'Maak een vriendschapsknoop met gras','Vind iets dat je kan ruiken zonder het aan te raken',
    'Doe een dierengeluid en laat iemand raden welk dier','Vind een wolkenpartij die regen voorspelt',
    'Maak een toren van steentjes','Vind iets wat je aan het strand zou kunnen vinden',
    'Doe een gekke groet naar de camera','Vind een huis met een schoorsteen',
    'Maak een geheime handdruk met je team','Vind iets met vlekken erop',
    'Doe een wedstrijdje wie het langst op één voet kan staan','Vind een speeltoestel dat draait',
    'Maak een tekening in het zand of stof','Vind iets dat je kan blazen (zoals een pluisje)',
    'Doe een mini-theatershow van 10 seconden','Vind een schaduw die op iets lijkt',
    'Maak een wedstrijdje wie het snelst kan knipogen','Vind een plek waar je kan echoën',
    'Doe een superheld-pose','Vind iets met een ster erop',
    'Maak een grappig zelfportret met je vingers','Vind een trap die je kan optellen',
    'Doe een wedstrijdje wie het langst kan lachen zonder geluid','Vind iets dat naar verf ruikt',
    'Maak een dansje met alleen je handen','Vind een speeltuin met minstens 3 toestellen',
  ],
  adult18: [
    // Makkelijk
    'Maak een foto terwijl je een vreemde knuffelt',
    'Maak een foto van jezelf terwijl je in een winkelwagentje zit',
    'Vraag een voorbijganger om een mop te vertellen en neem het op',
    'Maak een menselijke piramide van drie mensen',
    'Doe de Macarena in een supermarkt en film het',
    'Maak een foto van een verkeersbord dat begint met de letter B',
    'Fotografeer jezelf op een schommel',
    'Vraag een vreemde om je op de rug te dragen',
    'Maak een teamfoto waarbij iedereen een zonnebril draagt',
    'Maak een slinger van 12 schoenen aan elkaar',
    'Lak je nagels en fotografeer het resultaat',
    'Eet een lokale lekkernij en maak een foto',
    'Blaas een ballon op tot het knapt',
    'Maak een mummie van een teamgenoot met toiletpapier',
    'Geef een teamgenoot een moddermasker',
    'Neem een roltrap in de verkeerde richting en film het',
    'Doe een koprol in het openbaar',
    'Klim op een klimrek en maak een foto',
    'Verzamel 10 grassprieten en leg ze van groot naar klein',
    'Aai een kat en maak een foto',
    // Gemiddeld
    'Laat een vreemde een gezicht op je hand tekenen',
    'Organiseer een mini-danswedstrijd op straat',
    'Maak een foto terwijl je een vreemde helpt met boodschappen dragen',
    'Zoek een straatmuzikant en zing een duet',
    'Sta op één been op een brug en maak een foto',
    'Doe een trucje met de hond van een vreemde en film het',
    'Maak een groepsfoto in de etalage van een winkel',
    'Doe een korte workout in een park en neem het op',
    'Maak een foto terwijl je op een boomtak zit',
    'Vraag een vreemde om een grappig gezicht te trekken en maak een foto samen',
    'Maak en draag een hoed van aluminiumfolie',
    'Houd een bord vast met "Gratis knuffels" en geef knuffels aan vreemden',
    'Bied voorbijgangers gratis koffie aan uit een thermoskan',
    'Doe Mentos in een fles cola en drink zo veel mogelijk voor het overloopt',
    'Ga touwtjespringen voor een winkel',
    'Geef een roos aan drie vrouwen',
    'Eet een wortel in de supermarkt',
    'Bel bij iemand aan en zeg bij het openen: "oh, ik ben vergeten te rennen"',
    'Drink een biertje met een lokaal voetbalteam in hun kantine',
    'Bestel bij McDonald\'s een cheeseburger zonder broodje, burger, saus, uitjes en augurk',
    'Tap een biertje en fotografeer het',
    'Trakteer een vreemde op een ijsje',
    'Neem een flinke hap sambal en neem het op',
    'Spot een driewieler en maak een foto',
    'Ruil een briefje van €10 in voor losse munten',
    'Peuter in je neus en eet het op',
    // Uitdagend
    'Vraag een lokale politieagent om samen op de foto te gaan',
    'Fotografeer jezelf terwijl je in een fontein staat',
    'Vraag een voorbijganger om je een make-over te geven',
    'Zing een liedje op een drukke plek in {stad} en film het',
    'Fotografeer jezelf terwijl je een straatkunstwerk nabootst',
    'Geef een wildvreemde een handmassage en neem het op',
    'Drink een glas vers gemolken melk met een koe op de achtergrond',
    'Vraag een schilder of je een stukje mag schilderen',
    'Kus een kikker',
    'Doe 50 push-ups in het openbaar op film',
    'Bouw een zo hoog mogelijke toren van willekeurige spullen',
    'Koop een haring met uitjes op de markt en eet hem ter plekke op',
    'Vraag een terrasbezoeker om een toost uit te brengen op je team',
    'Doe een 10 seconden plank in het midden van een drukke straat',
    'Vraag een vreemde om je groepsfoto te maken terwijl jullie een gekke pose doen met alle teamleden',
    'Roep luid BINGO in een bibliotheek in {stad}',
    'Maak een ritje op een kinderfiets door {stad}',
    'Loop op hakken een drogist binnen en vraag om blarenpleisters',
    'Zing een lied in de lift terwijl vreemden mee instappen',
    'Doe een bodyshot bij een teamgenoot',
    'Probeer bij een pizzeria een pizza te bakken',
    'Eet een Madame Jeanette peper en kauw er minimaal 10 seconden op',
    'Win van het andere team met armpje drukken',
    'Blaf naar een hond totdat je reactie krijgt',
    'Ga op een yogamat yoga doen op een drukke plek in {stad} totdat iemand reageert',
    'Vang een vis',
    'Bestel op een terras een biertje, zeg dat je een radler hebt besteld, zeg dan dat je een radler 2.0 hebt besteld',
    'Laat een tijdelijke tattoo op een gênante plek zetten',
    'Vraag een voorbijganger om een grappig verhaal over {stad} te vertellen en neem het op',
    'Loop als straatpredikant door het centrum van {stad} en film het',
    'Maak een selfie bij het meest herkenbare punt van {stad}',
    // Stoer
    'Stop stiekem een briefje van €5 in de tas van een vreemde',
    'Hars het been van een teamgenoot',
    'Knoop grassprieten aan elkaar totdat het 2 meter lang is',
    'Was je haren met shampoo bij een openbare fontein in {stad}',
    'Laat de oudste van het team een tequila suicide doen en daarna Stevie Wonder zingen',
    'Doe een adje uit je eigen schoen',
    'Laat een bekende je haar in een belachelijke stijl knippen',
    'Lik de voet van een teamgenoot',
    'Maak met het hele team arm-in-arm een koprol',
    'Vraag een vreemde of je hun voeten mag masseren',
    'Doe alsof je dronken bent en bel een willekeurig nummer in je telefoon',
    'Drink een shotje rum op een boot als een echte piraat',
    'Breng bloemen naar de moeder van een teamgenoot',
    'Laat een teamgenoot in een zo gek mogelijk outfit een fristi kopen bij de supermarkt',
    'Laat een teamgenoot het Red Bull-schap aanvullen bij de Albert Heijn',
    'Eet met het hele team een frikandel bij een lokale cafetaria of friettent',
    // Extreem
    'Speel de kopbal van Robin van Persie na — het moet echt goed zijn',
    'Win een gratis drankje van een barman',
    'Eet een Madame Jeanette peper en slik hem door zonder te drinken',
    'Doe een bekende Jackass-stunt na op film',
    'Organiseer een eetwedstrijd bij een lokale cafetaria met minimaal drie vreemden',
    'Haal een alcoholische versnapering voor de spelleiding van een cafetaria in {stad}',
  ],
  adults: [
    'Foto bij het oudste gebouw dat je vindt','Overtuig een vreemde voor spontaan gesprek 2 min',
    'Vind het meest verborgen straatje','Foto van iets niet in een toeristengids',
    'Vraag local om hun stadsgeheim','Vind een markt of straatstalletje',
    'Foto van de mooiste deur die je ziet','Ontdek een café dat je niet kende',
    'Vind iemand met een bijzonder beroep','Panoramafoto van de skyline',
    'Vind de grappigste straatnaam','Foto bij een kunstwerk in de openbare ruimte',
    'Overtuig vreemde voor een gratis stadstip','Vind een historisch monument',
    'Foto met reflectie in een etalage','Foto van een fietser in beweging',
    'Proef een lokale specialiteit','Maak een schaduwfoto van de groep',
    'Vind een opmerkelijke streetart mural','Foto van het hoogste punt dat je bereikt',
    'Vraag ober voor niet-vermelde specialiteit','Vind een bankje met uitzicht',
    'Foto van iets dat de stad uniek maakt','Vraag local voor een mini-rondleiding',
    'Foto bij een brug','Vraag boekenwinkel om beste aanbeveling',
    'Foto van jezelf als cliché-toerist','Koop iets bij een lokale bakker',
    'Overtuig vreemde om groepsfoto te maken','Foto van waterpartij met lange sluitertijd',
    'Foto bij een kleurrijke muur','Bezoek een oud café en bestudeer de sfeer',
    'Foto bij stadsplattegrond','Vind iets typisch voor deze stad',
    'Foto van spiegeling in een plens water','Overtuig vreemde voor geïmproviseerd portret',
    'Terras met uitzicht op iets bijzonders','Foto van gebouw van boven bekeken',
    'Vind vintage item te koop op straat','Foto bij de drukste plek in de stad',
    'Overtuig iemand voor een grappig stadsweetje','Foto waarbij iedereen iets anders eet',
    'Vind iets dat 10 jaar geleden niet bestond','Foto bij originele stadsleuze',
    'Vind de beste koffie in de buurt','Foto van iets symmetrisch',
    'Vind iemand met een bijzonder verhaal','Foto van stadslichten na zonsondergang',
    'Vind de meest onverwachte winkel','Foto van iets dat je verrast',
    'Vind een straat met een verrassende naam-geschiedenis','Foto bij het kleinste huis dat je kan vinden',
    'Vraag een local naar hun favoriete restaurant','Vind een gebouw met een opvallende architectuurstijl',
    'Foto van een straat versierd met vlaggetjes','Vind een plek met een mooi uitzicht over de stad',
    'Foto bij een oude lantaarnpaal','Vraag iemand naar de geschiedenis van een gebouw',
    'Vind een verborgen binnenplaats','Foto van een opvallend dakterras',
    'Vraag een terrasbezoeker wat ze drinken en waarom','Vind een straat die vernoemd is naar een beroemd persoon',
    'Foto bij een opvallend uithangbord','Vind een plek waar lokale kunstenaars werk verkopen',
    'Foto van twee compleet verschillende bouwstijlen naast elkaar','Vraag een fietser naar hun favoriete fietsroute',
    'Vind een gebouw dat ooit iets anders was','Foto bij een groene gevel',
    'Vraag een ober naar het populairste gerecht','Vind een straat met een opvallend plaveisel',
    'Foto van een opvallend balkon','Vraag iemand wat ze het meest waarderen aan deze stad',
    'Vind een plek met straatmeubilair dat je nog niet zag','Foto bij een oude fabriek of pakhuis',
    'Vraag een winkelier hoe lang de winkel al bestaat','Vind een plein met een markante naam',
    'Foto van een opvallend stukje straatkunst','Vraag een local naar een verborgen pareltje van de stad',
    'Vind een gebouw met een toren of spits','Foto bij een rivier, kanaal of gracht',
    'Vraag iemand naar hun ochtendroutine in deze stad','Vind een plek die rustiger is dan je verwachtte',
    'Foto van een opvallend stoeptegelpatroon','Vraag een terraseigenaar naar het beste seizoen om te komen',
    'Vind een straat zonder winkels','Foto bij een standbeeld van een dier',
    'Vraag een passant naar een leuke anekdote over de stad','Vind een gebouw met een datum erop gegraveerd',
    'Foto van een opvallende lantaarn of straatverlichting','Vraag iemand naar het beste uitzichtpunt van de stad',
    'Vind een plek met een opvallende geur','Foto bij een brug met een naam',
    'Vraag een local naar hun lievelingsplek om te wandelen','Vind een winkel die al generaties bestaat',
    'Foto van een opvallend raamkozijn','Vraag iemand wat het grappigste is dat ze hier hebben meegemaakt',
    'Vind een straat met opvallend veel groen','Foto bij een fontein met een verhaal',
    'Vraag een local om een woord in het lokale dialect',
  ],

  loco: [
    'Roep midden op straat "HEEFT IEMAND MIJN PAARD GEZIEN?" en wacht op reactie',
    'Loop 2 minuten achteruit door de stad en doe alsof dit volkomen normaal is',
    'Ga op de grond liggen op een drukke plek en blijf 30 seconden doodstil',
    'Vraag een willekeurige winkel om een product dat ze absoluut niet hebben — houd vol',
    'Doe alsof je een straatmuzikant bent, zonder instrument — geef een volledige performance',
    'Ren naar een vreemde, geef een enthousiastste high five en ren weg zonder iets te zeggen',
    'Ga op handen en voeten een winkel binnen en vraag beleefd om hulp',
    'Vertel een voorbijganger een volledig verzonnen dramatisch levensverhaal',
    'Loop 3 minuten lang met een denkbeeldige hond aan de lijn — aaibaar, trots',
    'Bestel bij een café alsof je de eigenaar bent en de medewerkers jouw personeel zijn',
    'Vraag een vreemde of je even zijn of haar schoenen mag passen',
    'Zit op een bankje en doe 5 minuten alsof je wacht op een heel belangrijke persoon — kijk af en toe ongeduldig op je horloge',
    'Leg aan drie verschillende vreemden uit dat je beroemd bent, maar liever anoniem blijft',
    'Vraag een willekeurig iemand om een handtekening — "voor de herinnering"',
    'Doe alsof je een reportage maakt over de straat, inclusief serieuze interviews',
    'Loop mee met een groep toeristen alsof je de gids bent — minimaal 1 minuut',
    'Ga een willekeurige winkel binnen, bekijk alles heel aandachtig en loop dan weg zonder iets te zeggen',
    'Vraag drie mensen op rij om de weg naar een straat die niet bestaat',
    'Doe alsof je telefoon trilt, neem op en voer een serieus zakengesprek op straat',
    'Klop aan bij een willekeurige deur en vraag of ze een kopje suiker hebben',
    'Vertel een vreemde dat je zijn of haar tweelingbroer of zus al jaren zoekt',
    'Ga op een bankje zitten en eet een imaginaire maaltijd — vork en mes en alles',
    'Vraag een cafémedewerker of je het menu even mag recenseren voor je blog',
    'Doe een volledige warming-up alsof je een topsporter bent — midden op straat',
    'Zeg gedag tegen elke lantaarnpaal die je passeert voor een hele straat lang',
    'Probeer iemand te overtuigen dat er morgen een nationale feestdag is die niemand kent',
    'Vraag in een supermarkt of ze ook "biologische lucht" verkopen',
    'Loop met gespreide armen door een drukke straat alsof je een vliegtuig bent',
    'Ga voor een etalage staan en doe alsof je naar een spannende film kijkt',
    'Vraag een vreemde om een foto — zet dan een absurd pose neer en houd die vol',
    'Vertel iemand dat je psychisch voelt dat ze vandaag een geweldige dag zullen hebben',
    'Doe alsof je verdwaald bent in een stad die je perfect kent — vraag vijf mensen om hulp',
    'Ga op de grond zitten en teken een denkbeeldig portret van een voorbijganger — overhandig het',
    'Geef een minutenlange TED-talk op straat over een willekeurig object dat je ziet',
    'Vraag een vreemde of je even op zijn of haar rugzak mag passen — ga dan zitten',
    'Loop gebukt door een straat alsof het plafond te laag is',
    'Sla vriendschappelijk een arm om een lantaarnpaal en maak een groepsfoto',
    'Vertel een complete vreemde dat je hem al jarenlang bewondert',
    'Doe een dansje zodra je muziek hoort, waar je ook bent',
    'Vraag in een apotheek iets voor "te veel enthousiasme"',
    'Wijs naar de lucht en doe alsof je iets spectaculairs ziet — wacht tot anderen ook kijken',
    'Doe alsof je een onzichtbare vriend meeneemt — bestel ook voor hem of haar',
    'Vraag een willekeurig iemand of ze je kunnen helpen een woord te spellen',
    'Ga een gebouw binnen, loop langzaam een rondje en verlaat het weer met een tevreden knikje',
    'Fluister iets geheimzinnigs in het oor van een teamgenoot terwijl een vreemde toekijkt',
    'Vraag een winkelier vriendelijk om een product op de hoogste plank te pakken — neem het dan toch niet',
    'Doe alsof je in slow motion loopt door een drukke straat',
    'Leg een vreemde heel serieus uit hoe je loopt — alsof het een complexe vaardigheid is',
    'Zeg "bedankt voor alles" tegen een pinautomaat na het pinnen',
    'Vraag drie verschillende mensen of ze je kunnen helpen je eigen naam te onthouden',
    'Vraag een vreemde of ze je verloren "denkbeeldige sleutel" hebben gezien',
    'Doe alsof je een weerman bent en geef live een weerbericht op straat',
    'Vraag in een winkel of ze "geluid in blik" verkopen',
    'Loop een rondje om een prullenbak en buig er drie keer voor',
    'Vertel een vreemde dat hun schaduw vandaag bijzonder goed gevormd is',
    'Vraag een voorbijganger om mee te doen aan een denkbeeldige quiz',
    'Doe alsof je zwemt door de lucht voor minstens 20 seconden',
    'Vraag een winkelier of de vloer vandaag extra glad aanvoelt',
    'Loop achterstevoren een drukke winkel binnen en weer naar buiten',
    'Doe een interview met een standbeeld',
    'Vraag drie mensen op rij hoe ze heten en onthoud niets',
    'Vertel een vreemde dat je een schat zoekt en vraag om een hint',
    'Doe alsof een duif je beste vriend is en stel hem voor aan voorbijgangers',
    'Vraag een vreemde serieus om advies over een niet-bestaand probleem',
    'Loop tien stappen in slow motion en versnel daarna plotseling',
    'Doe alsof je een weddenschap hebt verloren en moet nu een dier nadoen',
    'Vraag een terrasbezoeker of je hun stoel mag "testen" voor 10 seconden',
    'Vertel een vreemde dat ze op een beroemdheid lijken (verzin wie)',
    'Doe een dramatische val (veilig!) en herstel je meteen alsof er niets gebeurd is',
    'Vraag in een bakkerij of ze ook "stilte" verkopen',
    'Loop een rondje terwijl je een denkbeeldige paraplu vasthoudt, ook al is het droog',
    'Vraag een vreemde of ze je kunnen helpen herinneren wat je vergeten bent',
    'Doe alsof je een standbeeld bent voor 30 seconden op een drukke plek',
    'Vertel iemand dat je een wereldrecord hebt verbroken vandaag (verzin welk)',
    'Vraag een groep toeristen of je een foto met hen mag maken "voor het nieuws"',
    'Loop door een straat en groet elke auto als een oude vriend',
    'Doe alsof je een geheim agent bent die "incognito" een boodschap doet',
    'Vraag een vreemde om je te helpen een denkbeeldig codewoord te onthouden',
    'Vertel een verkoper dat je op zoek bent naar "de stilte van de stad" in een potje',
    'Loop een drukke straat door met je handen in de lucht alsof je gewonnen hebt',
    'Vraag een vreemde wat de beste manier is om een wolk te vangen',
    'Doe alsof je oefent voor een dansfilm — midden op straat',
    'Vertel een vreemde over je (verzonnen) ontmoeting met een beroemdheid hier',
    'Vraag een vreemde of ze ooit een spook hebben gezien in deze stad',
    'Loop kriskras over een plein alsof je een ingewikkeld patroon volgt',
    'Doe alsof je auditie doet voor een mimegroep, midden op straat',
    'Vraag een ijsverkoper welke smaak het beste past bij "maandagochtend-gevoel"',
    'Vertel een vreemde dat hun outfit je geluksgetal heeft veranderd',
    'Loop een rondje om een boom en bedank hem voor de schaduw',
    'Doe alsof je voor het eerst ooit een deur ziet en bestudeer hem grondig',
    'Vraag een vreemde of ze je willen helpen een liedje af te maken dat je net verzint',
    'Vertel een terrasbezoeker dat hun drankje "verdacht goed" ruikt en vraag waarom',
    'Loop tien meter alsof je op de maan loopt',
    'Doe een dramatische monoloog tegen een lantaarnpaal',
    'Vraag in een winkel of ze ook items verkopen die "geluk garanderen"',
    'Vertel een vreemde dat je stiekem een superkracht hebt — onthul welke',
    'Loop een drukke straat door alsof je net een marathon hebt gewonnen',
    'Doe alsof je een schilderij bestudeert, ook als er geen schilderij is',
    'Vraag een vreemde welke plek in de stad volgens hen \'magisch\' is',
  ],
};

const COLS = [
  { m: '#1a6fff', b: '#0a1a3a', l: '#7aacff' },
  { m: '#ff4444', b: '#3a0a0a', l: '#ff8888' },
  { m: '#00cc66', b: '#003318', l: '#55ffaa' },
  { m: '#ffaa00', b: '#2a1800', l: '#ffd055' },
  { m: '#cc44ff', b: '#1a0033', l: '#ee88ff' },
  { m: '#ff6688', b: '#330015', l: '#ffaabb' },
];

// ── State ─────────────────────────────────────────────────────────────────────

let players        = [];
let gs             = null;
let ti             = null;
let pci            = -1;
let pendingTeamIdx = -1;
let myTeamIdx      = -1;   // which team this device is playing for
let photos         = {};
let pendingFile    = null; // gekozen foto-/videobestand voor de claim
let currentCity = 'jouw stad';
let gameCode    = null;
let isHost      = false;
let gameStream  = null;
let redeemCode  = null;   // verzilverde code die dit spel heeft aangemaakt
let isAdmin     = false;  // masterscode ingevoerd
let pv          = null;   // bord-voorbeeld (vóór spelstart): { mode, sz, fs, tm, judgeMode, cells, spare }

// Stabiel per-browser ID (niet per spel) — gebruikt om captain-rol te claimen,
// zodat maar één device per team die rol kan hebben.
const deviceId = (() => {
  let id = localStorage.getItem('lbDeviceId');
  if (!id) {
    id = 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
    localStorage.setItem('lbDeviceId', id);
  }
  return id;
})();

// ── Tekst veilig in HTML zetten ──────────────────────────────────────────────
// Namen, teamnamen, opdrachten en foto-adressen komen uit de database en kunnen
// door iedereen met de lobbycode worden aangepast. Altijd via esc() in innerHTML,
// anders voert een naam als <img onerror=...> code uit op andermans telefoon.
function esc(v) {
  return String(v ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}
// Alleen gewone http(s)-adressen als foto/video; al het andere wordt leeg.
function safeUrl(u) {
  return /^https?:\/\//i.test(String(u || '')) ? esc(u) : '';
}

// ── Scherm navigatie ──────────────────────────────────────────────────────────

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function showHome() {
  stopListening();
  clearInterval(ti);
  clearSession();
  gs         = null;
  pci        = -1;
  myTeamIdx  = -1;
  photos     = {};
  gameCode   = null;
  isHost     = false;
  redeemCode = null;
  isAdmin    = false;
  document.getElementById('wov').classList.remove('show');
  document.getElementById('sov').classList.remove('show');
  document.getElementById('galov').classList.remove('show');

  // Verberg de join-knop als Firebase niet is ingesteld
  const joinBtn = document.querySelector('#home .btn.bg2');
  if (joinBtn) joinBtn.style.display = LOCAL_MODE ? 'none' : '';

  showScreen('home');
}

function showSetup() {
  players = [{ name: 'Team 1', color: 0 }, { name: 'Team 2', color: 1 }];
  initSetup();
  showScreen('setup');
}

// ── Code verzilveren (klantreis: code → "Maak mijn spel") ───────────────────────

function showRedeem() {
  if (LOCAL_MODE) { showSetup(); return; }
  redeemCode = null;
  isAdmin    = false;
  document.getElementById('redeemCode').value           = '';
  document.getElementById('redeemErr').style.display    = 'none';
  document.getElementById('redeemBtn').textContent      = 'MAAK MIJN SPEL';
  document.getElementById('redeemBtn').disabled         = false;
  document.getElementById('adminPanel').style.display   = 'none';
  showScreen('redeem');
}

function showRedeemErr(msg) {
  const el = document.getElementById('redeemErr');
  el.textContent   = msg;
  el.style.display = 'block';
}

async function submitRedeem() {
  const code  = document.getElementById('redeemCode').value.trim().toUpperCase();
  const btn   = document.getElementById('redeemBtn');
  document.getElementById('redeemErr').style.display = 'none';

  if (!code) { showRedeemErr('Vul je code in.'); return; }

  // De server controleert alles: eigen codes, webshopcodes en de mastercode.
  btn.textContent = 'CONTROLEREN...';
  btn.disabled    = true;
  let res = null;
  try {
    const r = await fetch('/api/redeem', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'redeem', code }),
    });
    res = await r.json();
  } catch { res = null; }
  btn.textContent = 'MAAK MIJN SPEL';
  btn.disabled    = false;

  if (!res)                        { showRedeemErr('Verbinding mislukt. Probeer opnieuw.'); return; }
  if (res.reason === 'too_many')   { showRedeemErr('Te veel foute pogingen. Wacht tien minuten en probeer het opnieuw.'); return; }
  if (res.reason === 'expired')    { showRedeemErr('Deze code is verlopen (72 uur na verzilvering verstreken).'); return; }
  if (res.reason === 'offline')    { showRedeemErr('De code kon niet gecontroleerd worden. Probeer het zo opnieuw.'); return; }
  if (!res.ok)                     { showRedeemErr('Code niet gevonden. Controleer je code.'); return; }

  // ── Masterscode: altijd geldig, ontgrendelt adminpaneel ──────────────────────
  if (res.isMaster) {
    redeemCode  = null;
    isAdmin     = true;
    adminMaster = code;
    document.getElementById('adminPanel').style.display = 'block';
    renderAdminCodes();
    showSetup();
    return;
  }

  const now = Date.now();
  // Code was al verzilverd en is nog geldig — terug naar de bijbehorende lobby als host
  if (res.gameCode) {
    const game = await fbGet(res.gameCode);
    if (game && game.status !== 'over' && (!game.expiresAt || game.expiresAt > now)) {
      gameCode   = res.gameCode;
      isHost     = true;
      redeemCode = code;
      if (game.status === 'lobby') {
        document.getElementById('waitCode').textContent       = gameCode;
        document.getElementById('waitSub').textContent        = 'Deel deze code met andere spelers';
        document.getElementById('waitStartBtn').style.display = 'block';
        document.getElementById('hostJoinCard').style.display = myTeamIdx < 0 ? 'block' : 'none';
        renderHostTeamPicker(game.teams);
        renderWaitPlayers(game.teams);
        saveSession();
        showScreen('wait');
        fbListen(gameCode, onGameData);
        return;
      }
    }
  }

  // Nieuw ingewisseld of nog geen (geldig) spel aangemaakt — door naar setup
  redeemCode = code;
  showSetup();
}

// ── Adminpaneel (alleen na masterscode) ──────────────────────────────────────────

let adminMaster = null; // alleen in het geheugen van deze pagina

async function adminCall(action) {
  try {
    const r = await fetch('/api/redeem', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action, master: adminMaster }),
    });
    return await r.json();
  } catch { return null; }
}

async function adminGenerateCodes() {
  const res = await adminCall('admin-generate');
  showAdminCodes(res);
}

async function renderAdminCodes() {
  document.getElementById('adminCodeList').innerHTML = '<div style="color:var(--muted);font-size:12px">Codes laden…</div>';
  showAdminCodes(await adminCall('admin-list'));
}

function showAdminCodes(res) {
  const el = document.getElementById('adminCodeList');
  if (!res || !res.ok) { el.innerHTML = '<div style="color:#e07070;font-size:12px">Codes konden niet geladen worden.</div>'; return; }
  const rows = res.codes || [];
  el.innerHTML = rows.length
    ? rows.map(d => {
        const expired = d.status === 'redeemed' && d.expiresAt && d.expiresAt < Date.now();
        const status  = d.status === 'redeemed' ? (expired ? 'verlopen' : 'actief (72u)') : 'ongebruikt';
        const color   = d.status === 'redeemed' ? (expired ? '#e07070' : '#4a9970') : 'var(--muted)';
        return `<div style="display:flex;justify-content:space-between;gap:8px;padding:5px 0;border-bottom:1px solid var(--bdr);font-size:12px">
                  <span style="font-family:'Orbitron',monospace">${esc(d.code)}</span>
                  <span style="color:${color}">${status}</span>
                </div>`;
      }).join('')
    : '<div style="color:var(--muted);font-size:12px">Nog geen codes. Klik op "Genereer 10 codes".</div>';
}

function showJoinScreen() {
  if (LOCAL_MODE) {
    alert('Meedoen via code vereist Firebase Realtime Database.\nVul je DB_URL in bovenaan script.js om multiplayer te activeren.');
    return;
  }
  document.getElementById('joinCode').value             = '';
  document.getElementById('joinDetails').style.display  = 'none';
  document.getElementById('joinErr').style.display      = 'none';
  document.getElementById('joinSearchBtn').textContent  = 'ZOEKEN';
  showScreen('join');
}

// ── Code generator ────────────────────────────────────────────────────────────

function generateCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  return Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
}

// ── Firebase REST API ─────────────────────────────────────────────────────────

async function fbSet(code, data) {
  const res = await fetch(`${DB_URL}/games/${code}.json`, {
    method:  'PUT',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`Firebase fout: ${res.status} ${res.statusText}`);
}

async function fbPatch(code, data) {
  await fetch(`${DB_URL}/games/${code}.json`, {
    method:  'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify(data),
  });
}

async function fbGet(code) {
  try {
    const r = await fetch(`${DB_URL}/games/${code}.json`);
    return await r.json();
  } catch { return null; }
}

// Generieke helpers voor andere paden dan /games (bv. /redeemCodes)
async function fbGetPath(path) {
  try {
    const r = await fetch(`${DB_URL}/${path}.json`);
    return await r.json();
  } catch { return null; }
}

async function fbSetPath(path, data) {
  const res = await fetch(`${DB_URL}/${path}.json`, {
    method:  'PUT',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`Firebase fout: ${res.status} ${res.statusText}`);
}

async function fbPatchPath(path, data) {
  const res = await fetch(`${DB_URL}/${path}.json`, {
    method:  'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`Firebase fout: ${res.status} ${res.statusText}`);
}

// Upload een base64-foto naar Cloudinary via de serverless functie; geeft een URL terug.
async function uploadPhoto(dataUrl) {
  const m = /^data:(image\/[a-zA-Z0-9.+-]+);base64,(.*)$/.exec(dataUrl || '');
  if (!m) return null;
  try {
    const res = await fetch('/api/upload', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ data: m[2], mediaType: m[1], folder: 'lockout-bingo' }),
    });
    if (!res.ok) return null;
    const j = await res.json();
    return j.url || null;
  } catch { return null; }
}

// Normaliseert kwaliteit/resolutie van geüploade media via een Cloudinary delivery-
// transformatie (werkt ook bij unsigned uploads — dit zit in de URL, niet in de upload
// zelf). Voorkomt dat de ene telefoon een muggenbeet van 2MB aflevert en de andere een
// 4K-bestand van 300MB: alles wordt naar een consistente max-resolutie + auto-kwaliteit
// gecomprimeerd bij het ophalen.
function normalizeMediaUrl(url, isVideo) {
  if (!url) return url;
  const t = isVideo ? 'q_auto,w_1280,h_1280,c_limit' : 'q_auto,w_1600,h_1600,c_limit';
  return url.replace('/upload/', `/upload/${t}/`);
}

// Upload van een foto- of videobestand rechtstreeks naar Cloudinary, met een handtekening van onze
// server (/api/sign). Zonder bezig spel geeft de server geen handtekening, dus dan mislukt het.
// Geeft { url, type } terug ('image' of 'video'), of null bij fout.
async function uploadMedia(file) {
  try {
    const sr = await fetch('/api/sign', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: gameCode }),
    });
    const sig = await sr.json().catch(() => null);
    if (!sr.ok || !sig || !sig.ok) return null;
    const fd = new FormData();
    fd.append('file', file);
    for (const k of ['api_key', 'timestamp', 'signature', 'folder', 'upload_preset', 'allowed_formats']) fd.append(k, sig[k]);
    const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/auto/upload`, { method: 'POST', body: fd });
    if (!res.ok) return null;
    const j = await res.json();
    if (!j.secure_url) return null;
    const isVideo = j.resource_type === 'video';
    return { url: normalizeMediaUrl(j.secure_url, isVideo), type: isVideo ? 'video' : 'image' };
  } catch { return null; }
}

// Leid een stilstaand frame (jpg) af uit een Cloudinary-video-URL — voor de rechter + aftermovie.
function videoFrameUrl(url) {
  if (!url) return url;
  return url
    .replace('/upload/', '/upload/so_1/')
    .replace(/\.(mp4|mov|webm|m4v|avi|3gp|mkv)(\?.*)?$/i, '.jpg');
}

// Lees de duur (seconden) van een videobestand uit.
function videoDuration(file) {
  return new Promise((resolve, reject) => {
    const v = document.createElement('video');
    v.preload = 'metadata';
    v.onloadedmetadata = () => { const d = v.duration; URL.revokeObjectURL(v.src); resolve(d); };
    v.onerror = () => reject(new Error('metadata'));
    v.src = URL.createObjectURL(file);
  });
}

// Laat De Rechter (Claude vision) de foto beoordelen; geeft {approved, score, comment} terug.
async function judgePhoto(task, imageUrl, cellIdx) {
  try {
    const res = await fetch('/api/judge', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ task, imageUrl, code: gameCode, cell: cellIdx }),
    });
    if (!res.ok) return null;
    return await res.json();
  } catch { return null; }
}

function fbListen(code, cb) {
  stopListening();
  gameStream = new EventSource(`${DB_URL}/games/${code}.json`);

  const handle = async (e, isPatch) => {
    try {
      const d = JSON.parse(e.data);
      // 'put' on '/' = full snapshot → pass directly
      if (!isPatch && d.path === '/' && d.data) { cb(d.data); return; }
      // All other cases (patch, sub-path put) = partial data → refetch full state
      const full = await fbGet(code);
      if (full) cb(full);
    } catch {}
  };

  gameStream.addEventListener('put',   e => handle(e, false));
  gameStream.addEventListener('patch', e => handle(e, true));
  listenCode = code;
  listenCb   = cb;
  const me = gameStream;
  // Na een netwerkstoring geeft de browser de verbinding soms helemaal op
  // (readyState CLOSED). Dan zelf opnieuw verbinden, anders loopt het bord niet meer bij.
  gameStream.onerror = () => {
    if (me.readyState !== EventSource.CLOSED) return;
    clearTimeout(relistenTimer);
    relistenTimer = setTimeout(() => { if (gameStream === me && listenCode) fbListen(listenCode, listenCb); }, 3000);
  };
}

let listenCode = null, listenCb = null, relistenTimer = null;

// Netwerk terug of telefoon weer uit de zak: stand meteen opnieuw ophalen.
async function resyncNow() {
  if (!listenCode || !gameStream) return;
  if (gameStream.readyState === EventSource.CLOSED) { fbListen(listenCode, listenCb); return; }
  const full = await fbGet(listenCode);
  if (full && listenCb) { try { listenCb(full); } catch {} }
}
window.addEventListener('online', resyncNow);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') resyncNow(); });

function stopListening() {
  clearTimeout(relistenTimer);
  listenCode = null;
  if (gameStream) { gameStream.close(); gameStream = null; }
}

// ── GPS detectie ──────────────────────────────────────────────────────────────

async function fetchCityName(lat, lon) {
  try {
    const res  = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&zoom=10`,
      { headers: { 'Accept-Language': 'nl-NL,nl' } }
    );
    const data = await res.json();
    return data.address?.city
        || data.address?.town
        || data.address?.village
        || data.address?.municipality
        || 'jouw stad';
  } catch {
    return 'jouw stad';
  }
}

function detectCity() {
  return new Promise(resolve => {
    if (!navigator.geolocation) { resolve('jouw stad'); return; }
    // Resolve immediately with fallback after 4 s (don't block game creation)
    const fallback = setTimeout(() => resolve('jouw stad'), 4000);
    navigator.geolocation.getCurrentPosition(
      async pos => {
        clearTimeout(fallback);
        resolve(await fetchCityName(pos.coords.latitude, pos.coords.longitude));
      },
      () => { clearTimeout(fallback); resolve('jouw stad'); },
      { timeout: 4000, maximumAge: 60000 }
    );
  });
}

// ── Setup scherm ──────────────────────────────────────────────────────────────

function initSetup() {
  const mg = document.getElementById('mgrid');
  mg.classList.add('lb-modes');
  mg.innerHTML = MODES.map((m, i) => {
    const st = MODE_STYLE[m.id] || MODE_STYLE.family;
    return `<button type="button" class="lb-mode-card${i === 0 ? ' is-active' : ''}" data-id="${m.id}" style="--c:var(${st.c})" onclick="selMode('${m.id}')">
       <div class="lb-sticker" style="--c:var(${st.c})"><svg viewBox="0 0 24 24"><use href="#${st.icon}"/></svg></div>
       <span class="lb-mode-card__title">${m.name}</span>
       <span class="lb-mode-card__sub">${m.desc}</span>
     </button>`;
  }).join('');

  renderPlayers();

  document.getElementById('gsz').oninput = e => {
    document.getElementById('glbl').textContent = e.target.value;
    updateCustomCount();
    updateDurationEstimate();
  };
  document.getElementById('fsp').onchange = updateDurationEstimate;
  document.getElementById('tsel').onchange = e => {
    const c = e.target.value === 'c';
    document.getElementById('tcust').style.display = c ? 'block' : 'none';
    document.getElementById('tcl').style.display   = c ? 'block' : 'none';
  };
  document.getElementById('citems').oninput = updateCustomCount;
  updateCustomCount();
}

function selMode(id) {
  document.querySelectorAll('.lb-mode-card').forEach(c => c.classList.toggle('is-active', c.dataset.id === id));
  document.getElementById('cc').style.display = id === 'custom' ? 'block' : 'none';
  updateCustomCount();
}

function getMode() {
  return (document.querySelector('.lb-mode-card.is-active') || { dataset: { id: 'family' } }).dataset.id;
}

function renderPlayers() {
  document.getElementById('plist').innerHTML = players.map((p, i) =>
    `<div class="pr" style="border-color:${COLS[p.color].m}33">
       <div class="cd" style="background:${COLS[p.color].m}"></div>
       <input type="text" value="${esc(p.name)}" onchange="players[${i}].name=this.value" style="flex:1;width:auto">
       <select onchange="players[${i}].color=+this.value" style="width:auto">
         ${COLS.map((c, ci) =>
           `<option value="${ci}"${ci === p.color ? ' selected' : ''}>${['Blauw','Rood','Groen','Geel','Paars','Roze'][ci]}</option>`
         ).join('')}
       </select>
       ${players.length > 2
         ? `<button class="btn br" style="padding:4px 9px;font-size:10px;line-height:1" onclick="removePlayer(${i})"><svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 2l6 6M8 2l-6 6"/></svg></button>`
         : ''}
     </div>`
  ).join('');
  updateDurationEstimate();
}

// Schat de speelduur (min) op basis van bordgrootte en teamaantal. Gecalibreerd op
// terugkoppeling uit de praktijk: 5×5 met 2 teams ≈ 15-30 min, met 3 teams ≈ 30-45 min
// (meer teams → meer wachten/concurrentie op dezelfde vakjes, dus langere speelduur).
function estimateDuration(sz, fs, teamCount) {
  const cells     = sz * sz - (fs ? 1 : 0);
  const extra     = Math.max(0, teamCount - 2);
  const lowPerCell  = 0.625 + 0.625 * extra;
  const highPerCell = 1.25  + 0.625 * extra;
  return {
    low:  Math.max(5, Math.round(cells * lowPerCell  / 5) * 5),
    high: Math.max(10, Math.round(cells * highPerCell / 5) * 5),
  };
}

function updateDurationEstimate() {
  const el = document.getElementById('durEst');
  if (!el) return;
  const sz = +document.getElementById('gsz')?.value || 5;
  const fs = document.getElementById('fsp')?.checked ?? true;
  const { low, high } = estimateDuration(sz, fs, players.length || 2);
  el.textContent = `± ${low}-${high} min`;
}

function addPlayer() {
  if (players.length >= 6) return;
  const used = players.map(p => p.color);
  const next = COLS.findIndex((_, i) => !used.includes(i));
  players.push({ name: `Team ${players.length + 1}`, color: next >= 0 ? next : 0 });
  renderPlayers();
}

function removePlayer(i) {
  if (players.length <= 2) return;
  players.splice(i, 1);
  renderPlayers();
}

function getCustomItems() {
  return document.getElementById('citems').value
    .split('\n').map(s => s.trim()).filter(s => s);
}

function updateCustomCount() {
  if (getMode() !== 'custom') return;
  const sz   = +document.getElementById('gsz').value || 5;
  const need = sz * sz - (document.getElementById('fsp').checked ? 1 : 0);
  const have = getCustomItems().length;
  const el   = document.getElementById('ccnt');
  el.style.color = have >= need ? '#4a9970' : '#c05050';
  el.textContent = `${have} opdrachten — ${need} nodig`;
}

function getTimerMinutes() {
  const s = document.getElementById('tsel').value;
  if (s === '0') return 0;
  if (s === 'c') return +document.getElementById('tcust').value || 45;
  return +s;
}

// ── Shuffle ───────────────────────────────────────────────────────────────────

function shuffle(arr) {
  const r = [...arr];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

// ── Bord-samenstelling: koop-limiet + moeilijkheidsgradiënt ───────────────────

// "Koop ..."-opdrachten (aankooptaken) als instructie aan het begin van de tekst.
// "te koop" middenin een zin (bv. "vind iets te koop") telt niet mee.
function isKoopTask(text) {
  return /^koop\b/i.test((text || '').trim());
}

// Plafond voor het aantal koop-opdrachten op een bord: schaalt licht mee met de
// bordgrootte, maar blijft altijd beperkt — voorkomt dat een bord (vooral bij
// eigen opdrachtenlijsten) overspoeld raakt met "Koop ..."-taken.
function computeMaxKoop(need, koopCount) {
  if (koopCount === 0) return 0;
  return Math.min(koopCount, Math.max(1, Math.round(need * 0.08)), 5);
}

// Kiest `need` opdrachten uit `pool` (tekst-array), met een plafond van `maxKoop`
// koop-opdrachten. Geeft { chosen, spare } terug (beide tekst-arrays).
function pickCapped(pool, need, maxKoop) {
  const koopIdx = [], restIdx = [];
  pool.forEach((t, i) => (isKoopTask(t) ? koopIdx : restIdx).push(i));

  const koopPick  = shuffle(koopIdx).slice(0, Math.min(maxKoop, koopIdx.length));
  const restNeed  = need - koopPick.length;
  let pickedIdx   = [...koopPick, ...shuffle(restIdx).slice(0, Math.min(restNeed, restIdx.length))];

  if (pickedIdx.length < need) {
    const used = new Set(pickedIdx);
    const leftoverKoop = koopIdx.filter(i => !used.has(i));
    pickedIdx = pickedIdx.concat(shuffle(leftoverKoop).slice(0, need - pickedIdx.length));
  }
  pickedIdx = shuffle(pickedIdx);

  const pickedSet = new Set(pickedIdx);
  const chosen = pickedIdx.map(i => pool[i]);
  const spare  = pool.filter((_, i) => !pickedSet.has(i));
  return { chosen, spare };
}

// Schat een moeilijkheidsscore (1 = makkelijk, hoger = pittiger) op taalkenmerken:
// vraagt het iets van een vreemde, is het een performance/durf-taak, duurt het
// lang of heeft het meerdere stappen? Geen exacte wetenschap, maar genoeg om de
// vakjes rond VRIJ pittiger te maken dan de rand van het bord.
function estimateDifficulty(text) {
  const t = (text || '').toLowerCase();
  let score = 1;
  if (/\b(vraag|overtuig|vreemde|voorbijganger|local)\b/.test(t)) score++;
  if (/\b(zing|dans|speel|organiseer|interview|show|workout|wedstrijd|optreden|performance|stunt)\b/.test(t)) score++;
  if (/\b(minuten|seconden|minimaal|drie|vijf|tien|\d+)\b/.test(t)) score++;
  if (/\b(eet|drink|kus|knuffel|massage|tattoo|shotje|biertje|naakt)\b/.test(t)) score++;
  if (t.length > 90) score++;
  return score;
}

// Legt `items` ({text,diff}) neer op de rij-volgorde van een sz×sz-bord (VRIJ
// overgeslagen), zodat de hoogste moeilijkheid het dichtst bij het midden komt.
function arrangeByDifficulty(items, sz, fs) {
  const mid = Math.floor(sz / 2);
  const positions = [];
  let idx = 0;
  for (let r = 0; r < sz; r++) {
    for (let c = 0; c < sz; c++) {
      if (fs && r === mid && c === mid) continue;
      positions.push({ idx, dist: Math.abs(r - mid) + Math.abs(c - mid) });
      idx++;
    }
  }
  const byDist = shuffle(positions).sort((a, b) => a.dist - b.dist);
  const byDiff = shuffle(items).sort((a, b) => b.diff - a.diff);
  const result = new Array(items.length);
  byDist.forEach((p, i) => { result[p.idx] = byDiff[i]; });
  return result;
}

function wrapWithDifficulty(texts) {
  return texts.map(text => ({ text, diff: estimateDifficulty(text) }));
}

// ── Bord voorbereiden (admin-preview vóór spelstart) ──────────────────────────

async function prepareBoard() {
  const mode = getMode();
  const sz   = Math.max(3, Math.min(10, +document.getElementById('gsz').value || 5));
  const fs   = document.getElementById('fsp').checked;
  const need = sz * sz - (fs ? 1 : 0);
  const rawPool = mode === 'custom' ? getCustomItems() : [...TASKS[mode]];

  if (rawPool.length < need) {
    const err = document.getElementById('serr');
    err.style.display = 'block';
    err.textContent   = `Niet genoeg opdrachten! Nodig: ${need}, beschikbaar: ${rawPool.length}.`;
    return;
  }
  document.getElementById('serr').style.display = 'none';

  const btn = document.querySelector('[onclick="prepareBoard()"]');
  const btnOrig = btn.innerHTML;
  btn.textContent = 'LOCATIE OPHALEN...';
  btn.disabled    = true;
  currentCity     = await detectCity();
  btn.innerHTML   = btnOrig;
  btn.disabled    = false;

  const cityPool  = rawPool.map(t => t.replace(/\{stad\}/g, currentCity));
  const tm        = getTimerMinutes();
  const judgeMode = document.getElementById('judgeSel')?.value || 'off';

  const maxKoop = computeMaxKoop(need, cityPool.filter(isKoopTask).length);
  const { chosen, spare } = pickCapped(cityPool, need, maxKoop);

  pv = {
    mode, sz, fs, tm, judgeMode, maxKoop,
    cells: arrangeByDifficulty(wrapWithDifficulty(chosen), sz, fs),
    spare: wrapWithDifficulty(spare),
  };
  renderPreview();
  document.getElementById('pvErr').style.display = 'none';
  showScreen('preview');
}

function renderPreview() {
  const n = pv.spare.length;
  const koopLbl = pv.maxKoop > 0 ? ` · max ${pv.maxKoop} koopopdracht${pv.maxKoop === 1 ? '' : 'en'}` : '';
  document.getElementById('pvSpareLbl').textContent = `${n} reserve-opdracht${n === 1 ? '' : 'en'} over${koopLbl}`;

  const sz  = pv.sz;
  const mid = Math.floor(sz / 2);
  let idx   = 0;
  const rows = [];

  for (let r = 0; r < sz; r++) {
    for (let c = 0; c < sz; c++) {
      const pos = r * sz + c + 1;
      if (pv.fs && r === mid && c === mid) {
        rows.push(`<div class="pv-row pv-row--free"><span class="pv-num">${pos}</span><span class="pv-txt">VRIJ vakje</span></div>`);
        continue;
      }
      const cellIdx = idx++;
      const item    = pv.cells[cellIdx];
      const tt      = tileType(item.text);
      const dCls    = item.diff <= 1 ? 'pv-diff--light' : item.diff <= 2 ? 'pv-diff--medium' : 'pv-diff--hard';
      const dLbl    = item.diff <= 1 ? 'licht' : item.diff <= 2 ? 'gemiddeld' : 'pittig';
      rows.push(`<div class="pv-row">
                   <span class="pv-num">${pos}</span>
                   <svg class="pv-ic" viewBox="0 0 24 24"><use href="#${tt.icon}"/></svg>
                   <span class="pv-txt">${esc(item.text)}</span>
                   <span class="pv-diff ${dCls}">${dLbl}</span>
                   <button class="pv-reroll" onclick="rerollCell(${cellIdx})" ${pv.spare.length === 0 ? 'disabled' : ''} title="Herroll deze opdracht">
                     <svg viewBox="0 0 24 24"><use href="#lb-dice"/></svg>
                   </button>
                 </div>`);
    }
  }
  document.getElementById('pvList').innerHTML = rows.join('');
}

function rerollCell(i) {
  if (!pv.spare.length) return;
  const cur = pv.cells[i];
  const curKoopCount = pv.cells.filter(c => isKoopTask(c.text)).length;

  let candidates = pv.spare.map((c, idx) => idx);
  if (!isKoopTask(cur.text) && curKoopCount >= pv.maxKoop) {
    candidates = candidates.filter(idx => !isKoopTask(pv.spare[idx].text));
  }
  if (!candidates.length) candidates = pv.spare.map((c, idx) => idx);

  // Kies bij voorkeur een vervanger met een vergelijkbare moeilijkheid, zodat de
  // gradiënt rond VRIJ niet verdwijnt door losse herrolls.
  const minDist = Math.min(...candidates.map(idx => Math.abs(pv.spare[idx].diff - cur.diff)));
  const tied    = candidates.filter(idx => Math.abs(pv.spare[idx].diff - cur.diff) === minDist);
  const pick    = tied[Math.floor(Math.random() * tied.length)];

  const swap = pv.spare[pick];
  pv.spare[pick] = cur;
  pv.cells[i] = swap;
  renderPreview();
}

function rerollAllPreview() {
  const need    = pv.cells.length;
  const allText = [...pv.cells, ...pv.spare].map(c => c.text);
  const { chosen, spare } = pickCapped(allText, need, pv.maxKoop);
  pv.cells = arrangeByDifficulty(wrapWithDifficulty(chosen), pv.sz, pv.fs);
  pv.spare = wrapWithDifficulty(spare);
  renderPreview();
}

async function confirmBoard() {
  const { mode, sz, fs, tm, judgeMode } = pv;
  const mid   = Math.floor(sz / 2);
  const cells = [];
  let idx     = 0;

  for (let r = 0; r < sz; r++) {
    for (let c = 0; c < sz; c++) {
      if (fs && r === mid && c === mid) cells.push({ text: 'VRIJ', free: true,  claimed: 0, wc: false });
      else                              cells.push({ text: pv.cells[idx++].text, free: false, claimed: 0, wc: false });
    }
  }

  await finalizeGameCreation(cells, mode, sz, tm, judgeMode);
}

// ── Spel aanmaken (host) ──────────────────────────────────────────────────────

async function finalizeGameCreation(cells, mode, sz, tm, judgeMode) {
  const btn = document.querySelector('[onclick="confirmBoard()"]');
  const btnOrig = btn.innerHTML;
  const err = document.getElementById('pvErr');

  // ── Lokale modus (geen Firebase) ──────────────────────────────────────────
  if (LOCAL_MODE) {
    photos   = {};
    gameCode = null;
    isHost   = false;
    gs = {
      judge: judgeMode,
      mode, sz,
      cells:   cells.map(c => ({ ...c, photo: null })),
      players: players.map(p => ({ name: p.name, color: p.color, score: 0, members: [] })),
      turn: 0, over: false,
      tm, ts: tm * 60,
      tstart: tm > 0 ? Date.now() : null,
      pending: {},
      captains: players.map(() => null),
    };
    showScreen('game');
    if (tm > 0 && gs.tstart) startTimer();
    renderGame();
    return;
  }

  // ── Multiplayer via Firebase ───────────────────────────────────────────────
  isHost   = true;

  btn.textContent = 'SPEL AANMAKEN...';
  btn.disabled    = true;

  // Eigen lobbycode (optioneel)
  const customRaw = document.getElementById('customCode')?.value.trim().toUpperCase().replace(/[^A-Z0-9]/g, '') || '';
  if (customRaw) {
    if (customRaw.length !== 6) {
      btn.innerHTML = btnOrig; btn.disabled = false;
      err.style.display = 'block';
      err.textContent   = 'Eigen lobbycode moet precies 6 tekens zijn (letters/cijfers).';
      return;
    }
    const existing = await fbGet(customRaw);
    const taken = existing && existing.status !== 'over' && (!existing.expiresAt || existing.expiresAt > Date.now());
    if (taken) {
      btn.innerHTML = btnOrig; btn.disabled = false;
      err.style.display = 'block';
      err.textContent   = 'Deze lobbycode is al in gebruik. Kies een andere.';
      return;
    }
    gameCode = customRaw;
  } else {
    gameCode = generateCode();
  }

  const expiresAt = Date.now() + VALIDITY_MS;

  try {
    await fbSet(gameCode, {
      mode, sz, tm,
      judge:     judgeMode,
      status:    'lobby',
      over:      false,
      turn:      0,
      tstart:    0,
      cells,
      teams:     players.map(p => ({ name: p.name, color: p.color, score: 0, members: [] })),
      captains:  players.map(() => null),
      winner:    -1,
      winReason: '',
      expiresAt,
      // De toegangscode niet in de lobby zetten: die is voor iedereen met de lobbycode leesbaar.
      // De koppeling code → lobby staat al op de server (/api/redeem 'link').
      redemptionCode: null,
    });
    if (redeemCode) await fetch('/api/redeem', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'link', code: redeemCode, gameCode }) }).catch(() => {});
  } catch (e) {
    btn.innerHTML = btnOrig;
    btn.disabled  = false;
    err.style.display = 'block';
    err.textContent   = 'Verbinding met Firebase mislukt. Controleer je internetverbinding.';
    return;
  }

  btn.innerHTML = btnOrig;
  btn.disabled  = false;

  document.getElementById('waitCode').textContent       = gameCode;
  document.getElementById('waitSub').textContent        = 'Deel deze code met andere spelers';
  document.getElementById('waitStartBtn').style.display = 'block';
  document.getElementById('hostCaptainRow').style.display = judgeMode === 'captain' ? 'flex' : 'none';
  const initTeams = players.map(p => ({ ...p, members: [] }));
  renderWaitPlayers(initTeams);
  renderHostTeamPicker(initTeams);
  showScreen('wait');
  saveSession();
  fbListen(gameCode, onGameData);
}

// ── Joinen ────────────────────────────────────────────────────────────────────

async function searchGame() {
  const code = document.getElementById('joinCode').value.toUpperCase().replace(/[^A-Z0-9]/g, '');
  document.getElementById('joinErr').style.display = 'none';

  if (code.length !== 6) { showJoinErr('De code heeft 6 letters of cijfers, bijvoorbeeld ABC123'); return; }

  document.getElementById('joinSearchBtn').textContent = 'ZOEKEN...';
  const data = await fbGet(code);
  document.getElementById('joinSearchBtn').textContent = 'OPNIEUW ZOEKEN';

  if (!data)                    { showJoinErr('Spel niet gevonden. Controleer de code.'); return; }
  if (data.expiresAt && data.expiresAt < Date.now()) { showJoinErr('Dit spel is verlopen (72 uur verstreken).'); return; }
  if (data.status === 'playing'){ showJoinErr('Dit spel is al begonnen.'); return; }
  if (data.status === 'over')   { showJoinErr('Dit spel is afgelopen.'); return; }

  gameCode = code;
  renderJoinTeams(data.teams);
  document.getElementById('joinCaptainRow').style.display = data.judge === 'captain' ? 'flex' : 'none';
  document.getElementById('joinCaptain').checked = false;
  document.getElementById('joinDetails').style.display = 'block';
}

function renderJoinTeams(teams) {
  document.getElementById('joinTeamList').dataset.sel = '';
  document.getElementById('joinTeamList').innerHTML   = teams.map((t, i) => {
    const c       = COLS[t.color];
    const members = (t.members || []).join(', ') || 'Nog niemand';
    return `<button type="button" class="lb-pick" data-idx="${i}"
               style="background:linear-gradient(150deg,${c.m},${c.b});--glow:${c.m}44"
               onclick="selectJoinTeam(this,${i})">
              <span class="lb-pick__dot" style="background:${c.l};box-shadow:0 0 0 3px ${c.m}55"></span>
              <span style="flex:1;min-width:0;text-align:left">
                <span class="lb-pick__name" style="color:${c.l};display:block">${esc(t.name)}</span>
                <span style="font-family:'Nunito',sans-serif;font-size:11px;color:${c.l};opacity:.8">${esc(members)}</span>
              </span>
              <span class="lb-pick__check"><svg viewBox="0 0 24 24"><use href="#lb-seal"/></svg></span>
            </button>`;
  }).join('');
}

function selectJoinTeam(el, i) {
  document.querySelectorAll('#joinTeamList .lb-pick').forEach(e => e.classList.remove('sel-team'));
  el.classList.add('sel-team');
  document.getElementById('joinTeamList').dataset.sel = i;
}

// Voegt één naam toe aan een team zonder de namen van anderen te wissen.
// Firebase schrijft alleen als de lijst sinds het lezen niet is veranderd (ETag);
// doet iemand op hetzelfde moment mee, dan lezen we opnieuw en proberen het nog eens.
// Geeft de nieuwe teams terug, of null bij een verbindingsfout.
async function addMember(code, teamIdx, name) {
  const url = `${DB_URL}/games/${code}/teams/${teamIdx}/members.json`;
  for (let tries = 0; tries < 6; tries++) {
    try {
      const r = await fetch(url, { headers: { 'X-Firebase-ETag': 'true' } });
      const etag = r.headers.get('ETag');
      const cur = await r.json();
      const list = Array.isArray(cur) ? cur.filter(n => n != null) : [];
      const put = await fetch(url, {
        method: 'PUT',
        headers: etag ? { 'Content-Type': 'application/json', 'if-match': etag } : { 'Content-Type': 'application/json' },
        body: JSON.stringify([...list, name]),
      });
      if (put.ok) break;
      if (put.status !== 412) return null;
    } catch { return null; }
    await new Promise(res => setTimeout(res, 150 + Math.random() * 250));
  }
  const fresh = await fbGet(code);
  return fresh && Array.isArray(fresh.teams) ? fresh.teams : null;
}

let joinBusy = false;

async function confirmJoin() {
  const name    = document.getElementById('joinName').value.trim();
  const selRaw  = document.getElementById('joinTeamList').dataset.sel;
  const teamIdx = selRaw !== '' ? +selRaw : -1;

  if (!name)       { showJoinErr('Vul je naam in'); return; }
  if (teamIdx < 0) { showJoinErr('Kies een team'); return; }

  if (joinBusy) return;            // dubbel tikken: maar één keer meedoen
  joinBusy = true;
  const joinBtn = document.querySelector('[onclick="confirmJoin()"]');
  joinBtn.disabled = true;
  let data = null, teams = null;
  try {
    data = await fbGet(gameCode);
    if (data && Array.isArray(data.teams)) teams = await addMember(gameCode, teamIdx, name);
  } finally {
    joinBusy = false;
    joinBtn.disabled = false;
  }
  if (!data || !teams) { showJoinErr('Verbindingsfout. Probeer opnieuw.'); return; }

  if (data.judge === 'captain' && document.getElementById('joinCaptain').checked) {
    const ok = await setCaptainClaim(teamIdx, true);
    if (!ok) toast('Captain-rol van dit team is al ingenomen — je doet wel mee, maar zonder die rol.');
  }

  myTeamIdx = teamIdx;
  isHost    = false;
  document.getElementById('waitCode').textContent       = gameCode;
  document.getElementById('waitSub').textContent        = 'Wachten tot de host het spel start...';
  document.getElementById('waitStartBtn').style.display = 'none';
  document.getElementById('hostJoinCard').style.display = 'none';
  renderWaitPlayers(teams);
  showScreen('wait');
  saveSession();
  fbListen(gameCode, onGameData);
}

function showJoinErr(msg) {
  const el = document.getElementById('joinErr');
  el.textContent   = msg;
  el.style.display = 'block';
  // Op een klein scherm staat de melding soms boven buiten beeld
  try { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch {}
}

// ── Wait scherm (lobby) ───────────────────────────────────────────────────────

function renderHostTeamPicker(teams) {
  const list = document.getElementById('hostTeamList');
  if (!list) return;
  list.dataset.sel = '';
  list.innerHTML = teams.map((t, i) => {
    const c = COLS[t.color];
    return `<button type="button" class="lb-pick" data-idx="${i}"
               style="background:linear-gradient(150deg,${c.m},${c.b});--glow:${c.m}44"
               onclick="selectHostTeam(this,${i})">
              <span class="lb-pick__dot" style="background:${c.l};box-shadow:0 0 0 3px ${c.m}55"></span>
              <span class="lb-pick__name" style="color:${c.l}">${esc(t.name)}</span>
              <span class="lb-pick__check"><svg viewBox="0 0 24 24"><use href="#lb-seal"/></svg></span>
            </button>`;
  }).join('');
}

function selectHostTeam(el, i) {
  document.querySelectorAll('#hostTeamList .lb-pick').forEach(e => e.classList.remove('sel-team'));
  el.classList.add('sel-team');
  document.getElementById('hostTeamList').dataset.sel = i;
}

function renderWaitPlayers(teams) {
  document.getElementById('waitPlayers').innerHTML = teams.map(t => {
    const c       = COLS[t.color];
    const members = (t.members || []).join(', ') || 'Nog niemand gejoint';
    return `<div class="lb-lobbyteam" style="--tc:${c.m}40;--tbg:${c.m}12;--glow:${c.m}55">
              <span class="lb-lobbyteam__badge" style="background:${c.m}"><svg viewBox="0 0 24 24"><use href="#lb-user"/></svg></span>
              <span><span class="lb-lobbyteam__name">${esc(t.name)}</span><span class="lb-lobbyteam__sub">${esc(members)}</span></span>
            </div>`;
  }).join('');
}

async function hostStartGame() {
  if (!isHost || !gameCode) return;

  const name    = document.getElementById('hostName').value.trim();
  const selRaw  = document.getElementById('hostTeamList').dataset.sel;
  const teamIdx = selRaw !== '' ? +selRaw : -1;
  const errEl   = document.getElementById('hostJoinErr');

  if (!name) {
    errEl.textContent = 'Vul eerst je naam in';
    errEl.style.display = 'block';
    return;
  }
  if (teamIdx < 0) {
    errEl.textContent = 'Kies eerst een team';
    errEl.style.display = 'block';
    return;
  }
  errEl.style.display = 'none';

  const btn = document.getElementById('waitStartBtn');
  btn.textContent = 'STARTEN...';
  btn.disabled    = true;

  // Add host to chosen team, then set status to playing
  try {
    const data  = await fbGet(gameCode);
    if (!data || !Array.isArray(data.teams)) throw new Error('lobby niet leesbaar');
    // Host erbij zetten zonder de rest van de teamlijst te overschrijven (iemand kan net
    // tegelijk meedoen). Staat de naam er al (opnieuw op Start na een fout), dan niet nog eens.
    if (!(data.teams[teamIdx]?.members || []).includes(name)) {
      if (!(await addMember(gameCode, teamIdx, name))) throw new Error('meedoen mislukt');
    }

    if (data?.judge === 'captain' && document.getElementById('hostCaptain').checked) {
      const ok = await setCaptainClaim(teamIdx, true);
      if (!ok) toast('Captain-rol van dit team is al ingenomen — je speelt wel mee, maar zonder die rol.');
    }

    // fbPatchPath controleert res.ok en gooit bij een fout, zodat een mislukte start
    // zichtbaar wordt (fbPatch negeert de status en zou de start stil laten mislukken).
    await fbPatchPath(`games/${gameCode}`, { status: 'playing', tstart: Date.now() });
  } catch (e) {
    btn.textContent     = 'SPEL STARTEN';
    btn.disabled        = false;
    errEl.textContent   = 'Spel starten mislukt — controleer je internetverbinding en probeer opnieuw.';
    errEl.style.display = 'block';
    return;
  }

  myTeamIdx       = teamIdx;
  saveSession();
  btn.textContent = 'SPEL STARTEN';
  btn.disabled    = false;
}

function leaveWait() {
  stopListening();
  showHome();
}

// ── Firebase data handler ─────────────────────────────────────────────────────

function onGameData(data) {
  if (!data) return;
  // Kapotte of half geschreven lobby: negeren in plaats van stil vastlopen.
  if (!Array.isArray(data.teams) || ((data.status === 'playing' || data.status === 'over') && !Array.isArray(data.cells))) return;
  const screen = document.querySelector('.screen.active')?.id;

  if (data.status === 'lobby') {
    if (screen === 'wait') {
      renderWaitPlayers(data.teams);
      // Keep host team picker in sync but preserve current selection
      if (isHost) {
        const sel = document.getElementById('hostTeamList')?.dataset.sel;
        renderHostTeamPicker(data.teams);
        if (sel !== '') {
          const el = document.querySelector(`#hostTeamList [data-idx="${sel}"]`);
          if (el) el.classList.add('sel-team');
          document.getElementById('hostTeamList').dataset.sel = sel;
        }
      }
    }
    return;
  }

  if (data.status === 'playing' || data.status === 'over') {
    if (screen === 'wait') {
      // Eerste keer: initialiseer gs en ga naar game scherm
      photos = {};
      const tm = data.tm || 0;
      gs = {
        judge:   data.judge || 'off',
        mode:    data.mode,
        sz:      data.sz,
        cells:   data.cells.map(c => ({ ...c, photo: c.photo || null })),
        players: data.teams,
        turn:    data.turn,
        over:    data.over || data.status === 'over',
        tm,
        ts:      tm * 60,
        tstart:  data.tstart || null,
        pending: data.pending || {},
        captains: data.captains || [],
      };
      computeScores();
      showScreen('game');
      if (tm > 0 && gs.tstart) startTimer();
      renderGame();

    } else if (screen === 'game' && gs) {
      const wasOver = gs.over;
      gs.cells    = data.cells.map((c, i) => ({ ...c, photo: c.photo || gs.cells[i]?.photo || null }));
      gs.players  = data.teams;
      gs.turn     = data.turn;
      gs.pending  = data.pending || {};
      gs.captains = data.captains || [];
      computeScores();
      gs.over    = data.over || data.status === 'over';
      renderGame();
      if (document.getElementById('rov').classList.contains('show')) renderReview();

      if (!wasOver && gs.over) {
        clearInterval(ti);
        if (data.winner >= 0) showWinner(data.winner, data.winReason, data.winIsBingo);
        else showTie(data.winReason, data.winIsBingo);
      }
    }
  }
}

// ── Scores ────────────────────────────────────────────────────────────────────
// Score = aantal vakjes dat een team heeft geclaimd. Afgeleid uit de cellen
// (de bron van waarheid), zodat gelijktijdige claims de score nooit mis laten lopen.
function computeScores() {
  if (!gs) return;
  gs.players.forEach((p, k) => {
    p.score = gs.cells.filter(c => c.claimed === k + 1).length;
  });
}

// ── Game state sync naar Firebase ─────────────────────────────────────────────

async function syncGameState(opts = {}) {
  if (!gameCode) return;
  await fbPatch(gameCode, {
    cells:     gs.cells.map(c => ({ text: c.text, free: c.free, claimed: c.claimed, wc: c.wc, photo: (c.photo && c.photo.startsWith('http')) ? c.photo : null, mtype: c.mtype || 'image', verdict: c.verdict || null })),
    teams:     gs.players.map(p => ({ name: p.name, color: p.color, score: p.score, members: p.members || [] })),
    turn:      gs.turn,
    over:      gs.over,
    status:    gs.over ? 'over' : 'playing',
    winner:     opts.winner !== undefined ? opts.winner : -1,
    winReason:  opts.winReason || '',
    winIsBingo: opts.isBingo === true,
  });
}

// Gerichte sync van één claim — patcht alleen het vakje + de teamscore, zodat
// gelijktijdige claims op verschillende vakjes elkaar niet overschrijven.
async function syncClaim(i) {
  if (!gameCode) return;
  const c = gs.cells[i];
  await fbPatchPath(`games/${gameCode}/cells/${i}`, {
    claimed: c.claimed,
    photo:   (c.photo && c.photo.startsWith('http')) ? c.photo : null,
    mtype:   c.mtype || 'image',
    verdict: c.verdict || null,
  });
}

// ── Timer ─────────────────────────────────────────────────────────────────────

function startTimer() {
  clearInterval(ti);
  ti = setInterval(() => {
    if (!gs || gs.over) { clearInterval(ti); return; }
    const elapsed = Math.floor((Date.now() - gs.tstart) / 1000);
    const rem     = Math.max(0, gs.ts - elapsed);
    updateTimerDisplay(rem, gs.ts);
    if (rem <= 0) { clearInterval(ti); timeUp(); }
  }, 500);
}

function updateTimerDisplay(rem, tot) {
  const el = document.getElementById('tdsp');
  const tf = document.getElementById('tfill');
  const m  = Math.floor(rem / 60);
  const s  = rem % 60;
  el.textContent      = `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  el.style.color      = rem < 60 ? '#B3414B' : rem < tot * .25 ? '#C06A00' : '#241B12';
  tf.style.width      = `${Math.round(rem / tot * 100)}%`;
  document.getElementById('tlbl').textContent = `${Math.ceil(rem / 60)} min over`;
}

// Spel handmatig beëindigen (Stop-knop): toont de uitslag + aftermovie, voor iedereen.
function endGameNow() {
  if (!gs || gs.over) { resetGame(); return; }
  gs.over = true;
  clearInterval(ti);
  renderGame();
  const max = Math.max(...gs.players.map(p => p.score));
  const ws  = gs.players.map((p, i) => ({ ...p, i })).filter(p => p.score === max);
  const wi  = ws.length === 1 ? ws[0].i : -1;
  const wr  = ws.length === 1 ? 'Spel gestopt — meeste vakjes wint!' : 'Spel gestopt — gelijkspel!';
  if (wi >= 0) showWinner(wi, wr, false); else showTie(wr, false);
  syncGameState({ winner: wi, winReason: wr, isBingo: false });
}

function timeUp() {
  gs.over = true;
  renderGame();
  const max     = Math.max(...gs.players.map(p => p.score));
  const winners = gs.players.map((p, i) => ({ ...p, i })).filter(p => p.score === max);
  if (winners.length === 1) {
    showWinner(winners[0].i, 'Tijd is om! Meeste vakjes wint.', false);
    syncGameState({ winner: winners[0].i, winReason: 'Tijd is om! Meeste vakjes wint.', isBingo: false });
  } else {
    showTie('Tijd is om — gelijkspel!', false);
    syncGameState({ winner: -1, winReason: 'Tijd is om — gelijkspel!', isBingo: false });
  }
}

// ── Cell font sizing ──────────────────────────────────────────────────────────
// Scale font size so text always fits: larger cells + shorter text = bigger font.
// Formula: available_side / sqrt(charCount * charAspect)
// charAspect ≈ 0.65 accounts for character width vs height ratio + line-height.

function cellFontSize(cp, text, sz = 5) {
  const avail   = cp - 8;                                           // min. padding
  const byArea  = avail / Math.sqrt(text.length * 0.92);            // 0.92 ~ bredere Nunito-700 letters
  const longest = Math.max(...String(text).split(/s+/).map(w => w.length));
  const byWord  = avail / (longest * 0.6);                          // het langste woord moet op één regel passen
  // Leesbaar op een telefoon: minimaal 10px (was 7). Het vakje groeit mee in hoogte.
  // Alleen bij grote borden (7x7 en meer) blijft de tekst kleiner, anders past er niets op het scherm.
  return Math.max(sz >= 7 ? 9 : 10, Math.min(14, Math.floor(Math.min(byArea, byWord))));
}

// ── Render game ───────────────────────────────────────────────────────────────

function renderGame() {
  const m  = MODES.find(x => x.id === gs.mode);
  const st = MODE_STYLE[gs.mode] || MODE_STYLE.family;
  document.getElementById('mlbl').innerHTML =
    `<div class="lb-sticker" style="--c:var(${st.c});width:38px;height:38px;border-radius:13px;border-width:2.5px"><svg viewBox="0 0 24 24"><use href="#${st.icon}"/></svg></div>` +
    `<span class="lb-mname">${m.name}</span>`;

  if (gs.tm > 0) document.getElementById('tbar').style.display = 'flex';
  // Alleen de host kan het spel voor iedereen stoppen (een misser naast "Film" mag het potje niet beëindigen).
  const stopBtn = document.querySelector('.lb-btn--stop');
  if (stopBtn) stopBtn.style.display = isHost || !gameCode ? '' : 'none';

  document.getElementById('pchips').innerHTML = gs.players.map(p => {
    const c = COLS[p.color];
    return `<div class="lb-team" style="background:${c.b};color:${c.l};box-shadow:0 5px 13px ${c.m}55">
              <span class="lb-team__name">${esc(p.name)}</span>
              <span class="lb-team__count" style="color:${c.l}">${p.score}</span>
            </div>`;
  }).join('');

  document.getElementById('turnl').innerHTML = '';

  const pendingCount = visiblePendingEntries().length;
  const revBtn = document.getElementById('revBtn');
  if ((isHost || isCaptainOfTeam(myTeamIdx)) && pendingCount > 0) {
    revBtn.style.display = 'inline-flex';
    document.getElementById('revCount').textContent = pendingCount;
  } else {
    revBtn.style.display = 'none';
  }

  const board = document.getElementById('board');
  const sz    = gs.sz;
  const gapPx = sz >= 6 ? 5 : 8;
  board.style.gap = gapPx + 'px';
  const available = Math.min(window.innerWidth, 480) - 24; // phone-first: max 480px, 12px padding elk
  const gaps      = (sz - 1) * gapPx;
  const cp        = Math.max(44, Math.min(88, Math.floor((available - gaps) / sz)));
  board.style.gridTemplateColumns = `repeat(${sz}, ${cp}px)`;
  const showIcon  = cp >= 72;   // alleen iconen tonen bij ruime tegels (3x3/4x4); anders kleur+tint

  board.innerHTML = gs.cells.map((cell, i) => {
    if (cell.free) {
      return `<div class="lb-tile lb-tile--free" style="width:${cp}px;min-height:${cp}px">
                <svg viewBox="0 0 24 24" style="width:${Math.round(cp * 0.4)}px;height:${Math.round(cp * 0.4)}px"><use href="#lb-star"/></svg>
                <span style="font-size:${Math.max(11, Math.round(cp * 0.2))}px">VRIJ</span>
              </div>`;
    }

    const tt = tileType(cell.text);

    if (cell.claimed) {
      const p        = gs.players[cell.claimed - 1];
      const c        = COLS[p.color];
      const showOwner = cp >= 54;
      const cfs      = cellFontSize(showOwner ? cp - 12 : cp, cell.text, sz);
      const owner    = showOwner ? `<span class="lb-tile__owner" style="color:${c.l}">${esc(String(p.name || '').substring(0, 9))}</span>` : '';
      const photoBadge = cell.photo ? `<span class="lb-tile__pb" style="color:#fff">${BTN.camSm}</span>` : '';
      return `<div class="lb-tile ${tt.cls} is-claimed${cell.wc ? ' wc' : ''}"
                 style="width:${cp}px;min-height:${cp}px;background:${c.b};--glow:${c.m}66"
                 onclick="clickCell(${i})">
                ${photoBadge}
                <span class="lb-tile__text" style="font-size:${cfs}px;color:${c.l}">${esc(cell.text)}</span>
                ${owner}
                <span class="lb-seal"><svg viewBox="0 0 24 24"><use href="#lb-seal"/></svg></span>
              </div>`;
    }

    const fs = cellFontSize(showIcon ? cp - 16 : cp, cell.text, sz);
    const ic = showIcon
      ? `<svg class="lb-tile__icon" viewBox="0 0 24 24" style="width:${Math.round(cp * 0.28)}px;height:${Math.round(cp * 0.28)}px"><use href="#${tt.icon}"/></svg>`
      : '';
    const isPending  = !!gs.pending?.[i];
    const pendingTag = isPending ? `<span class="lb-tile__pending"><svg viewBox="0 0 24 24"><use href="#lb-clock"/></svg></span>` : '';
    return `<div class="lb-tile ${tt.cls}${isPending ? ' is-pending' : ''}" style="width:${cp}px;min-height:${cp}px" onclick="clickCell(${i})">
              ${pendingTag}
              ${ic}
              <span class="lb-tile__text" style="font-size:${fs}px">${esc(cell.text)}</span>
            </div>`;
  }).join('');

  renderGallery();
}

// ── Claim flow ────────────────────────────────────────────────────────────────

function clickCell(i) {
  if (gs.over) return;
  const cell = gs.cells[i];
  if (cell.free || cell.claimed || gs.pending?.[i]) return;

  pci            = i;
  pendingTeamIdx = -1;

  document.getElementById('ptxt').textContent     = cell.text;
  document.getElementById('pprev').style.display  = 'none';
  document.getElementById('pprev').src            = '';
  document.getElementById('pprevv').style.display = 'none';
  document.getElementById('pprevv').removeAttribute('src');
  document.getElementById('pconf').style.display  = 'none';
  document.getElementById('pshoot').style.display = 'none';
  document.getElementById('pfile').value          = '';
  document.getElementById('pverdict').style.display = 'none';
  pendingFile = null;

  if (myTeamIdx >= 0) {
    // Player is on a specific team — skip selector, go straight to photo
    document.getElementById('pins').innerHTML = '';
    selectClaimTeam(myTeamIdx);
  } else {
    // Unknown device or spectator — show team selector
    document.getElementById('pins').innerHTML =
      `<div style="margin-bottom:10px;font-size:12px;color:var(--muted);font-family:'Orbitron',monospace;letter-spacing:0.08em">WIE CLAIMT DIT?</div>` +
      `<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">` +
      gs.players.map((p, idx) => {
        const c = COLS[p.color];
        return `<button class="btn team-sel-btn" data-idx="${idx}"
                   style="background:${c.b};border:2px solid ${c.m};color:${c.l};padding:7px 16px;font-family:'DM Sans',sans-serif;font-size:13px;font-weight:600;letter-spacing:0"
                   onclick="selectClaimTeam(${idx})">${esc(p.name)}</button>`;
      }).join('') +
      `</div>`;
  }

  document.getElementById('pmod').classList.add('show');
}

function selectClaimTeam(idx) {
  pendingTeamIdx = idx;
  const p = gs.players[idx];
  const c = COLS[p.color];

  // Visually highlight selected team button
  document.querySelectorAll('.team-sel-btn').forEach(btn => {
    const selected = +btn.dataset.idx === idx;
    btn.style.opacity   = selected ? '1' : '0.4';
    btn.style.transform = selected ? 'scale(1.06)' : 'scale(1)';
  });

  // Show instruction + photo button
  const existing = document.getElementById('pins').querySelector('.claim-instr');
  if (existing) existing.remove();
  const instr = document.createElement('div');
  instr.className = 'claim-instr';
  instr.style.cssText = 'margin-top:10px;font-size:12px;color:var(--muted)';
  instr.textContent   = `${p.name}: maak een foto of video als bewijs!`;
  document.getElementById('pins').appendChild(instr);

  document.getElementById('pshoot').style.display = 'inline-block';
  document.getElementById('pshoot').innerHTML = BTN.camera + 'Foto/video';
}

function closeClaimModal() {
  document.getElementById('pmod').classList.remove('show');
  document.getElementById('pverdict').style.display = 'none';
  try { document.getElementById('pprevv').pause(); } catch {}
  pci            = -1;
  pendingTeamIdx = -1;
  pendingFile    = null;
}

// Toon het oordeel van De Rechter in de claim-modal.
// rejected=true → rode afkeuring (blokkerend); de speler kan een andere foto kiezen.
function showVerdict(verdict, rejected) {
  const el = document.getElementById('pverdict');
  const ok = !rejected;
  const bg = ok ? 'var(--grn-surf)' : 'var(--red-surf)';
  const bd = ok ? 'var(--grn-bdr)'  : 'var(--red-bdr)';
  const tc = ok ? '#257a4a'         : '#b23b27';
  const title = rejected ? 'Afgekeurd door De Rechter' : `De Rechter: ${verdict.score}/10`;
  el.style.cssText = `display:block;margin:10px 0;padding:11px 13px;border-radius:10px;text-align:left;background:${bg};border:1px solid ${bd}`;
  el.innerHTML =
    `<div style="font-family:'Orbitron',monospace;font-size:10px;letter-spacing:0.08em;color:${tc};margin-bottom:5px">${title}</div>` +
    `<div style="font-size:13px;color:var(--txt);line-height:1.45">${(verdict.comment || '').replace(/</g,'&lt;')}</div>` +
    (rejected ? `<div style="font-size:12px;color:var(--muted);margin-top:7px">Kies een andere foto en probeer opnieuw, of annuleer.</div>` : '');
}

document.getElementById('pfile').addEventListener('change', async function () {
  if (!this.files || !this.files[0]) return;
  document.getElementById('pverdict').style.display = 'none';
  const file    = this.files[0];
  const isVideo = file.type.startsWith('video');

  if (isVideo) {
    let dur = 0;
    try { dur = await videoDuration(file); } catch { dur = 0; }
    if (dur > MAX_VIDEO_SEC + 0.5) {
      alert(`Deze video duurt ${Math.round(dur)} seconden. Maximaal ${MAX_VIDEO_SEC} seconden — neem een kortere clip op.`);
      this.value = '';
      return;
    }
  }

  pendingFile = file;
  const objUrl = URL.createObjectURL(file);
  const img = document.getElementById('pprev');
  const vid = document.getElementById('pprevv');
  if (isVideo) {
    img.style.display = 'none';
    vid.src = objUrl;
    vid.style.display = 'block';
  } else {
    try { vid.pause(); } catch {}
    vid.style.display = 'none';
    img.src = objUrl;
    img.style.display = 'block';
  }
  document.getElementById('pconf').style.display = 'inline-block';
  document.getElementById('pshoot').innerHTML = BTN.camera + 'Andere opname';
});

async function confirmClaim() {
  const i = pci;
  if (i < 0 || pendingTeamIdx < 0) {
    // No team selected — shake the team buttons as a hint
    document.querySelectorAll('.team-sel-btn').forEach(btn => {
      btn.style.animation = 'none';
      btn.offsetHeight; // reflow
      btn.style.animation = 'shake .35s ease';
    });
    return;
  }

  const confBtn   = document.getElementById('pconf');
  const claimHtml = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;margin-right:4px"><path d="M2.5 7l3.5 3.5L12 4"/></svg>Claim!';

  // ── Foto/video rechtstreeks naar Cloudinary uploaden ────────────────────────
  let mediaUrl = null, mediaType = 'image';
  if (pendingFile) {
    confBtn.textContent = 'Uploaden...';
    confBtn.disabled = true;
    const up = await uploadMedia(pendingFile);
    confBtn.innerHTML = claimHtml;
    confBtn.disabled = false;
    if (!up) {
      alert('Uploaden mislukt. Controleer je verbinding en probeer het opnieuw, of kies een ander bestand.');
      return;
    }
    mediaUrl  = up.url;
    mediaType = up.type;
  }

  // ── De Rechter beoordeelt (video → stilstaand frame) ────────────────────────
  let verdict = null;
  const judgeImg = mediaType === 'video' ? videoFrameUrl(mediaUrl) : mediaUrl;
  if ((gs.judge === 'advisory' || gs.judge === 'blocking') && judgeImg) {
    confBtn.textContent = 'Rechter beoordeelt...';
    confBtn.disabled = true;
    verdict = await judgePhoto(gs.cells[i].text, judgeImg, i);
    confBtn.innerHTML = claimHtml;
    confBtn.disabled = false;

    // Blokkerend + zeker afgekeurd (niet twijfelend) → claim telt niet; toon oordeel
    if (gs.judge === 'blocking' && verdict && verdict.approved === false && !verdict.uncertain) {
      showVerdict(verdict, true);
      return;
    }
  }

  // ── Goedkeuring nodig? (teamcaptain-modus, of AI twijfelt in blokkerend-modus) ──
  let needApproval = false;
  let reviewerIdx  = null;
  if (gs.judge === 'captain') {
    needApproval = true;
    reviewerIdx  = reviewerTeamIdx(pendingTeamIdx, gs.players.length); // nooit het eigen team
  } else if (gs.judge === 'blocking' && verdict?.uncertain) {
    needApproval = true; // host beslist bij AI-twijfel (ongewijzigd gedrag)
    if (isHost) needApproval = false; // de host is zelf de goedkeurder
  }

  // ── Race condition guard: verify cell is still unclaimed/unqueued on the server ──
  if (gameCode) {
    confBtn.textContent = '...';
    confBtn.disabled = true;
    const latest = await fbGet(gameCode);
    confBtn.innerHTML = claimHtml;
    confBtn.disabled = false;
    if (latest?.cells?.[i]?.claimed || latest?.pending?.[i]) {
      closeClaimModal();
      return; // already taken/pending — silently close, board will sync via SSE
    }
  }

  if (needApproval) {
    const pn = pendingTeamIdx + 1;
    await submitPending(i, pn, mediaUrl, mediaType, verdict, reviewerIdx);
    closeClaimModal();
    toast(gs.judge === 'captain' ? 'Verstuurd — wacht op goedkeuring van de teamcaptain.' : 'Verstuurd — wacht op goedkeuring van de host.');
    return;
  }

  const pi = pendingTeamIdx;
  const pn = pi + 1;
  const cell = gs.cells[i];
  cell.photo = mediaUrl;
  cell.mtype = mediaType;
  if (verdict) cell.verdict = { score: verdict.score, comment: verdict.comment, approved: verdict.approved !== false };

  closeClaimModal();
  await finalizeClaim(i, pn);
}

// Past een claim toe op een vakje (cell.claimed wordt al elders gezet, incl. photo/mtype/verdict),
// checkt win/bord-vol en synct naar Firebase. Gebruikt door confirmClaim én approveClaim.
async function finalizeClaim(i, pn) {
  const cell = gs.cells[i];
  cell.claimed = pn;
  computeScores();

  const winLine = checkBingo(pn);
  if (winLine) {
    gs.over = true;
    winLine.forEach(x => gs.cells[x].wc = true);
    clearInterval(ti);
    renderGame();
    showWinner(pn - 1, 'Volledige rij voltooid!', true);
    await syncGameState({ winner: pn - 1, winReason: 'Volledige rij voltooid!', isBingo: true });
    return;
  }

  if (gs.cells.filter(c => !c.free && !c.claimed).length === 0) {
    gs.over = true;
    clearInterval(ti);
    renderGame();
    const max = Math.max(...gs.players.map(p => p.score));
    const ws  = gs.players.map((p, x) => ({ ...p, i: x })).filter(p => p.score === max);
    const wi  = ws.length === 1 ? ws[0].i : -1;
    const wr  = ws.length === 1 ? 'Bord vol — meeste vakjes wint!' : 'Bord vol — gelijkspel!';
    if (wi >= 0) showWinner(wi, wr, false); else showTie(wr, false);
    await syncGameState({ winner: wi, winReason: wr, isBingo: false });
    return;
  }

  renderGame();
  const tEl = document.getElementById('board').children[i];
  if (tEl) { tEl.classList.add('lb-pop'); setTimeout(() => tEl.classList.remove('lb-pop'), 460); }
  await syncClaim(i);
}

// ── Goedkeuring (wachtrij) — teamcaptains of host bij AI-twijfel ─────────────

// Cyclische toewijzing: team i wordt gekeurd door de captain van het volgende
// team (laatste team rond naar het eerste). Niemand keurt ooit het eigen team.
function reviewerTeamIdx(teamIdx, numTeams) {
  return (teamIdx + 1) % numTeams;
}

function isCaptainOfTeam(teamIdx) {
  return gs?.captains?.[teamIdx] === deviceId;
}

// Claimt (of laat los) de captain-rol van een team. Faalt zacht als een ander
// device deze rol al heeft — geen harde fout, gewoon een toast/melding.
async function setCaptainClaim(teamIdx, on) {
  if (!gameCode) return true; // lokale modus: geen Firebase, lokaal altijd toegestaan
  if (on) {
    const latest = await fbGetPath(`games/${gameCode}/captains/${teamIdx}`);
    if (latest && latest !== deviceId) return false;
  }
  await fbSetPath(`games/${gameCode}/captains/${teamIdx}`, on ? deviceId : null);
  return true;
}

// Mid-game togglen vanuit het scorebord.
async function toggleCaptain(teamIdx, checked) {
  const ok = await setCaptainClaim(teamIdx, checked);
  if (!ok) {
    toast('Deze rol is al ingenomen door iemand anders in je team.');
    renderScoreboard();
    return;
  }
  gs.captains = gs.captains || [];
  gs.captains[teamIdx] = checked ? deviceId : null;
  renderScoreboard();
  renderGame();
}

// Pending-items die DIT device mag keuren: de host ziet alles (vangnet, o.a.
// AI-twijfel zonder specifieke reviewer), een captain ziet alleen claims van
// het team waarvoor die als reviewer is toegewezen.
function visiblePendingEntries() {
  const entries = Object.entries(gs.pending || {});
  if (isHost) return entries;
  if (myTeamIdx >= 0 && isCaptainOfTeam(myTeamIdx)) {
    return entries.filter(([, p]) => p.reviewer === myTeamIdx);
  }
  return [];
}

async function submitPending(i, team, url, mtype, verdict, reviewer) {
  const entry = { cell: i, team, photo: url || null, mtype, verdict: verdict || null, reviewer: reviewer ?? null };
  gs.pending = gs.pending || {};
  gs.pending[i] = entry;
  renderGame();
  await fbPatchPath(`games/${gameCode}/pending/${i}`, entry);
}

function toggleReview() {
  const el = document.getElementById('rov');
  const opening = !el.classList.contains('show');
  if (opening) renderReview();
  el.classList.toggle('show');
}

function closeReview() {
  document.getElementById('rov').classList.remove('show');
}

function renderReview() {
  const list = document.getElementById('rlist');
  const entries = visiblePendingEntries();
  if (!entries.length) {
    list.innerHTML = '<div class="rv-empty">Geen claims om te keuren.</div>';
    return;
  }
  list.innerHTML = entries.map(([i, p]) => {
    const idx    = +i;
    const cellTx = gs.cells[idx]?.text || '';
    const player = gs.players[p.team - 1];
    const c      = player ? COLS[player.color] : { b: '#eee', l: '#333' };
    const media  = p.photo
      ? (p.mtype === 'video'
          ? `<video src="${safeUrl(p.photo)}" controls playsinline preload="metadata"></video>`
          : `<img src="${safeUrl(p.photo)}" alt="bewijsfoto">`)
      : '';
    const verdictHtml = p.verdict
      ? `<div class="rv-verdict">★ ${esc(p.verdict.score)}/10${p.verdict.uncertain ? ' — De Rechter twijfelt' : ''} — ${(p.verdict.comment || '').replace(/</g,'&lt;')}</div>`
      : '';
    return `<div class="rv-row">
              <div class="rv-task">${esc(cellTx)}</div>
              <span class="rv-team" style="background:${c.b};color:${c.l}">${player ? esc(player.name) : ''}</span>
              <div class="rv-media">${media}</div>
              ${verdictHtml}
              <div class="rv-actions">
                <button class="btn bg2" onclick="rejectClaim(${idx})">Afwijzen</button>
                <button class="btn bp" onclick="approveClaim(${idx})">Goedkeuren</button>
              </div>
            </div>`;
  }).join('');
}

async function approveClaim(i) {
  const p = gs.pending?.[i];
  if (!p) return;
  delete gs.pending[i];
  const cell = gs.cells[i];
  cell.photo   = p.photo;
  cell.mtype   = p.mtype;
  cell.verdict = p.verdict || null;
  await fetch(`${DB_URL}/games/${gameCode}/pending/${i}.json`, { method: 'DELETE' });
  renderReview();
  await finalizeClaim(i, p.team);
}

async function rejectClaim(i) {
  if (!gs.pending?.[i]) return;
  delete gs.pending[i];
  await fetch(`${DB_URL}/games/${gameCode}/pending/${i}.json`, { method: 'DELETE' });
  renderGame();
  renderReview();
}

// ── Toast ─────────────────────────────────────────────────────────────────────

let toastTimer = null;
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
}

function checkBingo(pn) {
  const sz = gs.sz;
  const c  = gs.cells;
  const ok = i => c[i].claimed === pn || c[i].free;

  for (let r = 0; r < sz; r++) {
    const row = [...Array(sz)].map((_, i) => r * sz + i);
    if (row.every(ok)) return row;
  }
  for (let col = 0; col < sz; col++) {
    const col2 = [...Array(sz)].map((_, i) => i * sz + col);
    if (col2.every(ok)) return col2;
  }
  const d1 = [...Array(sz)].map((_, i) => i * sz + i);
  if (d1.every(ok)) return d1;
  const d2 = [...Array(sz)].map((_, i) => i * sz + (sz - 1 - i));
  if (d2.every(ok)) return d2;
  return null;
}

// ── Win / tie ─────────────────────────────────────────────────────────────────

// renderWinBadge: maakt op het eindscherm direct duidelijk of de winst een
// echte Bingo (volledige rij/kolom/diagonaal) was, of dat het spel om een
// andere reden afliep (timer/stop/bord vol) — voorkomt verwarring bij spelers
// die de live-update misten.
function renderWinBadge(isBingo) {
  const el = document.getElementById('wbadge');
  if (isBingo === true)       { el.textContent = '🎉 BINGO!'; el.className = 'is-bingo'; }
  else if (isBingo === false) { el.textContent = 'GEEN BINGO — EINDSTAND'; el.className = 'is-nobingo'; }
  else                         { el.textContent = ''; el.className = ''; }
}

function showWinner(pi, reason, isBingo) {
  clearInterval(ti);
  const p = gs.players[pi];
  const c = COLS[p.color];
  renderWinBadge(isBingo);
  document.getElementById('wtitle').textContent  = p.name + ' wint!';
  document.getElementById('wtitle').style.color  = c.m;
  document.getElementById('wreason').textContent = reason;
  const sorted = [...gs.players.map((pl, i) => ({ ...pl, i }))].sort((a, b) => b.score - a.score);
  document.getElementById('pod').innerHTML = sorted.map(pl =>
    `<div class="pe">
       <div class="ps" style="color:${COLS[pl.color].m}">${pl.score}</div>
       <div class="pn">${esc(pl.name)}</div>
     </div>`
  ).join('');
  document.getElementById('sov').classList.remove('show');
  document.getElementById('wov').classList.add('show');
}

function showTie(msg, isBingo) {
  clearInterval(ti);
  renderWinBadge(isBingo === undefined ? false : isBingo);
  document.getElementById('wtitle').textContent  = 'Gelijkspel!';
  document.getElementById('wtitle').style.color  = '#ffcc00';
  document.getElementById('wreason').textContent = msg || '';
  const sorted = [...gs.players.map((pl, i) => ({ ...pl, i }))].sort((a, b) => b.score - a.score);
  document.getElementById('pod').innerHTML = sorted.map(pl =>
    `<div class="pe">
       <div class="ps" style="color:${COLS[pl.color].m}">${pl.score}</div>
       <div class="pn">${esc(pl.name)}</div>
     </div>`
  ).join('');
  document.getElementById('sov').classList.remove('show');
  document.getElementById('wov').classList.add('show');
}

// ── Help ──────────────────────────────────────────────────────────────────────

function toggleHelp() {
  document.getElementById('hov').classList.toggle('show');
}

// ── Scoreboard ───────────────────────────────────────────────────────────────

function toggleScoreboard() {
  const el = document.getElementById('sov');
  const opening = !el.classList.contains('show');
  if (opening) renderScoreboard();
  el.classList.toggle('show');
}

function renderScoreboard() {
  if (!gs) return;
  const sorted = [...gs.players.map((p, i) => ({ ...p, i }))]
    .sort((a, b) => b.score - a.score);

  const medals = ['🥇', '🥈', '🥉'];
  let lastScore = -1, rank = 0;

  document.getElementById('sblist').innerHTML = sorted.map((p, idx) => {
    if (p.score !== lastScore) { rank = idx + 1; lastScore = p.score; }
    const c       = COLS[p.color];
    const members = (p.members || []).join(', ');
    const medal   = rank <= 3 ? medals[rank - 1] : `${rank}`;
    let captainHtml = '';
    if (gs.judge === 'captain') {
      const hasCaptain = !!(gs.captains && gs.captains[p.i]);
      captainHtml = p.i === myTeamIdx
        ? `<label class="sb-captain"><input type="checkbox" ${isCaptainOfTeam(p.i) ? 'checked' : ''} onchange="toggleCaptain(${p.i}, this.checked)">Ik ben captain</label>`
        : `<span class="sb-captain-badge ${hasCaptain ? 'is-set' : ''}">${hasCaptain ? '👑 Captain toegewezen' : '⚠ Nog geen captain'}</span>`;
    }
    return `<div class="sb-row" style="background:${c.b};border-color:${c.m}55">
              <div class="sb-rank">${medal}</div>
              <div style="flex:1;min-width:0">
                <div class="sb-name" style="color:${c.l}">${esc(p.name)}</div>
                ${members ? `<div class="sb-members">${esc(members)}</div>` : ''}
                ${captainHtml}
              </div>
              <div class="sb-score" style="color:${c.m}">${p.score}</div>
            </div>`;
  }).join('');
}

// ── Gallery ───────────────────────────────────────────────────────────────────

function toggleGallery() {
  const ov = document.getElementById('galov');
  const opening = !ov.classList.contains('show');
  if (opening) renderGallery();
  ov.classList.toggle('show');
}

// Vanaf het win-scherm: sluit de overlay en toon de galerij.
function showGalleryFromWin() {
  document.getElementById('wov').classList.remove('show');
  renderGallery();
  document.getElementById('galov').classList.add('show');
}

function renderGallery() {
  const grid = document.getElementById('gg');
  const shots = (gs?.cells || [])
    .filter(c => c.photo && c.claimed)
    .map(c => {
      const player = gs.players[c.claimed - 1];
      return {
        photo:   c.photo,
        mtype:   c.mtype || 'image',
        task:    c.text,
        player:  player ? player.name : '',
        color:   player ? COLS[player.color].m : 'var(--muted)',
        verdict: c.verdict || null,
      };
    });
  if (!shots.length) {
    grid.innerHTML = '<div style="color:var(--muted);font-size:11px;padding:7px">Nog geen foto\'s of video\'s gemaakt.</div>';
    return;
  }
  grid.innerHTML = shots.map(p =>
    `<div class="gi">
       ${p.mtype === 'video'
         ? `<video src="${safeUrl(p.photo)}" controls playsinline preload="metadata" style="width:100%;height:76px;object-fit:cover;display:block;background:#000"></video>`
         : `<img src="${safeUrl(p.photo)}" alt="foto" loading="lazy">`}
       <div class="gl" style="color:${p.color}">${esc(p.player)}</div>
       <div class="gl">${esc(String(p.task).substring(0, 38))}</div>
       ${p.verdict ? `<div class="gl" style="color:var(--acc)">★ ${esc(p.verdict.score)}/10 — ${esc(String(p.verdict.comment || '').substring(0, 60))}</div>` : ''}
     </div>`
  ).join('');
}

// ── Aftermovie ────────────────────────────────────────────────────────────────
// Filmische slideshow op canvas: Ken Burns + fades + onderschriften + muziek.

const AM_CARD = 3000, AM_PHOTO = 3300, AM_FADE = 550;
const MUSIC_VOL = 0.55;
// Royalty-free tracks (commercieel gebruik toegestaan) in assets/audio/.
// Voeg meer toe voor de ♫ wisselknop, bv: { name: 'Episch', file: 'assets/audio/episch.mp3' }
const MUSIC = [
  { name: 'Funk',        file: 'assets/audio/funk-breakbeat.mp3' },
  { name: 'Joyful Funk', file: 'assets/audio/joyful-funk.mp3' },
  { name: 'Vlog Hip-Hop',file: 'assets/audio/vlog-hiphop.mp3' },
  { name: 'Hip-Hop Trip',file: 'assets/audio/hiphop-travel.mp3' },
  { name: 'Comedy',      file: 'assets/audio/comedy-cartoon.mp3' },
  { name: 'Actie Sport', file: 'assets/audio/action-sport.mp3' },
  { name: 'Stomp',       file: 'assets/audio/stomp-action.mp3' },
  { name: 'Energiek',    file: 'assets/audio/energiek.mp3' },
];
let amTrack = 0;
let am = null;   // actieve aftermovie-state

function loadImg(url) {
  return new Promise(res => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload  = () => res(img);
    img.onerror = () => res(null);
    img.src = url;
  });
}

async function openAftermovie() {
  if (!gs) return;
  const ov = document.getElementById('mov');
  ov.classList.add('show');
  document.getElementById('wov').classList.remove('show');
  document.getElementById('movloading').style.display = 'block';

  // Verzamel foto-scenes
  const shots = gs.cells
    .filter(c => c.photo && c.claimed)
    .map(c => {
      const p = gs.players[c.claimed - 1];
      const isVideo = c.mtype === 'video';
      return { url: isVideo ? videoFrameUrl(c.photo) : c.photo, isVideo, team: p ? p.name : '', color: p ? COLS[p.color].m : '#e8820a', task: c.text, verdict: c.verdict || null };
    });

  const modeName = (MODES.find(m => m.id === gs.mode) || {}).name || '';
  const ranked = [...gs.players.map((p, i) => ({ ...p, i }))].sort((a, b) => b.score - a.score);
  const winner = ranked.length && (ranked.length === 1 || ranked[0].score > ranked[1].score) ? ranked[0] : null;

  // AI-titelteksten (optioneel — valt terug op standaard)
  let intro = 'De avond in beeld', outro = 'Tot de volgende ronde!';
  try {
    const res = await fetch('/api/recap', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: gameCode, mode: modeName, teams: ranked.map(p => ({ name: p.name, score: p.score })), winner: winner ? winner.name : null, photoCount: shots.length }),
    });
    if (res.ok) { const r = await res.json(); if (r.intro) intro = r.intro; if (r.outro) outro = r.outro; }
  } catch {}

  // Foto's voorladen + lettertype gereed
  const imgs = await Promise.all(shots.map(s => loadImg(s.url)));
  shots.forEach((s, i) => s.img = imgs[i]);
  try { await document.fonts.ready; } catch {}

  // Scenes opbouwen
  const scenes = [{ type: 'card', title: 'LOCKOUT BINGO', sub: intro, accent: '#e8820a' }];
  shots.forEach(s => { if (s.img) scenes.push({ type: 'photo', ...s }); });
  scenes.push({
    type: 'card',
    title: winner ? winner.name + ' wint!' : 'Gelijkspel!',
    sub: outro,
    accent: winner ? COLS[winner.color].m : '#ffcc00',
    scores: ranked.slice(0, 6).map(p => ({ name: p.name, score: p.score, color: COLS[p.color].m })),
  });

  am = { scenes, playing: true, mute: false, raf: null, t0: performance.now(), frozen: null, audio: null, recorder: null, shareReady: null };
  if (MUSIC.length) amTrack = Math.floor(Math.random() * MUSIC.length);
  document.getElementById('movloading').style.display = 'none';
  document.getElementById('movPlay').textContent = '❚❚';
  startAmAudio();
  amLoop();
  startAmRecording();   // neemt het eerste afspelen op → deel/download meteen gereed
}

function amTotal() { return am.scenes.reduce((s, sc) => s + (sc.type === 'photo' ? AM_PHOTO : AM_CARD), 0); }

function amLoop() {
  if (!am) return;
  const cv = document.getElementById('movcv');
  const ctx = cv.getContext('2d');
  const W = cv.width, H = cv.height;
  const elapsed = am.frozen != null ? am.frozen : (performance.now() - am.t0);

  // Bepaal huidige scene + voortgang
  let acc = 0, idx = am.scenes.length - 1, prog = 1, done = true;
  for (let i = 0; i < am.scenes.length; i++) {
    const d = am.scenes[i].type === 'photo' ? AM_PHOTO : AM_CARD;
    if (elapsed < acc + d) { idx = i; prog = (elapsed - acc) / d; done = false; break; }
    acc += d;
  }

  ctx.fillStyle = '#0e0d0b';
  ctx.fillRect(0, 0, W, H);
  const sc = am.scenes[idx];
  if (sc.type === 'photo') amDrawPhoto(ctx, W, H, sc, prog, idx);
  else                     amDrawCard(ctx, W, H, sc, prog);

  // Fade in/uit (dip-to-black) per scene
  const dur = sc.type === 'photo' ? AM_PHOTO : AM_CARD;
  const fr = AM_FADE / dur;
  let fade = 0;
  if (prog < fr) fade = 1 - prog / fr;
  else if (prog > 1 - fr) fade = (prog - (1 - fr)) / fr;
  if (fade > 0) { ctx.fillStyle = `rgba(14,13,11,${fade})`; ctx.fillRect(0, 0, W, H); }

  if (done) { amEnd(); return; }
  if (am.playing) am.raf = requestAnimationFrame(amLoop);
}

function amDrawCover(ctx, img, W, H, scale, panX, panY) {
  const ir = img.width / img.height, cr = W / H;
  let dw, dh;
  if (ir > cr) { dh = H * scale; dw = dh * ir; } else { dw = W * scale; dh = dw / ir; }
  ctx.drawImage(img, (W - dw) / 2 + panX, (H - dh) / 2 + panY, dw, dh);
}

function amDrawPhoto(ctx, W, H, sc, prog, idx) {
  const scale = 1.06 + 0.16 * prog;            // langzaam inzoomen
  const dir = idx % 2 ? -1 : 1;                // afwisselend pannen
  amDrawCover(ctx, sc.img, W, H, scale, dir * (prog - 0.5) * 60, (prog - 0.5) * 40);

  // Onderste verloop voor leesbaarheid
  const grad = ctx.createLinearGradient(0, H * 0.55, 0, H);
  grad.addColorStop(0, 'rgba(0,0,0,0)');
  grad.addColorStop(1, 'rgba(0,0,0,0.82)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, H * 0.55, W, H * 0.45);

  ctx.textAlign = 'left';
  // Teamnaam
  ctx.fillStyle = sc.color;
  ctx.font = "700 40px Orbitron, monospace";
  ctx.fillText(sc.team.toUpperCase().slice(0, 22), 60, H - 230);
  // Opdracht
  ctx.fillStyle = '#fff';
  ctx.font = "500 42px 'DM Sans', sans-serif";
  amWrap(ctx, sc.task, 60, H - 170, W - 120, 50, 2);
  // Rechter-cijfer
  if (sc.verdict) {
    ctx.fillStyle = '#ffd055';
    ctx.font = "700 34px Orbitron, monospace";
    ctx.fillText('★ ' + sc.verdict.score + '/10', 60, H - 70);
  }
  // Video-markering (▶) rechtsboven
  if (sc.isVideo) {
    const cx = W - 70, cy = 70, r = 30;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx - 9, cy - 13); ctx.lineTo(cx - 9, cy + 13); ctx.lineTo(cx + 14, cy); ctx.closePath();
    ctx.fillStyle = '#fff'; ctx.fill();
  }
}

function amDrawCard(ctx, W, H, sc, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, sc.accent + '33');
  g.addColorStop(0.5, '#0e0d0b');
  g.addColorStop(1, '#0e0d0b');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  ctx.textAlign = 'center';
  ctx.fillStyle = sc.accent;
  ctx.font = "900 68px Orbitron, monospace";
  amWrap(ctx, sc.title, W / 2, H * 0.32, W - 100, 78, 2);

  ctx.fillStyle = '#ede8df';
  ctx.font = "400 34px 'DM Sans', sans-serif";
  amWrap(ctx, sc.sub, W / 2, H * 0.46, W - 140, 44, 3);

  if (sc.scores) {
    let y = H * 0.6;
    sc.scores.forEach((p, i) => {
      ctx.fillStyle = p.color;
      ctx.font = "700 30px Orbitron, monospace";
      ctx.textAlign = 'center';
      ctx.fillText(`${p.name}  —  ${p.score}`, W / 2, y);
      y += 52;
    });
  }
  ctx.textAlign = 'left';
}

function amWrap(ctx, text, x, y, maxW, lh, maxLines) {
  const words = String(text || '').split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; }
    else line = test;
  }
  if (line) lines.push(line);
  const shown = lines.slice(0, maxLines);
  if (lines.length > maxLines) shown[maxLines - 1] += '…';
  const center = ctx.textAlign === 'center';
  shown.forEach((l, i) => ctx.fillText(l, x, y + i * lh));
}

function startAmAudio() {
  updateTrackBtn();
  if (!MUSIC.length) { am.audio = null; return; }   // geen muziek → stille aftermovie
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    const ac = new AC();
    const master = ac.createGain();
    master.gain.value = am.mute ? 0 : MUSIC_VOL;
    master.connect(ac.destination);
    const dest = ac.createMediaStreamDestination();
    master.connect(dest);
    am.audio = { ac, master, dest, el: null, src: null };
    if (ac.state === 'suspended') ac.resume();
    amPlayTrack(amTrack);
  } catch { am.audio = null; }
}

function amPlayTrack(i) {
  const a = am && am.audio;
  if (!a || !MUSIC.length) return;
  if (a.src) { try { a.src.disconnect(); } catch {} }
  if (a.el)  { try { a.el.pause(); } catch {} }
  amTrack = ((i % MUSIC.length) + MUSIC.length) % MUSIC.length;
  const el = new Audio(MUSIC[amTrack].file);
  el.loop = true;
  el.crossOrigin = 'anonymous';
  try {
    const src = a.ac.createMediaElementSource(el);
    src.connect(a.master);
    a.el = el; a.src = src;
    el.play().catch(() => {});
  } catch {}
  updateTrackBtn();
}

function updateTrackBtn() {
  const btn = document.getElementById('movTrack');
  if (!btn) return;
  if (MUSIC.length > 1) { btn.style.display = ''; btn.textContent = '♫ ' + MUSIC[amTrack].name; }
  else                  { btn.style.display = 'none'; }
}

function aftermovieTrack() {
  if (!am || !am.audio || !MUSIC.length) return;
  amPlayTrack(amTrack + 1);
  invalidateRecording();
}

// De opname (voor download/delen) gebeurt één keer, tijdens een volledige afspeelbeurt.
// Verander je tussendoor de muziek, dan klopt een eerder gemaakte opname niet meer
// (download gaf dan altijd de oude track terug) — dus: opname annuleren, vanaf het
// begin opnieuw afspelen en een nieuwe opname starten met de huidige track.
function invalidateRecording() {
  if (!am) return;
  if (am.recorder && am.recorder.state === 'recording') {
    am.recorder.onstop = null;
    try { am.recorder.stop(); } catch {}
  }
  am.shareReady = null;

  const ld = document.getElementById('movloading');
  ld.textContent = 'Muziek gewijzigd — wordt opnieuw afgespeeld om op te nemen…';
  ld.style.display = 'block';
  setTimeout(() => { ld.style.display = 'none'; ld.textContent = 'De aftermovie wordt gemaakt…'; }, 1800);

  if (am.raf) cancelAnimationFrame(am.raf);
  am.frozen  = 0;
  am.t0      = performance.now();
  am.playing = true;
  document.getElementById('movPlay').textContent = '❚❚';
  amLoop();
  startAmRecording();
}

function stopAmAudio() {
  if (am?.audio) {
    if (am.audio.el) { try { am.audio.el.pause(); } catch {} }
    try { am.audio.ac.close(); } catch {}
    am.audio = null;
  }
}

function aftermovieToggle() {
  if (!am) return;
  const btn = document.getElementById('movPlay');
  if (am.playing) {
    am.frozen = performance.now() - am.t0;
    am.playing = false;
    if (am.raf) cancelAnimationFrame(am.raf);
    if (am.audio?.el) { try { am.audio.el.pause(); } catch {} }
    btn.textContent = '►';
  } else {
    // Hervatten (of opnieuw afspelen als hij aan het eind stond)
    if (am.frozen != null && am.frozen >= amTotal()) am.frozen = 0;
    am.t0 = performance.now() - (am.frozen || 0);
    am.frozen = null;
    am.playing = true;
    if (am.audio?.el && !am.mute) { try { am.audio.el.play().catch(() => {}); } catch {} }
    btn.textContent = '❚❚';
    amLoop();
  }
}

function aftermovieMute() {
  if (!am) return;
  am.mute = !am.mute;
  if (am.audio) {
    am.audio.master.gain.value = am.mute ? 0 : MUSIC_VOL;
    if (am.audio.el) {
      if (am.mute) { try { am.audio.el.pause(); } catch {} }
      else if (am.playing) { try { am.audio.el.play().catch(() => {}); } catch {} }
    }
  }
  document.getElementById('movMute').style.opacity = am.mute ? '0.4' : '1';
}

function amEnd() {
  am.playing = false;
  am.frozen = amTotal();
  document.getElementById('movPlay').textContent = '►';
  if (am.audio) am.audio.master.gain.value = 0;
  // Stop de auto-opname van het eerste afspelen → filmpje is klaar om te delen/downloaden
  if (am.recorder && am.recorder.state === 'recording') {
    try { am.recorder.stop(); } catch {}
  }
}

function pickVideoMime() {
  if (typeof MediaRecorder === 'undefined' || !MediaRecorder.isTypeSupported) return '';
  const cands = ['video/mp4;codecs=h264,aac', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm'];
  for (const m of cands) { try { if (MediaRecorder.isTypeSupported(m)) return m; } catch {} }
  return '';
}

// Neemt het canvas + de muziek op tijdens het eerste afspelen, zodat delen/downloaden
// daarna direct een kant-en-klaar bestand heeft (belangrijk voor de iOS-deeltik).
function startAmRecording() {
  const dl = document.getElementById('movDl');
  const sh = document.getElementById('movShare');
  const cv = document.getElementById('movcv');
  const mime = pickVideoMime();
  const setReady = ready => [dl, sh].forEach(b => { if (b) { b.disabled = !ready; b.style.opacity = ready ? '1' : '0.5'; } });

  if (!cv.captureStream || !mime) { setReady(true); return; } // opname onmogelijk → knoppen tonen melding
  setReady(false);
  try {
    const stream = cv.captureStream(30);
    if (am.audio?.dest) am.audio.dest.stream.getAudioTracks().forEach(t => stream.addTrack(t));
    const rec = new MediaRecorder(stream, { mimeType: mime });
    const chunks = [];
    rec.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
    rec.onstop = () => {
      const ext = mime.startsWith('video/mp4') ? 'mp4' : 'webm';
      am.shareReady = { blob: new Blob(chunks, { type: mime }), ext, mime };
      setReady(true);
    };
    am.recorder = rec;
    rec.start();
  } catch { setReady(true); }
}

function aftermovieDownload() {
  if (!am) return;
  if (!am.shareReady) { alert('Het filmpje is nog aan het renderen — wacht tot de aftermovie is afgespeeld.'); return; }
  const { blob, ext } = am.shareReady;
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'lockout-bingo-aftermovie.' + ext;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

async function aftermovieShare() {
  if (!am) return;
  if (!am.shareReady) { alert('Het filmpje is nog aan het renderen — wacht tot de aftermovie is afgespeeld.'); return; }
  const { blob, ext, mime } = am.shareReady;
  const file = new File([blob], 'lockout-bingo-aftermovie.' + ext, { type: mime });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: 'Lockout-Bingo aftermovie', text: 'Onze Lockout-Bingo aftermovie!' });
    } catch { /* gebruiker annuleerde — niets doen */ }
  } else {
    aftermovieDownload();
    alert('Direct delen wordt niet ondersteund in deze browser; de aftermovie is gedownload zodat je hem zelf kunt delen.');
  }
}

function closeAftermovie() {
  if (am) {
    am.playing = false;
    if (am.raf) cancelAnimationFrame(am.raf);
    if (am.recorder && am.recorder.state !== 'inactive') { try { am.recorder.stop(); } catch {} }
    stopAmAudio();
    am = null;
  }
  document.getElementById('mov').classList.remove('show');
  // Terug naar het resultatenscherm
  if (gs && gs.over) document.getElementById('wov').classList.add('show');
}

// ── Reset ─────────────────────────────────────────────────────────────────────

function resetGame() {
  stopListening();
  clearInterval(ti);
  gs     = null;
  pci    = -1;
  photos = {};
  document.getElementById('wov').classList.remove('show');
  document.getElementById('galov').classList.remove('show');
  showHome();
}

// ── Session persistence ───────────────────────────────────────────────────────

function saveSession() {
  if (!gameCode) return;
  localStorage.setItem('sbSession', JSON.stringify({ gameCode, myTeamIdx, isHost }));
}

function clearSession() {
  localStorage.removeItem('sbSession');
}

async function restoreSession() {
  const raw = localStorage.getItem('sbSession');
  if (!raw) return false;
  try {
    const saved = JSON.parse(raw);
    if (!saved?.gameCode) return false;

    const data = await fbGet(saved.gameCode);
    if (!data) { clearSession(); return false; }
    // Kapotte lobby: de sessie niet wissen, de speler kan het later opnieuw proberen.
    if (!Array.isArray(data.teams) || (data.status !== 'lobby' && !Array.isArray(data.cells))) return 'broken';
    if (data.expiresAt && data.expiresAt < Date.now()) { clearSession(); return false; }

    gameCode  = saved.gameCode;
    myTeamIdx = saved.myTeamIdx ?? -1;
    isHost    = saved.isHost    ?? false;

    if (data.status === 'lobby') {
      const teams = data.teams || [];
      document.getElementById('waitCode').textContent       = gameCode;
      document.getElementById('waitSub').textContent        = isHost
        ? 'Deel deze code met andere spelers'
        : 'Wachten tot de host het spel start...';
      document.getElementById('waitStartBtn').style.display = isHost ? 'block' : 'none';
      document.getElementById('hostJoinCard').style.display = isHost ? 'block' : 'none';
      document.getElementById('hostCaptainRow').style.display = data.judge === 'captain' ? 'flex' : 'none';
      if (isHost) renderHostTeamPicker(teams);
      renderWaitPlayers(teams);
      showScreen('wait');
      fbListen(gameCode, onGameData);
      return true;
    }

    if (data.status === 'playing' || data.status === 'over') {
      const isOver = data.status === 'over';
      photos = {};
      const tm = data.tm || 0;
      gs = {
        judge:   data.judge || 'off',
        mode:    data.mode,
        sz:      data.sz,
        cells:   data.cells.map(c => ({ ...c, photo: c.photo || null })),
        players: data.teams,
        turn:    data.turn,
        over:    isOver,
        tm,
        ts:      tm * 60,
        tstart:  data.tstart || null,
        pending: data.pending || {},
        captains: data.captains || [],
      };
      computeScores();
      document.getElementById('galov').classList.remove('show');
      showScreen('game');
      renderGame();
      // Na afloop herladen: uitslag, foto's en film blijven bereikbaar ("Nieuw spel" wist de sessie).
      if (isOver) {
        if (data.winner >= 0 && gs.players[data.winner]) showWinner(data.winner, data.winReason || '', data.winIsBingo);
        else showTie(data.winReason || '', data.winIsBingo);
        return true;
      }
      if (tm > 0 && gs.tstart) startTimer();
      fbListen(gameCode, onGameData);
      return true;
    }
  } catch { /* fall through */ }
  clearSession();
  return false;
}

// ── Boot ──────────────────────────────────────────────────────────────────────

async function init() {
  if (LOCAL_MODE) { showHome(); return; }
  const restored = await restoreSession();
  if (restored === 'broken') {
    // Startscherm tonen zonder de sessie te wissen: na herstel brengt herladen je terug.
    showScreen('home');
    toast('Je spel kon nu niet geladen worden. Herlaad de pagina zo nog eens.');
    return;
  }
  if (!restored) showHome();
}
init();

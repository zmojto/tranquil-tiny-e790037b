import galleryFood from "@/assets/gallery-food.jpg";
import galleryMeditation from "@/assets/gallery-meditation.jpg";
import galleryNature from "@/assets/gallery-nature.jpg";
import galleryPool from "@/assets/gallery-pool.jpg";
import galleryRoom from "@/assets/gallery-room.jpg";
import gallerySpa from "@/assets/gallery-spa.jpg";
import heroRetreat from "@/assets/hero-retreat.webp";
import provencePhoto from "@/assets/provence-levandulove-pole.jpeg.asset.json";
import provenceGalleryLavender from "@/assets/provence-galeria-levandula.jpeg.asset.json";
import provenceGalleryVillage from "@/assets/provence-galeria-dedinka.jpeg.asset.json";
import provenceGalleryMarket from "@/assets/provence-galeria-3.jpeg.asset.json";
import apuliaPhoto from "@/assets/apulia-trulli.jpeg.asset.json";
import apuliaGallery14 from "@/assets/apulia-galeria-14.jpeg.asset.json";
import apuliaGallery6 from "@/assets/apulia-galeria-6.jpeg.asset.json";
import apuliaGallery15 from "@/assets/apulia-galeria-15.jpeg.asset.json";
import apuliaGallery13 from "@/assets/apulia-galeria-13.jpeg.asset.json";
import apuliaGallery19 from "@/assets/apulia-galeria-19.jpeg.asset.json";
import apuliaGallery16 from "@/assets/apulia-galeria-16.jpeg.asset.json";
import apuliaGallery12 from "@/assets/apulia-galeria-12.jpeg.asset.json";
import apuliaGallery11 from "@/assets/apulia-galeria-11.jpeg.asset.json";
import apuliaGallery8 from "@/assets/apulia-galeria-8.jpeg.asset.json";
import apuliaGallery3 from "@/assets/apulia-galeria-3.jpeg.asset.json";
import apuliaGallery20 from "@/assets/apulia-galeria-20.jpeg.asset.json";
import indiaTemplePhoto from "@/assets/india-tiruvannamalai-chram.jpeg.asset.json";
import indiaCoastPhoto from "@/assets/india-pobrezie-vyrovnane.jpeg.asset.json";
import indiaGallery12 from "@/assets/india-galeria-12.jpg.asset.json";
import indiaGallery11 from "@/assets/india-galeria-11.jpg.asset.json";
import indiaGallery10 from "@/assets/india-galeria-10.jpg.asset.json";
import indiaGallery5 from "@/assets/india-galeria-5.jpeg.asset.json";
import indiaGallery4 from "@/assets/india-galeria-4.jpeg.asset.json";
import indiaGallery3 from "@/assets/india-galeria-3.jpeg.asset.json";
import indiaTempleCelebration from "@/assets/india-slavnost-v-chrame.jpeg.asset.json";
import indiaGalleryI3 from "@/assets/india-galeria-i3.jpeg.asset.json";
import indiaGalleryI2 from "@/assets/india-galeria-i2.jpeg.asset.json";
import indiaTempleCourtyard from "@/assets/india-chramove-nadvorie.jpeg.asset.json";
import indiaStoneTemple from "@/assets/india-kamenny-chram.jpeg.asset.json";
import indiaRamanasramEntrance from "@/assets/india-ramanasram-brana-cely-napis.jpeg.asset.json";
import indiaTempleStatue from "@/assets/india-chram-farebna-socha.jpeg.asset.json";
import blatinkaGallery1 from "@/assets/blatinka-galeria-1.jpeg.asset.json";
import blatinkaGalleryFeet from "@/assets/blatinka-galeria-nohy.jpeg.asset.json";

export interface DailyScheduleItem {
  time: string;
  activity: string;
}

export interface TravelInfo {
  transportType?: "flight" | "car" | "individual";
  outbound: { flight: string; time: string };
  returnFlight: { flight: string; time: string };
  ticketPrice: string;
  note: string;
}

export interface Retreat {
  id: string;
  name: string;
  tagline: string;
  location: string;
  country: string;
  dates: string;
  price: number;
  currency?: string;
  spotsLeft: number;
  highlights: string[];
  description: string;
  bookingDeadlineText?: string;
  dailySchedule: DailyScheduleItem[];
  inclusions: string[];
  heroImage: string;
  galleryImages: string[];
  /** Gallery photos whose important detail sits at the top edge; their hover zoom is anchored there. */
  galleryTopAnchoredImages?: string[];
  travelInfo?: TravelInfo;
}

const _retreats: Retreat[] = [
  {
    id: "bali-bliss",
    name: "Bali Bliss",
    tagline: "Ostrovná harmónia",
    location: "Ubud",
    country: "Bali",
    dates: "Október 2028",
    price: 2800,
    spotsLeft: 12,
    highlights: ["Chrámové ceremónie", "Ryžové terasy", "Tradičný tanec"],
    description: `Ponorte sa do duchovného srdca Bali v Ubude, kde sa starobylé chrámy stretávajú s bujnými ryžovými terasami. Náš 7-dňový pobyt v tradičnom balíjskom rezorte vás pozýva na cestu hlbokej duchovnej premeny uprostred jedného z najkrajších miest na svete.

Každý deň začína rannou meditáciou v chráme, po ktorej nasleduje jogová prax na otvorenej terase s výhľadom na ryžové terasy. Popoludnia sú venované objavovaniu balíjskej kultúry – návšteva posvätných chrámov, tradičné tanečné predstavenia a prechádzky po ikonických ryžových terasách Tegallalang.

Ubud je duchovným centrom Bali, miestom kde sa umenie, príroda a spiritualita prelínajú v dokonalej harmónii. Odídete s hlbokým pochopením balíjskej filozofie Tri Hita Karana – harmónie medzi človekom, prírodou a duchom.`,
    dailySchedule: [
      { time: "7:00", activity: "Chrámová meditácia" },
      { time: "8:30", activity: "Hatha joga na terase (90 min)" },
      { time: "9:00", activity: "Balíjske raňajky" },
      { time: "10:30", activity: "Kultúrny workshop alebo voľný čas" },
      { time: "14:00", activity: "Organický obed" },
      { time: "16:00", activity: "Návšteva chrámu alebo ryžových terás" },
      { time: "18:30", activity: "Yin joga a meditácia" },
      { time: "20:00", activity: "Večera a tradičný tanec (vybrané dni)" },
    ],
    inclusions: [
      "7 nocí v tradičnom balíjskom rezorte",
      "Všetky organické jedlá a občerstvenie",
      "Denné jogové a meditačné lekcie",
      "Chrámové ceremónie s miestnym kňazom",
      "Prechádzka po ryžových terasách Tegallalang",
      "Tradičné tanečné predstavenie",
      "Jedno balíjske wellness ošetrenie",
      "Letiskové transfery z Denpasaru",
      "Uvítacia a záverečná ceremónia",
    ],
    heroImage: heroRetreat,
    galleryImages: [galleryPool, galleryNature, galleryFood, galleryMeditation, gallerySpa, galleryRoom],
  },
  {
    id: "costa-rica",
    name: "Costa Rica Escape",
    tagline: "Pura Vida energia",
    location: "Nosara",
    country: "Kostarika",
    dates: "December\u00a02028",
    price: 3200,
    spotsLeft: 8,
    highlights: ["Prax pri pláži", "Lekcie surfovania", "Dobrodružstvá v džungli"],
    description: `Objavte kúzlo tichomorského pobrežia Kostariky na našom pobyte s výhľadom na pláž. Nosara, známa ako jedna z najlepších wellness destinácií na svete, ponúka dokonalé prostredie na opätovné spojenie s prírodou a sebou samým.

Prebuďte sa za zvukov revúnov a morských vĺn a potom plynule prechádzajte rannou praxou na našej jogovej platforme s výhľadom na oceán. Po hodine si vyberte medzi lekciami surfovania, túrami v džungli k skrytým vodopádom alebo jednoducho relaxujte v hojdacej sieti pod kývajúcimi sa palmami.

Náš butikový eko-lodge kladie dôraz na udržateľnosť a spojenie s prírodným svetom. Odídete osvežení, inšpirovaní a plne stelesňujúci životný štýl Pura Vida.`,
    dailySchedule: [
      { time: "7:00", activity: "Plážová meditácia a dychové cvičenia" },
      { time: "8:00", activity: "Dynamická Vinyasa Flow" },
      { time: "9:00", activity: "Tropické raňajky" },
      { time: "10:30", activity: "Lekcia surfovania alebo čas na pláži" },
      { time: "14:00", activity: "Obed z farmárskych produktov" },
      { time: "16:00", activity: "Dobrodružná aktivita alebo odpočinok" },
      { time: "18:30", activity: "Joga pri západe slnka Yin" },
      { time: "20:30", activity: "Večera a pozorovanie hviezd" },
    ],
    inclusions: [
      "7 nocí v eko-lodge ubytovaní",
      "Všetky jedlá z miestnych organických produktov",
      "Denná joga a meditácia",
      "Dve lekcie surfovania s vybavením",
      "Túra k vodopádu v džungli",
      "Návšteva rezervácie divokej zveri",
      "Jedna 90-minútová masáž",
      "Letiskové transfery z Liberie",
      "Táboráky pri západe slnka na pláži",
    ],
    heroImage: heroRetreat,
    galleryImages: [galleryPool, galleryNature, galleryFood, galleryMeditation, gallerySpa, galleryRoom],
  },
  {
    id: "provence-haute-alpes",
    name: "Provence Beauty",
    tagline: "ART DE VIVRE",
    location: "Provensálsko",
    country: "Francúzsko",
    dates: "11. – 18. júl 2027\u00a0",
    price: 1500,
    spotsLeft: 12,
    highlights: ["Levanduľové polia", "Horská príroda", "Art de vivre"],
    description: `


Ak túžite po mieste, kde sa letné dni zdajú o čosi dlhšie, vzduch vonia omamne po rozohriatych bylinkách, kvetoch lipy či levandule a jediným vaším plánom je vychutnať si prítomný okamih, tak potom ste tu na spravnom mieste. Južné Francúzsko je stvorené pre všetkých, ktorí hľadajú rovnováhu medzi aktívnym objavovaním a pravým južanským umením žiť. Nás konkrétne čaká oblasť La Drôme a Vaucluse.


Tento slnkom zaliaty kraj očarí svojou rozmanitosťou. Môžete si vybrať. Nádherná divoká príroda v prírodných parkoch alebo starobylé kamenné dedinky, v ktorých úzkych uličkách akoby sa zastavil čas a vy si tam v miestnom bare môžete vychutnávať svoje café au lait, pohár vína či pastisu. Kúpanie v čistučkých potokoch, či prechádzka okolo levanduľových polí, z bezpečnej vzdialenosti, pretože včielky tam majú poriadnu párty 😊. Večerný koncert na námestí čarovnej dedinky či návšteva múzea, kde sa dozviete všetko o výrobe olivového oleja. Prehliadka Pápežského paláca alebo ochutnávka vín v neďalekom Chateauneuf du pape. Môžete si prisadnúť k pouličnému umelcovi alebo si namočiť uchodené nôžky v lavoir - historickej verejnej práčovni, na ktorú narazíte takmer v každej francúzskej dedinke.  V regiónoch La Drôme a Vaucluse patria k najmalebnejším detailom pouličnej architektúry 😊. A viete, že v La Drôme nájdete aj hlavné mesto lipy? Buis les Baronnies, tam kvitne tá najkvalitnejšia. Zaujímavosťou je, že samotný tradičný zber lipového kvetu v oblasti Baronnies bol v roku 2024 zapísaný do francúzskeho zoznamu nehmotného kultúrneho dedičstva UNESCO.


Dovolenka na francúzskom juhu ale predovšetkým chutí. Na miestnych trhoch, le marché, si príde na svoje každý. Nepreberné množstvo lokálneho ovocia a zeleniny, olivy na všetky spôsoby, syry... francúzi ich vraj majú 365 druhov, na každý deň v roku jeden. Na juhu však musíte ochutnať Picodon - malý okrúhly kozí syr, typický  pre tento región.  Priamo na trhu si môžete kúpiť čerstvo uvarenú paellu  či ratatouille. A po trhu samozrejme do baru, ako to robia miestni. Porozprávať sa so susedmi, pri chutnej káve prebrať novinky 😊.





---------------------------------------------------------------------------------------------------------------------------------------------


Veľkosť skupiny je 12 osôb. V cene je zahrnuté ubytovanie vo vile s bazénom, s raňajkami, letenky, transfer z letiska vo Francúzsku, miestna doprava, organizácia a v prípade záujmu individuálne konzultácie (etikoterapia, funkčné dýchanie, joga).  V cene nie je zahrnuté transfer na letisko do Viedne, cestovné poistenie, obedy a večere.`,
    bookingDeadlineText: "Pobyt si môžete objednať najneskôr do 30. apríla 2027.",
    dailySchedule: [
      { time: "7:30", activity: "Ranná meditácia v záhrade" },
      { time: "8:00", activity: "Hatha joga (90 min)" },
      { time: "9:30", activity: "Provensálske raňajky" },
      { time: "11:00", activity: "Túra v Alpách alebo voľný čas" },
      { time: "13:30", activity: "Obed z miestnych produktov" },
      { time: "16:00", activity: "Workshop alebo návšteva levanduľových polí" },
      { time: "18:30", activity: "Yin joga a meditácia" },
      { time: "20:00", activity: "Spoločná večera" },
    ],
    inclusions: [
      "7 nocí ubytovania vo vile s bazénom",
      "Individuálna etikoterapeutická konzultácia ",
      "Denné jogové a meditačné lekcie",
      "Kurátorsky zostavené poznávacie výlety",
      "Letenky a doprava vo Francúzsku",
      "Workshopy a sprievodné aktivity",
    ],
    heroImage: provencePhoto.url,
    galleryImages: [provenceGalleryLavender.url, provenceGalleryVillage.url, provenceGalleryMarket.url],
  },
  {
    id: "portugal-soul",
    name: "Portugal Soul",
    tagline: "Stredomorská serenita",
    location: "Sintra",
    country: "Portugalsko",
    dates: "5. – 12. septembra 2027",
    price: 2600,
    spotsLeft: 0,
    highlights: ["Historické paláce", "Prechádzky po pobrežných útesoch", "Túry po vinárskej oblasti"],
    description: `Zažite očarujúcu krásu Sintry, miesta svetového dedičstva UNESCO zasadené v kopcoch neďaleko Lisabonu. Naša historická quinta, obklopená storočnými záhradami, poskytuje intímne prostredie pre hlbokú relaxáciu a kultúrne objavovanie.

Tento pobyt kombinuje to najlepšie z portugalskej kultúry s transformačnou jogovou praxou. Ráná sú venované vašej fyzickej a duchovnej praxi, zatiaľ čo popoludnia vás pozývajú preskúmať rozprávkové paláce, dramatické pobrežné útesy a pôvabné miestne dediny.

Večery spájajú našu skupinu pri večerách pri sviečkach s tým najlepším z portugalskej kuchyne, sprevádzané miestnymi vínami. Toto je dokonalý pobyt pre tých, ktorí chcú spojiť wellness s kultúrnym ponorením.`,
    dailySchedule: [
      { time: "8:00", activity: "Jemná ranná joga" },
      { time: "8:30", activity: "Portugalské raňajky" },
      { time: "10:00", activity: "Kultúrny výlet" },
      { time: "14:00", activity: "Obed v miestnej reštaurácii" },
      { time: "16:00", activity: "Voľný čas alebo voliteľná túra" },
      { time: "18:00", activity: "Meditácia a Yoga Nidra" },
      { time: "19:30", activity: "Degustácia vín (vybrané dni)" },
      { time: "21:00", activity: "Gurmánska večera" },
    ],
    inclusions: [
      "7 nocí v historickej quinte",
      "Všetky jedlá s portugalským vínom k večeri",
      "Denná joga a meditácia",
      "Sprievodená návšteva paláca Pena",
      "Prechádzka po útesoch Cabo da Roca",
      "Túra a degustácia vo vinárskej oblasti",
      "Kurz varenia s miestnym šéfkuchárom",
      "Letiskové transfery z Lisabonu",
      "Tradičný Fado večer",
    ],
    heroImage: heroRetreat,
    galleryImages: [galleryRoom, gallerySpa, galleryFood, galleryNature, galleryPool, galleryMeditation],
  },
  {
    id: "krpacovo-soul",
    name: "Krpáčovo Soul",
    tagline: "Tatranská harmónia",
    location: "Krpáčovo",
    country: "Slovensko",
    dates: "27. – 30. máj 2027",
    price: 420,
    spotsLeft: 12,
    highlights: ["Koliba pri jazere", "Paddleboarding", "Sauna a wellness"],
    description: `Doprajeme si pokojný pobyt v srdci Nízkych Tatier, v malebnom Krpáčove. Štyri dni v objatí prírody, pri Krpáčovskom jazere, obkolesení smrekovými lesmi. Ubytovanie je v trojlôžkových a štvorlôžkových izbách v kolibe priamo pri jazere.

Každé ráno máme v ponuke vedenú meditáciu  a dychové cvičenia v lone prírody. Nasleduje hatha joga - jemná, pomalá prax s dlhším zotrvaním v pozíciách, ktorá prináša hlboké uvoľnenie, regeneráciu a úľavu od napätia. Pomáha znižovať stres, uvoľniť telo a upokojiť myseľ. Alebo možno bude príjemnejšia prechádzka v lese či kúpanie v jazere? Prípadne káva na terase? Výber je na vás :) 

Popoludnia venujeme objavovaniu krás okolia – nenáročné prechádzky, náučné chodníky, Bystrianská jaskyňa, Farma Javor s domácimi produktami od miestnych ovečiek a kozičiek, či Černohorská železnička. Na jazere si môžete vyskúšať paddleboarding a po aktívnom dni relaxovať vo fínskej saune alebo vonkajších vyhrievaných kadiach s vírivkou.

Večery strávime spoločne s témami, ktoré aktuálne riešime v našich životoch. Dozvieme sa viac o tom ako budovať svoju mentálnu odolnosť,  prečo je dôležitá práca s pozornosťou a budeme hľadať odpovede na dôležité otázky: do akej miery dokážem ovplyvniť svoje vlastné šťastie a spokojnosť a aké praktické nástroje mám k tomu k dispozícii?\n\n\n---------------------------------------------------------------------------------------------------------------------------------------------`,
    bookingDeadlineText: "Pobyt Krpáčovo Soul si môžete objednať do 31. marca 2027.",
    dailySchedule: [
      { time: "7:00", activity: "Vedená meditácia a dychové cvičenia" },
      { time: "8:00", activity: "Hatha joga" },
      { time: "9:00", activity: "Raňajky" },
      { time: "10:30", activity: "Workshop alebo voľný čas" },
      { time: "14:00", activity: "Obed" },
      { time: "16:00", activity: "Výlety v okolí (Bystrianská jaskyňa, Farma Javor, Černohorská železnička, prechádzky)" },
      { time: "18:30", activity: "Joga a meditácia" },
      { time: "20:00", activity: "Večera" },
      { time: "21:00", activity: "Workshop" },
    ],
    inclusions: [
      "4 noci v kolibe pri jazere v trojlôžkových a štvorlôžkových izbách",
      "Chutná domáca strava",
      "Denné ranné a večerné jogové lekcie (hatha)",
      "Vedené meditácie a dychové cvičenia",
      "Workshopy na tému Práca s pozornosťou, Mentálna odolnosť",
      "Paddleboarding na jazere",
      "Fínska sauna a vonkajšie vyhrievané kade s vírivkou",
      "Masáže k dispozícii (za príplatok)",
    ],
    heroImage: "https://i1.wp.com/www.polianka.sk/wp-content/uploads/2017/08/CountryKrpacovo2014_top58_35-1024x683.jpg?fit=1024%2C683&ssl=1",
    galleryImages: [
      "/images/krpacovo-jazero.jpg",
      "https://i2.wp.com/www.polianka.sk/wp-content/uploads/2022/02/Polianka_wellness_lowres_027.jpg?fit=1920%2C1280&ssl=1",
      "/images/krpacovo-sup.webp",
      "https://i2.wp.com/www.polianka.sk/wp-content/uploads/2017/08/Polianka_Koliba_Jan2019_lowres_020-2.jpg?fit=1920%2C1280&ssl=1",
      "https://i1.wp.com/www.polianka.sk/wp-content/uploads/2022/02/Polianka_wellness_lowres_004.jpg?fit=1920%2C1280&ssl=1",
      "/images/krpacovo-chata.webp",
    ],
    travelInfo: {
      transportType: "individual",
      outbound: { flight: "Individuálna doprava autom", time: "Príchod 1. júla" },
      returnFlight: { flight: "Individuálna doprava autom", time: "Odchod 5. júla" },
      ticketPrice: "individuálne",
      note: "Doprava je individuálna – autom. Na požiadanie vieme sprostredkovať spoločný odvoz.",
    },
  },
  {
    id: "thailand-awakening",
    name: "Thailand Awakening",
    tagline: "Ostrovné prebudenie",
    location: "Koh Samui",
    country: "Thajsko",
    dates: "14. – 21. novembra 2027",
    price: 3000,
    spotsLeft: 5,
    highlights: ["Thajská masáž", "Budhistické chrámy", "Ostrovný kajaking"],
    description: `Prebuďte sa na tropickom ostrove Koh Samui, kde kokosové palmy lemujú krištáľovo čisté pláže a starobylé budhistické chrámy ponúkajú priestor na hlbokú meditáciu. Náš 7-dňový pobyt v luxusnom plážovom rezorte kombinuje thajské wellness tradície s intenzívnou jogovou praxou.

Každé ráno začína meditáciou pri východe slnka na pláži, po ktorej si môžete vybrať medzi dynamickou jogou alebo lekciou Muay Thai – thajského boxu, ktorý posilňuje telo aj myseľ. Popoludnia ponúkajú kajaking po okolitých ostrovoch, návštevy zlatých chrámov a autentickú thajskú masáž.

Koh Samui je ostrov kontrastov – od rušných nočných trhov po tiché meditačné záhrady. Náš pobyt vás prevedie tým najlepším z thajskej kultúry a pomôže vám nájsť vnútorný pokoj v prostredí tropického raja.`,
    dailySchedule: [
      { time: "7:00", activity: "Meditácia pri východe slnka na pláži" },
      { time: "8:00", activity: "Vinyasa joga alebo Muay Thai (90 min)" },
      { time: "9:00", activity: "Thajské raňajky" },
      { time: "10:30", activity: "Kajaking alebo návšteva chrámu" },
      { time: "14:00", activity: "Obed z miestnej kuchyne" },
      { time: "16:00", activity: "Thajská masáž alebo voľný čas" },
      { time: "18:30", activity: "Joga Nidra a zvuková meditácia" },
      { time: "20:30", activity: "Večera a kultúrny program" },
    ],
    inclusions: [
      "7 nocí v plážovom rezorte",
      "Všetky jedlá z thajskej kuchyne",
      "Denné jogové a meditačné lekcie",
      "Dve tradičné thajské masáže",
      "Návšteva budhistického chrámu s mníchom",
      "Kajak výlet po ostrovoch Ang Thong",
      "Lekcia thajského varenia",
      "Letiskové transfery",
      "Návšteva nočného trhu Fisherman's Village",
    ],
    heroImage: heroRetreat,
    galleryImages: [galleryMeditation, galleryPool, galleryRoom, galleryFood, gallerySpa, galleryNature],
  },
  {
    id: "blatinka-retreat",
    name: "Blatinka Roots",
    tagline: "Malebné Podpoľanie",
    location: "Blatinka, Podpoľanie",
    country: "Slovensko",
    dates: "20. – 22. augusta 2027",
    price: 270,
    spotsLeft: 12,
    highlights: ["Etikoterapia", "Bazén", "Krása Podpoľania"],
    description: `Sme nadšené, že vám môžeme aj tento rok opäť ponúknuť našu srdcovku - víkendové stretnutie na Blatinke. Aj na tohtoročnom stretnutí náš čaká praktikovaná etikoterapia, pohrúženie v kruhu, zdieľania tém, ktoré aktuálne žijeme. Kladieme si otázky a hľadáme na ne odpovede. 

Budeme tancovať a spievať pri ohni. Hudobné nástroje sú vítané. Skvelým bonusom je bazén, ktorý máme k dispozícií. 

Pracujeme s našou mysľou, s jej prepojením na telo, vôľu a naše emócie. Ponúkame cvičenie jogy a techniky funkčného dýchania. 

Veľkou podporou pri našej práci je krásne prostredie Podpoľania. Sme v lone prírody v starostlivých rukách milých domácich, známych svojou skvelou kuchyňou. Stravu chystá pani domáca – chutné vegetariánske jedlá z ich vlastnej záhrady.


-----------------------------------------------------------------------------------------------------------------------------------------


Veľkosť skupiny je 12 osôb. V cene je zahrnuté ubytovanie s plnou penziou, organizácia a v prípade záujmu individuálne konzultácie (etikoterapia, funkčné dýchanie, joga).`,
    bookingDeadlineText: "Pobyt Blatinka Roots si môžete objednať do 31. mája 2027.",
    dailySchedule: [
      { time: "8:00", activity: "Hatha joga" },
      { time: "9:00", activity: "Raňajky" },
      { time: "10:30", activity: "Workshop – etikoterapia" },
      { time: "14:00", activity: "Obed" },
      { time: "16:00", activity: "Bazén, voľný čas" },
      { time: "18:00", activity: "Workshop – etikoterapia" },
      { time: "20:00", activity: "Večera" },
    ],
    inclusions: [
      "2 noci v útulnom ubytovaní (spoločné izby)",
      "Vegetariánske jedlá z domácej záhrady",
      "Denné ranné jogové lekcie (hatha)",
      "Vedené meditácie a dychové cvičenia",
      "Etikoterapia workshopy",
      "Prístup k bazénu",
    ],
    heroImage: "/images/blatinka/main.jpg",
    galleryImages: [
      "/images/blatinka/group.webp",
      "/images/blatinka/interior.webp",
      "/images/blatinka/garden.jpg",
      blatinkaGallery1.url,
      blatinkaGalleryFeet.url,
    ],
    travelInfo: {
      transportType: "individual",
      outbound: { flight: "Individuálna doprava autom", time: "Príchod 13. augusta" },
      returnFlight: { flight: "Individuálna doprava autom", time: "Odchod 15. augusta" },
      ticketPrice: "individuálne",
      note: "Doprava je individuálna – autom.",
    },
  },
  {
    id: "apulia-gargano",
    name: "Čarovná Apúlia",
    tagline: "Po stopách archanjela Michaela",
    location: "Monte Sant'Angelo, Gargano",
    country: "Taliansko",
    dates: "\u00a013. – 20. september 2027\u00a0",
    price: 1200,
    spotsLeft: 10,
    highlights: [
      "Pútnické miesto pápežov a svätcov",
      "Práca so živlom ohňa",
      "Joga pre začiatočníkov",
    ],
    description: `Apúlia, slnkom pobozkaný opätok talianskej čižmy. Čarovná, pripravená odkrývať nám svoje krásy. Tento autentický kút južného Talianska očarí svojou jednoduchosťou a svojským šarmom. Región je preslávený bielymi mestečkami, vínom, olivami a chutnou kuchyňou. Špecifikom tohto kraja sú trulli, domčeky, ktoré inde nenájdete. A samozrejme, nesmieme zabudnúť na krásne, tyrkysové more. 


Apúlia však ukrýva aj poklad, po stopách ktorého sa spolu vyberieme. 
Vysoko vo vápencových horách talianskeho polostrova Gargano, v mestečku Monte Sant' Angelo, nájdeme jedno z najmocnejších duchovných miest Európy - Jaskyňu svätého Michaela Archanjela, známa ako „Nebeská bazilika“. Jediný chrám neposvätený ľudskou rukou. Podľa prastarej tradície z 5. storočia si túto prírodnú skalnú jaskyňu vybral a posvätil sám archanjel Michael.  Je to miesto, ktoré sa spája s jeho štyrmi zjaveniami. Keď zostúpite po 86 kamenných schodoch hlboko do vnútra hory, ocitnete sa v tichom, mystickom priestore, kde sa po stáročia zastavovali králi, pápeži, križiaci aj obyčajní pútnici hľadajúci ochranu, silu a vnútorné vedenie. Jedným z nich bol aj svätý František z Assisi. Keď sem v 13. storočí doputoval, z hlbokej úcty sa necítil hodný vstúpiť priamo do vnútra jaskyne - zostal kľačať pri vchode a do kameňa vyryl kríž v tvare písmena T.


Jaskyňa na Gargane nie je osamelým bodom na mape. Leží priamo na legendárnej Posvätnej línii svätého Michala - dokonalej priamke, ktorá spája sedem najslávnejších michalských svätýň od Írska cez francúzsky Mont-Saint-Michel až po Izrael a symbolizuje úder archanjelovho meča.

Pobyt prepojí prácu so živlom ohňa s jemnou jogovou praxou určenou aj pre úplných začiatočníkov. Spoločne budeme objavovať posvätné miesta, meditovať a vnímať silu tohto výnimočného prostredia, kde sa história, spiritualita a príroda stretávajú v jedinečnej harmónii.

 
---------------------------------------------------------------------------------------------------------------------------------------------


Veľkosť skupiny je 12 osôb. V cene je zahrnuté ubytovanie vo vile s bazénom, s raňajkami, letenky, transfer z letiska v Taliansku, miestna doprava, organizácia a v prípade záujmu individuálne konzultácie (etikoterapia, funkčné dýchanie, joga). V cene nie je zahrnutý transfer na letisko do Bratislavy, cestovné poistenie, obedy a večere.`,
    bookingDeadlineText: "Pobyt si môžete objednať najneskôr do 31. mája 2027.",
    dailySchedule: [
      { time: "7:00", activity: "Vedená meditácia a dychové cvičenia" },
      { time: "8:00", activity: "Joga pre začiatočníkov" },
      { time: "9:00", activity: "Raňajky" },
      { time: "10:30", activity: "Workshop – práca so živlom ohňa" },
      { time: "14:00", activity: "Obed" },
      { time: "16:00", activity: "Návšteva svätyne Monte Sant'Angelo alebo prechádzka v Gargane" },
      { time: "18:30", activity: "Joga a meditácia" },
      { time: "20:00", activity: "Večera" },
    ],
    inclusions: [
      "Ubytovanie vo vile s bazénom  ",
      "Letenky, doprava v Taliansku ",
      "Denné jogové lekcie pre začiatočníkov",
      "Vedené meditácie a dychové cvičenia",
      "Workshopy – práca so živlom ohňa",
      "Kurátorske výlety a návšteva pútnického miesta Monte Sant'Angelo",
    ],
    heroImage: apuliaPhoto.url,
    galleryImages: [apuliaGallery14.url, apuliaGallery6.url, apuliaGallery15.url, apuliaGallery13.url, apuliaGallery19.url, apuliaGallery16.url, apuliaGallery12.url, apuliaGallery11.url, apuliaGallery8.url, apuliaGallery3.url, apuliaGallery20.url],
  },
  {
    id: "india-tiruvannamalai",
    name: "Tiruvannamalai Spirit",
    tagline: "Kto som?",
    location: "Tiruvannamalai",
    country: "India",
    dates: "29. decembra 2027 – 9. januára 2028",
    price: 2250,
    spotsLeft: 10,
    highlights: ["Očista", "Učenie Ramanu Maharišiho", "Púť okolo posvätnej hory Arunáčaly"],
    description: `Tiruvannamalai, posvätné mesto na juhu Indie, ležiace na úpätí hory Arunáčala, patrí k najvýznamnejším duchovným centrám Indie. Už po stáročia priťahuje ľudí, ktorí hľadajú odpovede na otázky o podstate ľudskej existencie. Práve tu žil a pôsobil jeden z najvýznamnejších duchovných učiteľov minulého storočia, Ramana Mahariši, ktorého učenie vychádza z jednoduchej, no nesmierne hlbokej otázky: Kto som?

Arunáčala je v hinduistickej tradícii považovaná za manifestáciu boha Šivu, ktorý sa práve na tomto mieste zjavil v podobe nekonečného stĺpa ohňa, ktorého začiatok ani koniec nedokázali nájsť ani samotní bohovia. Arunáčala je dodnes uctievaná ako symbol poznania a svetla, ktoré rozpúšťa nevedomosť. Pútnici z celého sveta sem prichádzajú, aby v meditácii, modlitbe či počas tradičného štrnásť kilometrového putovania okolo posvätnej hory nachádzali hlbšie spojenie so sebou samými.

Tiruvannamalai však nie je len o spiritualite. Je aj o radosti z obyčajného života. O rannom čaji masala, čerstvých kokosoch, jedle podávanom na banánových listoch, vôni korenín, farebných trhoch a spontánnych stretnutiach s ľuďmi. O teplých decembrových dňoch, pomalých ránach, joge, rozhovoroch a večeroch pod indickou oblohou.

Fascinujúcim paradoxom tohto miesta je, že uprostred všetkého toho ruchu, trúbenia rikší, farieb a neutíchajúceho života môžeme objaviť pozoruhodný pokoj. Začíname si uvedomovať, že ticho nemusí byť neprítomnosťou zvukov a že vnútorný pokoj nemusí byť podmienený tým, čo sa odohráva okolo nás.`,
    bookingDeadlineText: "Pobyt si môžete objednať najneskôr do 31. júla 2027.",
    dailySchedule: [
      { time: "6:30", activity: "Ranná meditácia" },
      { time: "7:30", activity: "Jemná hatha joga" },
      { time: "9:00", activity: "Raňajky a čaj masala" },
      { time: "10:30", activity: "Návšteva posvätných miest alebo voľný čas" },
      { time: "13:00", activity: "Obed a oddych" },
      { time: "16:00", activity: "Púť okolo Arunáčaly alebo prechádzka mestom" },
      { time: "18:30", activity: "Meditácia, rozhovory a zdieľanie" },
      { time: "20:00", activity: "Večera pod indickou oblohou" },
    ],
    inclusions: [
      "11 nocí ubytovania v Tiruvannamalai",
      "Denné jogové a meditačné lekcie",
      "Púť okolo hory Arunáčala",
      "Návšteva svätýň a starých chrámov",
      "Spoločné večery, rozhovory a zdieľanie",
      "Objavovanie miestnych trhov a indickej kultúry",
    ],
    heroImage: indiaCoastPhoto.url,
    galleryImages: [
      indiaTemplePhoto.url,
      indiaGallery12.url,
      indiaGallery11.url,
      indiaGallery10.url,
      indiaGallery5.url,
      indiaGallery4.url,
      indiaGallery3.url,
      indiaTempleCelebration.url,
      indiaGalleryI3.url,
      indiaGalleryI2.url,
      indiaTempleCourtyard.url,
      indiaStoneTemple.url,
      indiaRamanasramEntrance.url,
      indiaTempleStatue.url,
    ],
    galleryTopAnchoredImages: [indiaRamanasramEntrance.url],
  },
];

const activeOrder = ["krpacovo-soul", "provence-haute-alpes", "blatinka-retreat", "apulia-gargano", "india-tiruvannamalai"];
const upcomingOrder = ["portugal-soul", "bali-bliss", "thailand-awakening", "costa-rica"];
export const retreats: Retreat[] = [
  ..._retreats.filter(r => activeOrder.includes(r.id)).sort((a, b) => activeOrder.indexOf(a.id) - activeOrder.indexOf(b.id)),
  ..._retreats.filter(r => upcomingOrder.includes(r.id)).sort((a, b) => upcomingOrder.indexOf(a.id) - upcomingOrder.indexOf(b.id)),
  ..._retreats.filter(r => !activeOrder.includes(r.id) && !upcomingOrder.includes(r.id)),
];

export const getRetreatById = (id: string): Retreat | undefined => {
  return retreats.find((retreat) => retreat.id === id);
};

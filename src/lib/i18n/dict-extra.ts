import type { PieceId } from "@/lib/catalog";

type PieceCopy = {
  name: string;
  kicker: string;
  summary: string;
  body: string;
  not: string;
};

type Dict = {
  mark: string;
  pieces: string;
  cart: string;
  heroTitle: string;
  heroLead: string;
  heroNote: string;
  howTitle: string;
  steps: { n: string; t: string; d: string }[];
  catalogue: string;
  add: string;
  added: string;
  view: string;
  back: string;
  includes: string;
  empty: string;
  emptyLead: string;
  browse: string;
  qty: string;
  remove: string;
  subtotal: string;
  vat: string;
  checkout: string;
  continue: string;
  orderTitle: string;
  orderLead: string;
  house: string;
  city: string;
  wifi: string;
  password: string;
  email: string;
  address: string;
  addressHint: string;
  recipient: string;
  postcode: string;
  phone: string;
  postcodeBad: string;
  confirm: string;
  sending: string;
  payWait: string;
  demo: string;
  required: string;
  emailBad: string;
  doneKicker: string;
  doneTitle: string;
  doneLead: string;
  book: string;
  messages: string;
  packNote: string;
  gelatoOk: string;
  gelatoBad: string;
  mailOk: string;
  mailBad: string;
  copy: string;
  copied: string;
  another: string;
  sampleHouse: string;
  sampleCity: string;
  sampleWifi: string;
  samplePass: string;
  network: string;
  waste: string;
  wasteBody: string;
  departure: string;
  departureBody: string;
  footer: string;
  guides: string;
  privacy: string;
  terms: string;
  country: string;
  piece: Record<PieceId, PieceCopy>;
  messageSet: { title: string; body: (house: string, wifi: string, password: string) => string }[];
};

const shared = {
  mark: "staysutra",
  sampleHouse: "Casa Alto",
  sampleCity: "Málaga",
  sampleWifi: "CasaAlto",
  samplePass: "mar-2031",
};

export const de: Dict = {
  ...shared,
  pieces: "Die Stücke",
  cart: "Korb",
  heroTitle: "Das Haus erklärt sich selbst.",
  heroLead: "Das PDF. Die Platte, Acryl oder Holz, in die Wohnung.",
  heroNote: "Für Ferienwohnungen. Kein Rechts-Set und keine Lizenz.",
  howTitle: "Wie es hinausgeht",
  steps: [
    { n: "01", t: "Du wählst", d: "Ein Stück, oder alle." },
    { n: "02", t: "Du nennst das Haus", d: "Name, Netz und Stadt. Sonst nichts." },
    { n: "03", t: "Es geht allein", d: "Das PDF per E-Mail. Die Platte, gedruckt, in die Wohnung." },
  ],
  catalogue: "Die Stücke",
  add: "Hinzufügen",
  added: "Im Korb",
  view: "Ansehen",
  back: "Zurück",
  includes: "Was drin ist",
  empty: "Der Korb ist leer.",
  emptyLead: "Das PDF oder die Platte. Ein Haus reicht zum Anfang.",
  browse: "Die Stücke ansehen",
  qty: "Anzahl",
  remove: "Entfernen",
  subtotal: "Summe",
  vat: "Die Steuer ist enthalten. Der Versand geht in das Land der Bestellung.",
  checkout: "Das Haus schreiben",
  continue: "Weitersehen",
  orderTitle: "Die Angaben zum Haus",
  orderLead: "Die Zahlung läuft über Stripe. Buch und drei Texte kommen per E-Mail, wenn gezahlt ist. Platte und Gästebuch, falls dabei, werden gedruckt und verschickt.",
  house: "Name des Hauses",
  city: "Stadt",
  wifi: "Name des Netzes",
  password: "Passwort",
  email: "E-Mail",
  address: "Adresse der Wohnung",
  addressHint: "Straße und Nummer. Nur wenn eine Platte dabei ist.",
  recipient: "Wer empfängt",
  postcode: "Postleitzahl",
  phone: "Telefon",
  postcodeBad: "Die Postleitzahl passt nicht.",
  confirm: "Zahlen",
  sending: "Weiter zur Zahlung",
  payWait: "Zahlung wird bestätigt",
  demo: "Stripe zieht den Betrag ein. Vor der Zahlung geht nichts hinaus.",
  required: "Diese Angabe fehlt.",
  emailBad: "Die E-Mail sieht nicht gültig aus.",
  doneKicker: "Bestellung",
  doneTitle: "Das Haus ist geschrieben.",
  doneLead: "Das Buch ist geschrieben. Die E-Mail geht hinaus, wenn gezahlt ist. Platte und Gästebuch, falls dabei, gehen in die Druckerei.",
  book: "Das Buch",
  messages: "Die Nachrichten",
  packNote: "Die Platte geht nach",
  gelatoOk: "Auftrag in der Druckerei",
  gelatoBad: "Die Druckerei hat den Auftrag nicht angenommen",
  mailOk: "E-Mail gesendet",
  mailBad: "Die E-Mail ging nicht hinaus",
  copy: "Kopieren",
  copied: "Kopiert",
  another: "Weitere Bestellung",
  network: "Das Netz",
  waste: "Der Müll",
  wasteBody: "Verpackung in die gelbe Tonne. Der Rest in die graue. Glas in die grüne.",
  departure: "Abreise",
  departureBody: "Vor 11. Licht aus. Schlüssel auf den Tisch.",
  footer: "staysutra. Das Material des Hauses, fertig bevor der Gast kommt.",
  guides: "Ratgeber",
  privacy: "Datenschutz",
  terms: "Bedingungen",
  country: "Land der Lieferung",
  piece: {
    libro: {
      name: "Das Buch",
      kicker: "PDF · sofort",
      summary: "Der Hausführer. Der Gast öffnet ihn auf dem Telefon.",
      body: "WLAN, Regeln, Müll, Geräte und Abreise. Mit dem Namen des Hauses, als PDF. Du tippst es nicht noch einmal in den Chat.",
      not: "Keine leere Canva-Vorlage. Es kommt geschrieben an. Die drei Chat-Texte gehören zur Bestellung.",
    },
    acrilico: {
      name: "Acryl",
      kicker: "20×30 cm · 4 mm",
      summary: "Eine Platte. Netz, Abreise und Müll, an der Wand.",
      body: "4 mm Acryl, hochkant, 20 mal 30 Zentimeter. Schwarze Schrift auf hell, oder creme auf dunkel. In die Wohnung.",
      not: "Kein Blatt Papier. Kein Feuerlöscher und nichts, was eine Vorschrift verlangt.",
    },
    madera: {
      name: "Holz",
      kicker: "20×30 cm · 10 mm Birke",
      summary: "Dieselbe Platte, auf Birkensperrholz.",
      body: "Birkensperrholz, 20 mal 30 Zentimeter, 10 mm. Bei schwarzer Schrift ist der Grund das Holz. Bei der dunklen ist der Grund gedruckt und die Schrift bleibt Birke.",
      not: "Die Maserung wechselt von Platte zu Platte. Der Text nicht.",
    },
    visitas: {
      name: "Gästebuch",
      kicker: "A5 · 48 Seiten",
      summary: "Der Umschlag trägt den Namen des Hauses. Innen Seiten zum Schreiben.",
      body: "Drahtbindung, ungestrichenes Papier, damit der Stift schreibt. Der Umschlag folgt derselben Fassung wie die Platte. Die Innenseiten bleiben hell.",
      not: "Nicht das PDF. Dieses bleibt auf dem Tisch und füllt sich.",
    },
  },
  messageSet: [
    {
      title: "Ankunft",
      body: (house) =>
        `Hallo. Ihr könnt jetzt in ${house} hinein. Die Schlüssel liegen dort, wo die Buchung es sagt. Das Hausbuch liegt auf dem Tisch: Netz, Müll und Abreise stehen darin. Wenn etwas nicht geht, schreibt uns. Ruht euch aus.`,
    },
    {
      title: "Das Netz",
      body: (house, wifi, password) =>
        `Das Netz in ${house} heißt ${wifi}. Das Passwort ist ${password}. Es steht auch auf der Platte, neben dem Buch.`,
    },
    {
      title: "Abreise",
      body: (house) =>
        `Die Abreise aus ${house} ist vor 11. Licht aus, Fenster zu, Schlüssel auf den Tisch. Danke, dass ihr es so lasst, wie ihr es vorgefunden habt.`,
    },
  ],
};

export const it: Dict = {
  ...shared,
  pieces: "I pezzi",
  cart: "Cesto",
  heroTitle: "La casa si spiega da sola.",
  heroLead: "Il PDF. La targa, in acrilico o in legno, all'alloggio.",
  heroNote: "Per case vacanza. Non è un kit legale e non è una licenza.",
  howTitle: "Come esce",
  steps: [
    { n: "01", t: "Scegli", d: "Un pezzo, o tutti." },
    { n: "02", t: "Scrivi la casa", d: "Nome, rete e città. Nient'altro." },
    { n: "03", t: "Esce da solo", d: "Il PDF per email. La targa, stampata, all'alloggio." },
  ],
  catalogue: "I pezzi",
  add: "Aggiungi",
  added: "Nel cesto",
  view: "Vedi",
  back: "Indietro",
  includes: "Cosa include",
  empty: "Il cesto è vuoto.",
  emptyLead: "Il PDF o la targa. Una casa basta per cominciare.",
  browse: "Vedi i pezzi",
  qty: "Quantità",
  remove: "Togli",
  subtotal: "Totale",
  vat: "L'imposta è inclusa. La spedizione va nel paese dell'ordine.",
  checkout: "Scrivi la casa",
  continue: "Continua a guardare",
  orderTitle: "I dati della casa",
  orderLead: "Il pagamento è su Stripe. Il libro e i tre testi arrivano per email a pagamento fatto. Targa e libro degli ospiti, se ci sono, si stampano e si spediscono.",
  house: "Nome della casa",
  city: "Città",
  wifi: "Nome della rete",
  password: "Password",
  email: "Email",
  address: "Indirizzo dell'alloggio",
  addressHint: "Via e numero. Solo se l'ordine ha una targa.",
  recipient: "Chi riceve",
  postcode: "CAP",
  phone: "Telefono",
  postcodeBad: "Il CAP non torna.",
  confirm: "Paga",
  sending: "Verso il pagamento",
  payWait: "Conferma del pagamento",
  demo: "Stripe addebita. Nulla parte prima del pagamento.",
  required: "Manca questo dato.",
  emailBad: "L'email non sembra valida.",
  doneKicker: "Ordine",
  doneTitle: "La casa è scritta.",
  doneLead: "Il libro è scritto. L'email parte a pagamento fatto. Targa e libro degli ospiti, se ci sono, vanno in tipografia.",
  book: "Il libro",
  messages: "I messaggi",
  packNote: "La targa va a",
  gelatoOk: "Ordine in tipografia",
  gelatoBad: "La tipografia non ha accettato l'ordine",
  mailOk: "Email inviata",
  mailBad: "L'email non è partita",
  copy: "Copia",
  copied: "Copiato",
  another: "Un altro ordine",
  network: "La rete",
  waste: "I rifiuti",
  wasteBody: "Imballaggi nel giallo. Il resto nel grigio. Il vetro nel verde.",
  departure: "Partenza",
  departureBody: "Prima delle 11. Luci spente. Chiavi sul tavolo.",
  footer: "staysutra. Il materiale della casa, pronto prima che arrivi l'ospite.",
  guides: "Guide",
  privacy: "Privacy",
  terms: "Condizioni",
  country: "Paese di spedizione",
  piece: {
    libro: {
      name: "Il libro",
      kicker: "PDF · subito",
      summary: "La guida della casa. L'ospite la apre sul telefono.",
      body: "Wi-Fi, regole, rifiuti, elettrodomestici e orario di partenza. Con il nome della casa, in PDF. Non lo riscrivi in chat.",
      not: "Non è un modello Canva vuoto. Arriva scritto. I tre testi per la chat sono nell'ordine.",
    },
    acrilico: {
      name: "Acrilico",
      kicker: "20×30 cm · 4 mm",
      summary: "Una targa. Rete, partenza e rifiuti, al muro.",
      body: "Acrilico da 4 mm, verticale, 20 per 30 centimetri. Lettera nera su chiaro, o crema su scuro. All'alloggio.",
      not: "Non è un foglio di carta. Niente estintore e niente che chieda una norma.",
    },
    madera: {
      name: "Legno",
      kicker: "20×30 cm · betulla 10 mm",
      summary: "La stessa targa, su compensato di betulla.",
      body: "Compensato di betulla, 20 per 30 centimetri, 10 mm. Con la lettera nera, il fondo è il legno. In quella scura il fondo è stampato e la lettera resta betulla.",
      not: "La venatura cambia da una targa all'altra. Il testo no.",
    },
    visitas: {
      name: "Libro degli ospiti",
      kicker: "A5 · 48 pagine",
      summary: "La copertina porta il nome della casa. Dentro, pagine da scrivere.",
      body: "Spirale, carta non patinata perché la penna scriva. La copertina segue la stessa versione della targa. Le pagine interne restano chiare.",
      not: "Non è il libro in PDF. Questo resta sul tavolo e si riempie.",
    },
  },
  messageSet: [
    {
      title: "Arrivo",
      body: (house) =>
        `Ciao. Potete entrare in ${house}. Le chiavi sono dove diceva la prenotazione. Il libro della casa è sul tavolo: rete, rifiuti e partenza sono lì. Se qualcosa non va, scriveteci. Riposatevi.`,
    },
    {
      title: "La rete",
      body: (house, wifi, password) =>
        `La rete di ${house} si chiama ${wifi}. La password è ${password}. È anche sulla targa, accanto al libro.`,
    },
    {
      title: "Partenza",
      body: (house) =>
        `La partenza da ${house} è prima delle 11. Luci spente, finestre chiuse, chiavi sul tavolo. Grazie per averla lasciata come l'avete trovata.`,
    },
  ],
};

export const nl: Dict = {
  ...shared,
  pieces: "De stukken",
  cart: "Mand",
  heroTitle: "Het huis legt zichzelf uit.",
  heroLead: "De pdf. De plaat, acryl of hout, naar de woning.",
  heroNote: "Voor vakantiewoningen. Geen juridische set en geen vergunning.",
  howTitle: "Hoe het vertrekt",
  steps: [
    { n: "01", t: "Je kiest", d: "Eén stuk, of alle." },
    { n: "02", t: "Je noemt het huis", d: "Naam, netwerk en stad. Verder niets." },
    { n: "03", t: "Het gaat alleen", d: "De pdf per e-mail. De plaat, gedrukt, naar de woning." },
  ],
  catalogue: "De stukken",
  add: "Toevoegen",
  added: "In de mand",
  view: "Bekijk",
  back: "Terug",
  includes: "Wat erin zit",
  empty: "De mand is leeg.",
  emptyLead: "De pdf of de plaat. Eén huis is genoeg om te beginnen.",
  browse: "De stukken bekijken",
  qty: "Aantal",
  remove: "Weghalen",
  subtotal: "Totaal",
  vat: "De belasting zit erin. Verzending gaat naar het land van de bestelling.",
  checkout: "Het huis schrijven",
  continue: "Verder kijken",
  orderTitle: "De gegevens van het huis",
  orderLead: "De betaling loopt via Stripe. Het boek en de drie teksten komen per e-mail als er betaald is. Plaat en gastenboek, als ze erbij zitten, worden gedrukt en verstuurd.",
  house: "Naam van het huis",
  city: "Stad",
  wifi: "Naam van het netwerk",
  password: "Wachtwoord",
  email: "E-mail",
  address: "Adres van de woning",
  addressHint: "Straat en nummer. Alleen als er een plaat bij zit.",
  recipient: "Wie het ontvangt",
  postcode: "Postcode",
  phone: "Telefoon",
  postcodeBad: "De postcode klopt niet.",
  confirm: "Betalen",
  sending: "Naar de betaling",
  payWait: "Betaling bevestigen",
  demo: "Stripe incasseert. Er gaat niets weg voor de betaling.",
  required: "Dit gegeven ontbreekt.",
  emailBad: "Het e-mailadres lijkt niet geldig.",
  doneKicker: "Bestelling",
  doneTitle: "Het huis is geschreven.",
  doneLead: "Het boek is geschreven. De e-mail gaat weg als er betaald is. Plaat en gastenboek, als ze erbij zitten, gaan naar de drukker.",
  book: "Het boek",
  messages: "De berichten",
  packNote: "De plaat gaat naar",
  gelatoOk: "Bestelling bij de drukker",
  gelatoBad: "De drukker nam de bestelling niet aan",
  mailOk: "E-mail verzonden",
  mailBad: "De e-mail ging niet weg",
  copy: "Kopiëren",
  copied: "Gekopieerd",
  another: "Nog een bestelling",
  network: "Het netwerk",
  waste: "Het afval",
  wasteBody: "Verpakking in de gele bak. De rest in de grijze. Glas in de groene.",
  departure: "Vertrek",
  departureBody: "Voor 11. Lichten uit. Sleutels op tafel.",
  footer: "staysutra. Het materiaal van het huis, klaar voor de gast komt.",
  guides: "Gidsen",
  privacy: "Privacy",
  terms: "Voorwaarden",
  country: "Land van verzending",
  piece: {
    libro: {
      name: "Het boek",
      kicker: "pdf · meteen",
      summary: "De huisgids. De gast opent hem op de telefoon.",
      body: "Wifi, regels, afval, apparaten en vertrektijd. Met de naam van het huis, als pdf. Je typt het niet opnieuw in de chat.",
      not: "Geen leeg Canva-sjabloon. Het komt geschreven aan. De drie chatteksten horen bij de bestelling.",
    },
    acrilico: {
      name: "Acryl",
      kicker: "20×30 cm · 4 mm",
      summary: "Eén plaat. Netwerk, vertrek en afval, aan de muur.",
      body: "Acryl van 4 mm, staand, 20 bij 30 centimeter. Zwarte letter op licht, of crème op donker. Naar de woning.",
      not: "Geen vel papier. Geen brandblusser en niets dat een regel vraagt.",
    },
    madera: {
      name: "Hout",
      kicker: "20×30 cm · berken 10 mm",
      summary: "Dezelfde plaat, op berkenmultiplex.",
      body: "Berkenmultiplex, 20 bij 30 centimeter, 10 mm. Met een zwarte letter is de ondergrond het hout. Bij de donkere is de ondergrond gedrukt en blijft de letter berk.",
      not: "De nerf wisselt van plaat tot plaat. De tekst niet.",
    },
    visitas: {
      name: "Gastenboek",
      kicker: "A5 · 48 bladzijden",
      summary: "De kaft draagt de naam van het huis. Binnen bladzijden om te schrijven.",
      body: "Draadbinding, ongecoat papier zodat de pen schrijft. De kaft volgt dezelfde versie als de plaat. De binnenbladzijden blijven licht.",
      not: "Niet het pdf-boek. Dit blijft op tafel en vult zich.",
    },
  },
  messageSet: [
    {
      title: "Aankomst",
      body: (house) =>
        `Hallo. Jullie kunnen ${house} nu in. De sleutels liggen waar de boeking het zei. Het huisboek ligt op tafel: netwerk, afval en vertrek staan erin. Als iets niet werkt, schrijf ons. Rust uit.`,
    },
    {
      title: "Het netwerk",
      body: (house, wifi, password) =>
        `Het netwerk van ${house} heet ${wifi}. Het wachtwoord is ${password}. Het staat ook op de plaat, naast het boek.`,
    },
    {
      title: "Vertrek",
      body: (house) =>
        `Het vertrek uit ${house} is voor 11. Lichten uit, ramen dicht, sleutels op tafel. Dank dat jullie het laten zoals jullie het vonden.`,
    },
  ],
};

export const pl: Dict = {
  ...shared,
  pieces: "Części",
  cart: "Koszyk",
  heroTitle: "Dom tłumaczy się sam.",
  heroLead: "PDF. Tabliczka, akryl albo drewno, do mieszkania.",
  heroNote: "Dla wynajmu krótkiego. To nie zestaw prawny i nie licencja.",
  howTitle: "Jak wychodzi",
  steps: [
    { n: "01", t: "Wybierasz", d: "Jedną część albo wszystkie." },
    { n: "02", t: "Podajesz dom", d: "Nazwa, sieć i miasto. Nic więcej." },
    { n: "03", t: "Wychodzi samo", d: "PDF mailem. Tabliczka, wydrukowana, do mieszkania." },
  ],
  catalogue: "Części",
  add: "Dodaj",
  added: "W koszyku",
  view: "Zobacz",
  back: "Wróć",
  includes: "Co zawiera",
  empty: "Koszyk jest pusty.",
  emptyLead: "PDF albo tabliczka. Jeden dom wystarczy na start.",
  browse: "Zobacz części",
  qty: "Ilość",
  remove: "Usuń",
  subtotal: "Suma",
  vat: "Podatek jest w cenie. Wysyłka idzie do kraju zamówienia.",
  checkout: "Wpisz dom",
  continue: "Patrz dalej",
  orderTitle: "Dane domu",
  orderLead: "Płatność idzie przez Stripe. Książka i trzy teksty przychodzą mailem po opłacie. Tabliczka i księga gości, jeśli są, idą do druku i wysyłki.",
  house: "Nazwa domu",
  city: "Miasto",
  wifi: "Nazwa sieci",
  password: "Hasło",
  email: "E-mail",
  address: "Adres mieszkania",
  addressHint: "Ulica i numer. Tylko gdy w zamówieniu jest tabliczka.",
  recipient: "Kto odbiera",
  postcode: "Kod pocztowy",
  phone: "Telefon",
  postcodeBad: "Kod pocztowy nie pasuje.",
  confirm: "Zapłać",
  sending: "Do płatności",
  payWait: "Potwierdzanie płatności",
  demo: "Stripe pobiera kwotę. Nic nie wychodzi przed płatnością.",
  required: "Brakuje tej danej.",
  emailBad: "Ten e-mail nie wygląda na poprawny.",
  doneKicker: "Zamówienie",
  doneTitle: "Dom jest już napisany.",
  doneLead: "Książka jest napisana. Mail wychodzi po opłacie. Tabliczka i księga gości, jeśli są, idą do drukarni.",
  book: "Książka",
  messages: "Wiadomości",
  packNote: "Tabliczka idzie na",
  gelatoOk: "Zamówienie w drukarni",
  gelatoBad: "Drukarnia nie przyjęła zamówienia",
  mailOk: "Mail wysłany",
  mailBad: "Mail nie wyszedł",
  copy: "Kopiuj",
  copied: "Skopiowane",
  another: "Kolejne zamówienie",
  network: "Sieć",
  waste: "Śmieci",
  wasteBody: "Opakowania do żółtego. Reszta do szarego. Szkło do zielonego.",
  departure: "Wyjazd",
  departureBody: "Przed 11. Światła zgaszone. Klucze na stole.",
  footer: "staysutra. Materiał domu, gotowy zanim przyjdzie gość.",
  guides: "Poradniki",
  privacy: "Prywatność",
  terms: "Warunki",
  country: "Kraj wysyłki",
  piece: {
    libro: {
      name: "Książka",
      kicker: "PDF · od razu",
      summary: "Przewodnik domu. Gość otwiera go w telefonie.",
      body: "Wi-Fi, zasady, śmieci, sprzęty i godzina wyjazdu. Z nazwą domu, jako PDF. Nie wpisujesz tego drugi raz na czacie.",
      not: "To nie pusty szablon Canva. Przychodzi napisane. Trzy teksty na czat są w zamówieniu.",
    },
    acrilico: {
      name: "Akryl",
      kicker: "20×30 cm · 4 mm",
      summary: "Jedna tabliczka. Sieć, wyjazd i śmieci, na ścianie.",
      body: "Akryl 4 mm, pionowo, 20 na 30 centymetrów. Czarna litera na jasnym albo kremowa na ciemnym. Do mieszkania.",
      not: "To nie kartka papieru. Bez gaśnicy i bez niczego, czego wymaga przepis.",
    },
    madera: {
      name: "Drewno",
      kicker: "20×30 cm · brzoza 10 mm",
      summary: "Ta sama tabliczka, na sklejce brzozowej.",
      body: "Sklejka brzozowa, 20 na 30 centymetrów, 10 mm. Przy czarnej literze tło jest drewnem. Przy ciemnej tło jest drukowane, a litera zostaje brzozą.",
      not: "Usłojenie zmienia się z tabliczki na tabliczkę. Tekst nie.",
    },
    visitas: {
      name: "Księga gości",
      kicker: "A5 · 48 stron",
      summary: "Okładka ma nazwę domu. W środku strony do pisania.",
      body: "Druciana oprawa, papier niepowlekany, żeby długopis pisał. Okładka idzie w tej samej wersji co tabliczka. Strony w środku zostają jasne.",
      not: "To nie książka PDF. Ta zostaje na stole i się zapełnia.",
    },
  },
  messageSet: [
    {
      title: "Przyjazd",
      body: (house) =>
        `Dzień dobry. Możecie już wejść do ${house}. Klucze są tam, gdzie pisała rezerwacja. Książka domu leży na stole: sieć, śmieci i wyjazd są w niej. Jeśli coś nie działa, napiszcie. Odpocznijcie.`,
    },
    {
      title: "Sieć",
      body: (house, wifi, password) =>
        `Sieć w ${house} nazywa się ${wifi}. Hasło to ${password}. Jest też na tabliczce, obok książki.`,
    },
    {
      title: "Wyjazd",
      body: (house) =>
        `Wyjazd z ${house} jest przed 11. Światła zgaszone, okna zamknięte, klucze na stole. Dziękujemy, że zostawiacie tak, jak zastaliście.`,
    },
  ],
};

export const fr: Dict = {
  ...shared,
  pieces: "Les pièces",
  cart: "Panier",
  heroTitle: "La maison s'explique toute seule.",
  heroLead: "Le PDF. La plaque, en acrylique ou en bois, au logement.",
  heroNote: "Pour les locations de courte durée. Ni un kit juridique, ni une licence.",
  howTitle: "Comment ça part",
  steps: [
    { n: "01", t: "Tu choisis", d: "Une pièce, ou toutes." },
    { n: "02", t: "Tu nommes la maison", d: "Nom, réseau et ville. Rien d'autre." },
    { n: "03", t: "Ça part seul", d: "Le PDF par email. La plaque, imprimée, au logement." },
  ],
  catalogue: "Les pièces",
  add: "Ajouter",
  added: "Dans le panier",
  view: "Voir",
  back: "Retour",
  includes: "Ce qui est inclus",
  empty: "Le panier est vide.",
  emptyLead: "Le PDF ou la plaque. Une maison suffit pour commencer.",
  browse: "Voir les pièces",
  qty: "Quantité",
  remove: "Retirer",
  subtotal: "Total",
  vat: "La taxe est incluse. L'envoi va dans le pays de la commande.",
  checkout: "Écrire la maison",
  continue: "Continuer à regarder",
  orderTitle: "Les données de la maison",
  orderLead: "Le paiement se fait sur Stripe. Le livre et les trois textes partent par email une fois payé. La plaque et le livre d'or, s'il y en a, s'impriment et partent.",
  house: "Nom de la maison",
  city: "Ville",
  wifi: "Nom du réseau",
  password: "Mot de passe",
  email: "Email",
  address: "Adresse du logement",
  addressHint: "Rue et numéro. Seulement si la commande a une plaque.",
  recipient: "Qui reçoit",
  postcode: "Code postal",
  phone: "Téléphone",
  postcodeBad: "Le code postal ne va pas.",
  confirm: "Payer",
  sending: "Vers le paiement",
  payWait: "Confirmation du paiement",
  demo: "Stripe encaisse. Rien ne part avant le paiement.",
  required: "Il manque cette donnée.",
  emailBad: "L'email ne semble pas valide.",
  doneKicker: "Commande",
  doneTitle: "La maison est écrite.",
  doneLead: "Le livre est écrit. L'email part une fois payé. La plaque et le livre d'or, s'il y en a, vont à l'imprimerie.",
  book: "Le livre",
  messages: "Les messages",
  packNote: "La plaque part vers",
  gelatoOk: "Commande à l'imprimerie",
  gelatoBad: "L'imprimerie n'a pas accepté la commande",
  mailOk: "Email envoyé",
  mailBad: "L'email n'est pas parti",
  copy: "Copier",
  copied: "Copié",
  another: "Une autre commande",
  network: "Le réseau",
  waste: "Les déchets",
  wasteBody: "Emballages dans le jaune. Le reste dans le gris. Le verre dans le vert.",
  departure: "Départ",
  departureBody: "Avant 11 h. Lumières éteintes. Clés sur la table.",
  footer: "staysutra. Le matériel de la maison, prêt avant l'arrivée du voyageur.",
  guides: "Guides",
  privacy: "Confidentialité",
  terms: "Conditions",
  country: "Pays d'envoi",
  piece: {
    libro: {
      name: "Le livre",
      kicker: "PDF · tout de suite",
      summary: "Le guide de la maison. Le voyageur l'ouvre sur le téléphone.",
      body: "Wi-Fi, règles, déchets, appareils et heure de départ. Avec le nom de la maison, en PDF. Tu ne le retapes pas dans le chat.",
      not: "Pas un modèle Canva vide. Il arrive écrit. Les trois textes du chat vont avec la commande.",
    },
    acrilico: {
      name: "Acrylique",
      kicker: "20×30 cm · 4 mm",
      summary: "Une plaque. Réseau, départ et déchets, au mur.",
      body: "Acrylique de 4 mm, vertical, 20 par 30 centimètres. Lettre noire sur clair, ou crème sur foncé. Au logement.",
      not: "Pas une feuille de papier. Pas d'extincteur et rien qui exige une règle.",
    },
    madera: {
      name: "Bois",
      kicker: "20×30 cm · bouleau 10 mm",
      summary: "La même plaque, sur contreplaqué de bouleau.",
      body: "Contreplaqué de bouleau, 20 par 30 centimètres, 10 mm. En lettre noire, le fond est le bois. En foncé, le fond est imprimé et la lettre reste le bouleau.",
      not: "Le veinage change d'une plaque à l'autre. Le texte non.",
    },
    visitas: {
      name: "Livre d'or",
      kicker: "A5 · 48 pages",
      summary: "La couverture porte le nom de la maison. Dedans, des pages à écrire.",
      body: "Reliure métallique, papier non couché pour que le stylo écrive. La couverture suit la même version que la plaque. Les pages intérieures restent claires.",
      not: "Pas le livre PDF. Celui-ci reste sur la table et se remplit.",
    },
  },
  messageSet: [
    {
      title: "Arrivée",
      body: (house) =>
        `Bonjour. Vous pouvez entrer dans ${house}. Les clés sont là où la réservation le disait. Le livre de la maison est sur la table : réseau, déchets et départ y sont. Si quelque chose ne marche pas, écrivez-nous. Reposez-vous.`,
    },
    {
      title: "Le réseau",
      body: (house, wifi, password) =>
        `Le réseau de ${house} s'appelle ${wifi}. Le mot de passe est ${password}. Il est aussi sur la plaque, à côté du livre.`,
    },
    {
      title: "Départ",
      body: (house) =>
        `Le départ de ${house} est avant 11 h. Lumières éteintes, fenêtres fermées, clés sur la table. Merci de la laisser comme vous l'avez trouvée.`,
    },
  ],
};

import type { GuideText } from "@/lib/guides";

export const plGuides: Record<string, GuideText> = {
  "libro-bienvenida-airbnb": {
    title: "Co wpisać do książki powitalnej Airbnb",
    description:
      "Gość nie czyta instrukcji. Czyta sieć, wyjazd i śmieci. Reszta jest zbędna.",
    paragraphs: [
      "Książka powitalna to nie folder o mieście. Gość ma już mapę w telefonie. Tego nie ma, a o to pyta o jedenastej w nocy: nazwa sieci, godzina wyjazdu i który pojemnik.",
      "To wystarczy na pierwszą stronę. Nazwa domu, duża. Pod nią sieć i hasło, czcionką, którą da się przeczytać na stojąco. Kod QR nie jest potrzebny, jeśli hasło mieści się w jednej linii.",
      "Druga strona to wyjazd. Godzina, nie akapit. Światła, okna, klucze. Jeśli dom ma jedną prawdziwą zasadę, jedną, idzie tutaj. Dziesięć zasad się nie czyta.",
      "Śmieci są osobno, bo w Polsce zmieniają się z ulicy na ulicę. Żółty, szary, zielony. Jeśli pojemnik jest za rogiem, a nie przy wejściu, napisz to. To zdanie, które zatrzymuje wiadomość o ósmej rano.",
      "Piekarnik, pralka i klimatyzacja wchodzą tylko wtedy, gdy działają inaczej, niż wygląda. Jeśli przycisk jest przyciskiem, nie tłumacz go. Książkę pisze się raz, z nazwą domu, i zostawia na stole.",
    ],
  },
  "tarjeta-wifi": {
    title: "Karta wifi i gdzie ją zostawić",
    description: "Jedna kartka obok książki. Nazwa sieci i hasło, nic więcej.",
    paragraphs: [
      "Hasło na czacie ginie. Gość zmienia telefon, rozmowa trafia do archiwum i następnego wieczoru pyta znowu. Karta nie trafia do archiwum: leży na stole.",
      "Wystarczą dwie linie. Nazwa sieci i hasło. Nazwa domu, mała, żeby nie zabrać kartki do innego mieszkania. staysutra drukuje to i nic więcej.",
      "Zostaw ją tam, gdzie stawia się walizkę, nie w szufladzie. Obok książki, nie za telewizorem. Jeśli jest druga, nie na lodówce: zamoknie i nie da się jej przeczytać.",
      "Nie wpisuj numeru alarmowego na tej samej kartce, jeśli nie chcesz telefonu w sprawie hasła. Sieć to sieć. Reszta, jeśli trzeba, jest w książce.",
    ],
  },
  "reciclaje-huesped": {
    title: "Jak wytłumaczyć gościowi śmieci w Polsce",
    description: "Żółty, szary i zielony. Jedno zdanie na pojemnik. Reszty nikt nie czyta.",
    paragraphs: [
      "Gość nie zna gminy. Wie co najwyżej, że są kolory. Jeśli kartka mówi „segreguj według lokalnych przepisów”, nie segreguje. Jeśli mówi „opakowania do żółtego, reszta do szarego, szkło do zielonego”, tak.",
      "Dodaj jedną wskazówkę miejsca, tylko jeśli pojemnika nie widać od wejścia. „Na końcu ulicy, po lewej” jest warte więcej niż plan.",
      "Bio, olej i meble nie mieszczą się na kartce. Jeśli dom tego potrzebuje, idą do książki, w jednej linii. Kartkę czyta się z workiem w ręku.",
      "Nie zmieniaj tekstu co sezon. Zmień go, jeśli gmina zmieni kolor. Do tego czasu to samo zdanie służy na każdy pobyt.",
    ],
  },
  "hora-de-salida": {
    title: "Godzina wyjazdu, zapisana w jednej linii",
    description: "Przed 11. Światła, okna, klucze. Bez akapitu pożegnania.",
    paragraphs: [
      "Wyjazd to nie przemowa. To godzina. Jeśli dom zostawia się o 11, książka mówi przed 11, i wiadomość z poprzedniego wieczoru mówi to samo. Dwie różne godziny zaczynają spór.",
      "Pod godziną trzy gesty: światła zgaszone, okna zamknięte, klucze tam, gdzie je znaleziono. Jeśli jest skrzynka na klucze, jej nazwa idzie tutaj, nie w nagraniu głosowym.",
      "Późniejszy wyjazd ustala się w rezerwacji, nie odkrywa w książce. Książka nie negocjuje. Jeśli gość może zostać do pierwszej, ten dom ma inne zdanie, napisane zanim przyjedzie.",
    ],
  },
  "que-no-escribir-en-el-chat": {
    title: "Czego nie pisać na czacie Airbnb",
    description: "Czat to nie książka. Trzy krótkie wiadomości, reszta jest na stole.",
    paragraphs: [
      "Czat ginie. Gość zmienia telefon, rozmowa trafia do archiwum i następnego wieczoru znowu pyta o hasło. Dlatego sieć nie żyje tylko na czacie.",
      "Potrzebne są trzy teksty, nie instrukcja. Jeden, żeby wejść: klucze są tam, gdzie mówiła rezerwacja, a książka leży na stole. Drugi z nazwą sieci i hasłem. Trzeci, poprzedniego wieczoru, z godziną wyjazdu.",
      "Nie wklejaj zasad, planu miasta ani godzin supermarketu. Jeśli mieści się w książce, nie trzeba powtarzać tego w pięciu dymkach. Gość czyta jeden. Resztę pomija.",
    ],
  },
  "libro-o-hoja": {
    title: "Książka w telefonie i kartka na stole",
    description: "PDF otwiera się w telefonie. Kartka zostaje, gdy telefon się wyłączy.",
    paragraphs: [
      "Książka przychodzi jako PDF. Gość otwiera ją w telefonie, w drodze, albo pierwszej nocy, jeśli coś się nie włącza. Nie trzeba drukować całości.",
      "Wydrukowana kartka to co innego. Leży przy walizce, bez baterii i bez logowania do aplikacji. Niesie sieć, wyjazd i śmieci. Trzy kartki, albo jedna, jeśli dom jest mały i wszystko się mieści bez ścisku.",
      "Nie wybieraj między nimi. PDF sprawia, że nie przepisujesz tego znowu na czat. Kartka zatrzymuje pytanie o jedenastej, kiedy nikt nie chce szukać pliku.",
    ],
  },
  "cuantas-normas": {
    title: "Ile zasad mieści się w domu",
    description: "Jedna prawdziwa zasada. Reszta to szum i nikt jej nie czyta.",
    paragraphs: [
      "Dziesięć zasad wygląda poważnie i nikt ich nie czyta. Gość pamięta jedną, jeśli jest w jednej linii i jeśli jest prawdziwa. Cisza od pewnej godziny, albo że w środku się nie pali, albo że drzwi od ulicy same się zamykają.",
      "Tego, co rezerwacja już powiedziała, nie powtarza się jako groźby. Jeśli imprezy są zabronione, wystarczy jedno zdanie. Akapit o szacunku nic nie dodaje.",
      "Jeśli zasady nie da się sprawdzić przy wyjściu, to nie zasada domu. To życzenie. Życzenia nie idą do książki.",
    ],
  },
  "donde-dejar-las-llaves": {
    title: "Gdzie zostawić klucze",
    description: "Jedno miejsce, to samo w rezerwacji, w wiadomości i w książce.",
    paragraphs: [
      "Klucze zawodzą, gdy są dwie wersje. Rezerwacja mówi skrzynka, wiadomość mówi sąsiad, książka mówi stół. Gość przyjeżdża w nocy i dzwoni.",
      "Wybierz jedno miejsce i zapisz je tak samo we wszystkich trzech miejscach. Jeśli to skrzynka, kod idzie w wiadomości o przyjeździe, nie tylko w książce, bo książka jest w środku. Przy wyjściu klucze wracają na to miejsce, i książka mówi o tym na stronie wyjazdu.",
      "Nie opisuj całego wejścia. Piętro, drzwi i czy światło na klatce gaśnie samo. Tyle wystarczy, żeby wejść.",
    ],
  },
  "mensaje-de-llegada": {
    title: "Wiadomość o przyjeździe",
    description:
      "Możecie wchodzić. Klucze są tam, gdzie mówiła rezerwacja. Książka leży na stole.",
    paragraphs: [
      "Wiadomość o przyjeździe nie tłumaczy domu. Mówi, że już można wejść, gdzie są klucze i że książka leży na stole. Jeśli coś nie działa, niech napiszą. Dobrego odpoczynku.",
      "Nie dawaj tu hasła. Idzie w następnej wiadomości, żeby dało się je skopiować osobno, i na kartce. Dwa miejsca, ten sam tekst.",
      "Wyślij ją, gdy dom jest gotowy, nie poprzedniego wieczoru, jeśli sam jeszcze jesteś w środku. Wczesna wiadomość, przy domu w połowie gotowym, daje pierwszą opinię.",
    ],
  },
  "mensaje-de-la-red": {
    title: "Wiadomość z hasłem",
    description: "Nazwa sieci i hasło, w jednym zdaniu, które da się skopiować.",
    paragraphs: [
      "Jedno zdanie: sieć domu nazywa się tak, hasło jest takie, i jest też na kartce, obok książki. Żadnych zrzutów ekranu. Zrzut źle się kopiuje i w nocy słabo go widać.",
      "Napisz hasło tak, jak jest na routerze, z wielkimi literami, które ma. Jeśli zmienisz literę, żeby ładniej wyglądało, gość nie wejdzie.",
      "Nie wysyłaj go w trzech różnych wiadomościach w trakcie pobytu. Raz, przy przyjeździe. Jeśli pytają znowu, kartki nie było tam, gdzie powiedziałeś.",
    ],
  },
  "mensaje-de-salida": {
    title: "Wiadomość z poprzedniego wieczoru",
    description: "Jutro, przed 11. Światła, okna, klucze. Dziękuję.",
    paragraphs: [
      "Wysyła się ją poprzedniego popołudnia, nie o jedenastej rano tego samego dnia. Gość już spakował walizkę albo już coś umówił. Godzina musi dotrzeć wcześniej.",
      "Tekst jest krótki. Jutro wyjazd jest przed 11. Światła zgaszone, okna zamknięte, klucze na stole albo w skrzynce, jeśli skrzynka jest tym miejscem. Dziękuję, że zostawiacie dom tak, jak go zastaliście.",
      "Nie dodawaj listy sprzątania. Jeśli trzeba zdjąć pościel albo wynieść śmieci, to jedno zdanie, i to samo, które jest w książce. Wiadomość przypomina. Nie wymyśla nowego zadania.",
    ],
  },
  "la-contrasena": {
    title: "Jak napisać hasło, żeby weszło za pierwszym razem",
    description: "To samo na routerze, w wiadomości i na kartce. Bez ozdobników.",
    paragraphs: [
      "Hasło, które nie działa, zwykle jest innym hasłem, a nie trudnym. Wielka litera tam, gdzie jej nie było, zero, które było literą o, spacja na końcu, która weszła przy kopiowaniu.",
      "Napisz je w jednej linii, samo, bez cudzysłowu i bez kropki na końcu. Kropkę się wpisuje. Cudzysłów się wpisuje. Gość obwinia dom.",
      "Jeśli je zmieniasz, zmień je w trzech miejscach tego samego dnia: na routerze, w wiadomości, którą już masz zapisaną, i na kartce. Starą kartkę ze szuflady właśnie znajdują.",
    ],
  },
  "nombre-de-la-casa": {
    title: "Nazwa domu, ta z rezerwacji",
    description: "Gość szuka nazwy, którą już widział. Nie dawaj mu innej w książce.",
    paragraphs: [
      "Jeśli na Airbnb dom nazywa się Casa Alto, książka mówi Casa Alto. Nowa, ładniejsza nazwa nie pomaga komuś, kto przyjeżdża z rezerwacją mówiącą co innego.",
      "Nazwa jest duża, na pierwszej stronie i na kartce. Dzięki niej kartki nie zabiera się do innego mieszkania, a wiadomość i książka mówią o tym samym domu.",
      "Miasto jest obok, krótko. Málaga, nie opis dzielnicy. Dzielnica, jeśli jest potrzebna, żeby znaleźć wejście, idzie w zdaniu o kluczach.",
    ],
  },
  "aire-acondicionado": {
    title: "Klimatyzacja, tylko jeśli nie jest oczywista",
    description:
      "Pilot, tryb i wyłączenie przy wyjściu. Jeśli przycisk jest przyciskiem, nie tłumacz go.",
    paragraphs: [
      "Większość pilotów nie wymaga tłumaczenia. Nie potrzeba strony. Potrzeba zdania, gdy tryb grzania i chłodzenia są ukryte albo gdy urządzenie nie startuje, jeśli drzwi balkonu są otwarte.",
      "Podaj temperaturę, przy której dom jest w porządku, i że przy wyjściu się wyłącza. Urządzenie całą noc przy otwartym oknie to rachunek, a czasem powód opinii.",
      "Jeśli są dwa urządzenia, napisz, które jest w sypialni. Nie rysuj pilota. Zdanie się czyta. Schematu nie.",
    ],
  },
  "calefaccion": {
    title: "Ogrzewanie zimą",
    description: "Liczba na termostacie. Okna zamknięte. Wyłączyć przy wyjściu.",
    paragraphs: [
      "W mieszkaniu nad morzem tematem jest klimatyzacja. W górach albo w styczniu w głębi kraju tematem jest termostat. Napisz liczbę, nie historię kotła.",
      "Jeśli długo się nagrzewa, napisz to. Dziesięć minut to nie awaria, ale tak wygląda, jeśli nikt tego nie powiedział. Jeśli grzejnik w pokoju zakręca się zaworem, ten zawór się wspomina.",
      "Przy wyjściu ścisza się je albo wyłącza, tak jak klimatyzację. Zdanie idzie na stronę wyjazdu, nie na kartkę przyklejoną taśmą.",
    ],
  },
  "agua-caliente": {
    title: "Ciepła woda",
    description: "Jeśli trzeba czekać, napisz to. Jeśli jest przycisk, napisz który.",
    paragraphs: [
      "Zimna woda przez pierwszą minutę jest w wielu domach normalna i wygląda jak awaria. Jedno zdanie to załatwia: ciepła woda chwilę dochodzi, zwłaszcza rano.",
      "Jeśli jest gazowy podgrzewacz z przyciskiem albo bojler, którego nie wolno wyłączać, to właśnie idzie do książki. Gdzie jest i czego nie ruszać. Reszta pomieszczenia technicznego nie ma znaczenia.",
      "Nie proś, żeby odkręcali wodę w szczególny sposób, jeśli kran jest kranem. Pisz tylko wyjątek.",
    ],
  },
  "lavadora": {
    title: "Pralka, w trzech liniach",
    description: "Krótki program, detergent i czego nie mieszać.",
    paragraphs: [
      "Jeśli pralka jest dla gościa, podaj program, który nie zniszczy małego prania, i gdzie jest detergent. Jeśli detergentu nie ma, napisz to, żeby do ciebie nie pisali.",
      "Jeśli ręczników z domu nie pierze się razem z ubraniami gościa, to jedno zdanie. Jeśli pralka jest tylko na nagły wypadek, też.",
      "Nie tłumacz całej szufladki. Gość używał już pralki. Nie używał twojej.",
    ],
  },
  "cafetera": {
    title: "Ekspres do kawy",
    description: "Kapsułki, kawiarka albo filtr. Jedno zdanie i gdzie są kapsułki.",
    paragraphs: [
      "Napisz, jaki to ekspres. Ekspresu kapsułkowego nie używa się jak kawiarki, a gość i tak spróbuje. Typ i gdzie są kapsułki albo kawa.",
      "Jeśli woda idzie do zbiornika, a nie do filiżanki, napisz to. To pomyłka pierwszego ranka.",
      "Marka nie jest potrzebna, ani pochwała kawy z okolicy. Jeśli chcesz polecić miejsce, to inne zdanie, na końcu, i tylko jeśli naprawdę jest obok.",
    ],
  },
  "silencio": {
    title: "Cisza w bloku",
    description: "Od której godziny słychać wszystko. Jedno zdanie, nie kazanie.",
    paragraphs: [
      "W polskim mieszkaniu sąsiad jest za ścianą. Przydatne zdanie to godzina: od 22 albo od 23 w domu mówi się cicho. Ta sama godzina w książce i w rezerwacji.",
      "Nie pisz o szacunku dla wspólnoty. Pisz o telewizorze, krzesłach na podłodze w nocy i drzwiach od ulicy, które czasem trzaskają.",
      "Jeśli budynek ma zasadę wywieszoną na klatce, nie kopiuj jej całej. Wystarczy godzina. Reszta już jest na klatce i tam też nikt jej nie czyta.",
    ],
  },
  "fumar": {
    title: "Gdzie można palić",
    description: "W środku nie, albo na balkonie tak. Popielniczka, jeśli jest.",
    paragraphs: [
      "Jeśli w środku się nie pali, napisz to w jednej linii. Jeśli można na balkonie, napisz to w tej samej linii. Wątpliwość napełnia prowizoryczną popielniczkę w szklance.",
      "Jeśli jest popielniczka, napisz gdzie. Jeśli nie ma, nie zapraszaj do palenia na balkonie, żeby potem narzekać na doniczkę.",
      "Ostrzeżenie prawne nie jest potrzebne. Potrzebne jest miejsce. Zapach w opinii i tak dotrze, z akapitem albo bez.",
    ],
  },
  "fiestas": {
    title: "Imprezy, w jednym zdaniu",
    description: "Nie mieszczą się. Budynek je słyszy. Regulamin nie jest potrzebny.",
    paragraphs: [
      "Jeśli dom nie dopuszcza imprez, rezerwacja powinna już to mówić, a książka powtarza to w jednym zdaniu. To nie lista zakazów. Chodzi o to, że budynek słyszy.",
      "Duża grupa to nie to samo co impreza, ale o północy brzmi podobnie. Jeśli dom ma maksymalną liczbę osób, ta liczba jest w rezerwacji. W książce co najwyżej się ją przypomina.",
      "Nie groź dopłatami ani policją. Jeśli się zdarzy, rozwiązuje się to wtedy. Książka nie jest dodatkową umową.",
    ],
  },
  "mascotas": {
    title: "Zwierzęta, tylko jeśli jest coś do powiedzenia",
    description:
      "Jeśli nie są mile widziane, rezerwacja już to powiedziała. Jeśli są, napisz, gdzie nie wchodzą.",
    paragraphs: [
      "Jeśli dom nie przyjmuje zwierząt, w książce nie potrzeba akapitu. Rezerwacja to odfiltrowała. Powtarzanie brzmi jak nieufność i nie zmienia tego, kto przyjeżdża.",
      "Jeśli są mile widziane, napisz konkret: nie na łóżko, albo tak, i czy jest narzuta na sofę. Najbliższy park tylko wtedy, gdy jest obok i naprawdę się przydaje.",
      "Sierść i piasek z plaży wspomina się, jeśli są prawdziwym problemem tego domu. Jeśli nie są, nie wymyślaj zasady, żeby wyglądać poważnie.",
    ],
  },
  "aparcamiento": {
    title: "Parking, ostatni odcinek",
    description:
      "Miejsce, wysokość garażu albo ulica, na której nie wolno stanąć. Nie mapa miasta.",
    paragraphs: [
      "Gość ma już mapę. Nie ma wysokości garażu, numeru miejsca albo tego, że ulica naprzeciwko jest dla mieszkańców od ósmej.",
      "Napisz jedną z tych trzech rzeczy, tę, która jest prawdą u ciebie. Jeśli miejsca nie ma, napisz to i podaj ulicę, na której można na chwilę zostawić auto, żeby wynieść walizki.",
      "Plan rysowany ręcznie czyta się gorzej niż zdanie. Zdanie mieści się w książce i w wiadomości o przyjeździe, jeśli bez niego nie da się wejść.",
    ],
  },
  "como-llegar": {
    title: "Jak dojechać, ostatnie pięćdziesiąt metrów",
    description: "Brama, dzwonek i piętro. Resztę robi mapa.",
    paragraphs: [
      "Nie opisuj autostrady. Opisz wejście: kolor drzwi, dzwonek, piętro, czy wchodzi się od podwórka, a nie od ulicy, którą podaje mapa.",
      "Kod do bramy idzie w wiadomości o przyjeździe, razem z kluczami. W książce też, gdyby wiadomość zginęła, ale książka jest w środku: kod od ulicy musi dotrzeć wcześniej.",
      "Jeśli gps zostawia gościa przy tylnych drzwiach, napisz to. To zdanie, które chroni przed telefonem z chodnika.",
    ],
  },
  "que-dejar-en-la-mesa": {
    title: "Co zostawić na stole",
    description: "Książkę i kartkę z siecią. Nie stertę ulotek.",
    paragraphs: [
      "Na stole przy wejściu albo na stole w jadalni leżą dwie rzeczy: książka i kartka z siecią. Jeśli wyjazd i śmieci są na osobnych kartkach, leżą obok, nie pod spodem.",
      "Ulotki restauracji, magnes z miasta i cztery mapy stają się szumem. Gość nie wie, która kartka się liczy. Pełny stół nie wygląda gościnniej. Wygląda na nieprzeczytany.",
      "To, co chcesz polecić, jedno miejsce, mieści się w jednej linii na końcu książki. Jeśli nie mieści się w jednej linii, nie jest aż tak potrzebne.",
    ],
  },
  "toallas": {
    title: "Ręczniki i pościel",
    description: "Gdzie jest zapas. Czego nie pierze się z czym.",
    paragraphs: [
      "Napisz, gdzie jest dodatkowy komplet, jeśli jest. Jeśli go nie ma, nie sugeruj. Gość otworzy wszystkie szafy, a potem napisze.",
      "Jeśli ręczniki plażowe nie idą z prześcieradłami, to zdanie przy pralce, nie kartka w łazience. Kolejnej kartki nikt nie czyta. Zdanie w miejscu, w które i tak patrzą, tak.",
      "Nie proś, żeby ręczniki układać w konkretną rzeźbę. Poproś, żeby zostały w łazience, zużyte osobno od czystych. Tyle wystarczy, żeby zacząć sprzątać bez zgadywania.",
    ],
  },
  "primera-noche": {
    title: "Co psuje się pierwszej nocy",
    description: "Sieć, ciepła woda i drzwi. Książka to te trzy rzeczy.",
    paragraphs: [
      "Pierwszej nocy nie zawodzi muzeum ani restauracja. Zawodzi sieć, woda, która długo dochodzi, i drzwi, których nie da się zrozumieć. Książka, która działa, odpowiada na to, zanim napiszą.",
      "Jeśli światło na klatce gaśnie, jeśli klucz wchodzi odwrotnie, jeśli ciepła woda długo dochodzi, każde z tych to zdanie. Nie trzymaj ich, aż zapytają. Wtedy jest już późno i jest już wiadomość.",
      "Reszta może poczekać do rana. Książka nie musi być długa, żeby pokryć noc.",
    ],
  },
  "comentarios": {
    title: "Co opinia mówi, a książka nie powiedziała",
    description:
      "Jeśli pytają o śmieci, kartki nie było. Jeśli pytają o sieć, hasła nie dało się przeczytać.",
    paragraphs: [
      "Opinie powtarzają to, czego brakowało na piśmie. Wifi było skomplikowane. Nikt nie wytłumaczył śmieci. Wyjazd nie był jasny. Każde z tych zdań to kartka, której nie było na stole, albo która była napisana za długo i nikt jej nie przeczytał.",
      "Nie odpowiadaj na opinię nową instrukcją. Popraw zdanie w książce. Następny pobyt nie czyta twojej odpowiedzi. Czyta książkę, jeśli leży.",
      "Jeśli skarga powtarza się dwa razy, należy do domu, nie do gościa. To zdanie wchodzi. Jednorazowych skarg, o materac albo dzielnicę, nie rozwiązuje się dłuższym tekstem.",
    ],
  },
  "casa-rural-y-piso": {
    title: "Dom na wsi i mieszkanie nie tłumaczą się tak samo",
    description: "Mieszkanie potrzebuje sąsiadów i śmieci. Dom na wsi, drogi i kotła.",
    paragraphs: [
      "Trzy strony służą obu: sieć, wyjazd, śmieci. Zmienia się zdanie, które nie jest takie samo. W mieszkaniu cisza i pojemnik na rogu. W domu na wsi droga od skrętu i gdzie jest kocioł.",
      "Nie kopiuj książki z mieszkania do domu na wsi. Gość szuka śmieci w bramie, której nie ma. I nie kopiuj książki ze wsi na trzecie piętro: nikt nie potrzebuje studni.",
      "Nazwa domu i miasto zostają tak samo duże. Zmienia się jedno zdanie, nie układ.",
    ],
  },
  "lo-que-el-libro-no-es": {
    title: "Czym książka nie jest",
    description: "To nie wpis obiektu, nie ewidencja gości i nie przegląd gaśnicy.",
    paragraphs: [
      "Książka tłumaczy dom gościowi. Nie wpisuje obiektu do ewidencji turystycznej, nie składa karty gościa i nie zastępuje przeglądu gaśnicy. To nie napisze się samo i nie da się tego zautomatyzować.",
      "Jeśli mieszasz formalność z siecią i śmieciami, gość nie odróżnia, co jest dla niego. Formalność jest twoja. Stół jest jego.",
      "staysutra robi tekst domu: PDF, kartki i wiadomości. Reszta zostaje u właściciela, u tego, do kogo należy, poza tą stroną.",
    ],
  },
};

import { company } from "@/lib/company";
import type { Lang } from "@/lib/copy";
import type { LegalBlock } from "@/lib/legal";

type Page = { title: string; lead: string; blocks: LegalBlock[] };

const who = `${company.name}, ${company.street}, ${company.postal}, ${company.country}.`;
const contact = `Email: ${company.email}. Tel: ${company.phone}.`;

function page(title: string, lead: string, blocks: LegalBlock[]): Page {
  return { title, lead, blocks };
}

export const extraPrivacy: Partial<Record<Lang, Page>> = {
  de: page("Datenschutz", "Was staysutra speichert, warum, und wie Sie die Löschung verlangen.", [
    { h: "Wer verantwortlich ist", p: [who, contact] },
    {
      h: "Was gespeichert wird",
      p: [
        "Der Name der Wohnung, die Stadt, der Name des Netzes, das Passwort, die E-Mail und, wenn die Bestellung eine Platte enthält, der Empfänger, die Adresse und das Telefon.",
        "Stripe nimmt die Zahlung. staysutra speichert die Kartennummer nicht.",
      ],
    },
    {
      h: "Wozu",
      p: [
        "Um das Buch und die Nachrichten zu schreiben, die Platte zu drucken und an die Wohnung zu schicken, und für die Rechnung.",
        "Das Passwort des Netzes dient nur dazu. Es wird nicht verkauft und nicht anders verwendet.",
      ],
    },
    {
      h: "Wer es sonst sieht",
      p: ["Stripe für die Zahlung. Gelato zum Drucken und Versenden. Resend für die E-Mail der Bestellung. Netlify, das die Seite betreibt."],
    },
    {
      h: "Wie lange",
      p: [
        "Die Daten der Wohnung, so lange, bis die Bestellung geliefert ist und eine Reklamation erledigt ist.",
        "Rechnung und Zahlungsnachweis, so lange das portugiesische Recht es verlangt.",
      ],
    },
    {
      h: "Ihre Rechte",
      p: [
        "Zugang, Berichtigung oder Löschung verlangen Sie an info@staysutra.com.",
        "Sie können sich auch an die Comissão Nacional de Proteção de Dados in Portugal wenden.",
      ],
    },
  ]),
  it: page("Privacy", "Cosa conserva staysutra, perché, e come chiederne la cancellazione.", [
    { h: "Chi è il responsabile", p: [who, contact] },
    {
      h: "Cosa si conserva",
      p: [
        "Il nome della casa, la città, il nome della rete, la password, l'email e, se l'ordine include una targa, il destinatario, l'indirizzo e il telefono.",
        "Stripe incassa il pagamento. staysutra non conserva il numero della carta.",
      ],
    },
    {
      h: "Perché",
      p: [
        "Per scrivere il libro e i messaggi, stampare la targa e spedirla all'alloggio, e per la fattura.",
        "La password della rete serve solo a questo. Non si vende e non si usa per altro.",
      ],
    },
    {
      h: "Chi altro la vede",
      p: ["Stripe, per il pagamento. Gelato, per stampare e spedire. Resend, per l'email dell'ordine. Netlify, che ospita il sito."],
    },
    {
      h: "Per quanto",
      p: [
        "I dati della casa, per il tempo necessario a consegnare l'ordine e gestire un reclamo.",
        "La fattura e il pagamento, per il periodo richiesto dalla legge portoghese.",
      ],
    },
    {
      h: "I tuoi diritti",
      p: [
        "Puoi chiedere accesso, rettifica o cancellazione scrivendo a info@staysutra.com.",
        "Puoi anche rivolgerti alla Comissão Nacional de Proteção de Dados, in Portogallo.",
      ],
    },
  ]),
  nl: page("Privacy", "Wat staysutra bewaart, waarom, en hoe u om verwijdering vraagt.", [
    { h: "Wie verantwoordelijk is", p: [who, contact] },
    {
      h: "Wat bewaard wordt",
      p: [
        "De naam van het huis, de stad, de netwerknaam, het wachtwoord, het e-mailadres en, als de bestelling een plaat bevat, de ontvanger, het adres en de telefoon.",
        "Stripe int de betaling. staysutra bewaart het kaartnummer niet.",
      ],
    },
    {
      h: "Waarom",
      p: [
        "Om het boek en de berichten te schrijven, de plaat te drukken en naar de woning te sturen, en voor de factuur.",
        "Het wachtwoord van het netwerk dient alleen daarvoor. Het wordt niet verkocht en niet anders gebruikt.",
      ],
    },
    {
      h: "Wie het nog ziet",
      p: ["Stripe, voor de betaling. Gelato, om te drukken en te verzenden. Resend, voor de e-mail van de bestelling. Netlify, dat de site host."],
    },
    {
      h: "Hoe lang",
      p: [
        "De gegevens van het huis, zolang nodig om de bestelling te leveren en een klacht af te handelen.",
        "De factuur en de betaling, zo lang de Portugese wet het vraagt.",
      ],
    },
    {
      h: "Uw rechten",
      p: [
        "Toegang, verbetering of verwijdering vraagt u via info@staysutra.com.",
        "U kunt ook een klacht indienen bij de Comissão Nacional de Proteção de Dados, in Portugal.",
      ],
    },
  ]),
  pl: page("Prywatność", "Co staysutra przechowuje, po co, i jak poprosić o usunięcie.", [
    { h: "Kto odpowiada", p: [who, contact] },
    {
      h: "Co jest przechowywane",
      p: [
        "Nazwa domu, miasto, nazwa sieci, hasło, e-mail i, jeśli zamówienie zawiera tabliczkę, odbiorca, adres i telefon.",
        "Płatność przyjmuje Stripe. staysutra nie zapisuje numeru karty.",
      ],
    },
    {
      h: "Po co",
      p: [
        "Żeby napisać książkę i wiadomości, wydrukować tabliczkę i wysłać ją do mieszkania, oraz do faktury.",
        "Hasło sieci służy tylko do tego. Nie jest sprzedawane ani używane do niczego innego.",
      ],
    },
    {
      h: "Kto jeszcze to widzi",
      p: ["Stripe, do płatności. Gelato, do druku i wysyłki. Resend, do e-maila z zamówieniem. Netlify, który utrzymuje stronę."],
    },
    {
      h: "Jak długo",
      p: [
        "Dane domu, przez czas potrzebny do dostawy i obsługi reklamacji.",
        "Faktura i zapis płatności, przez okres wymagany przez prawo portugalskie.",
      ],
    },
    {
      h: "Twoje prawa",
      p: [
        "O dostęp, poprawienie lub usunięcie prosisz na info@staysutra.com.",
        "Możesz też złożyć skargę do Comissão Nacional de Proteção de Dados, w Portugalii.",
      ],
    },
  ]),
  fr: page("Confidentialité", "Ce que staysutra conserve, pourquoi, et comment demander l'effacement.", [
    { h: "Qui est responsable", p: [who, contact] },
    {
      h: "Ce qui est conservé",
      p: [
        "Le nom du logement, la ville, le nom du réseau, le mot de passe, l'e-mail et, si la commande comprend une plaque, le destinataire, l'adresse et le téléphone.",
        "Stripe encaisse le paiement. staysutra ne conserve pas le numéro de carte.",
      ],
    },
    {
      h: "Pourquoi",
      p: [
        "Pour écrire le livre et les messages, imprimer la plaque et l'envoyer au logement, et pour la facture.",
        "Le mot de passe du réseau ne sert qu'à cela. Il n'est pas vendu et n'est pas utilisé autrement.",
      ],
    },
    {
      h: "Qui d'autre le voit",
      p: ["Stripe, pour le paiement. Gelato, pour imprimer et envoyer. Resend, pour l'e-mail de la commande. Netlify, qui héberge le site."],
    },
    {
      h: "Combien de temps",
      p: [
        "Les données du logement, le temps de livrer la commande et de traiter une réclamation.",
        "La facture et le paiement, pendant le délai exigé par la loi portugaise.",
      ],
    },
    {
      h: "Vos droits",
      p: [
        "Vous pouvez demander l'accès, la rectification ou l'effacement à info@staysutra.com.",
        "Vous pouvez aussi vous adresser à la Comissão Nacional de Proteção de Dados, au Portugal.",
      ],
    },
  ]),
};

export const extraTerms: Partial<Record<Lang, Page>> = {
  de: page("Bedingungen", "Wer verkauft, was Sie kaufen, und was nach der Zahlung geschieht.", [
    { h: "Der Verkäufer", p: [who, contact] },
    {
      h: "Was verkauft wird",
      p: [
        "Das Buch und die Nachrichten sind Texte mit dem Namen Ihrer Wohnung. Sie kommen per E-Mail, wenn die Zahlung gemacht ist. Der Preis steht auf der Seite, in der Währung des Lieferlands.",
        "Die Platte ist 4 mm Acryl oder 10 mm Birken-Sperrholz, 20 mal 30 Zentimeter. Das Gästebuch ist ein A5 mit 48 Seiten. Der Versand geht nach Spanien, ins Vereinigte Königreich, nach Deutschland, Italien, in die Niederlande, nach Belgien, Polen oder Irland. Der Druckauftrag bleibt ein Entwurf, bis der Versand bestätigt wird.",
        "Es ist keine Anmeldung einer Ferienwohnung und keine Rechtsberatung.",
      ],
    },
    {
      h: "Preis und Zahlung",
      p: ["Die Preise enthalten die Steuer des Lieferlands. Euro, außer im Vereinigten Königreich (Pfund) und in Polen (Złoty). Die Zahlung läuft über Stripe."],
    },
    {
      h: "Widerruf",
      p: [
        "Buch, Nachrichten und Platte werden für eine bestimmte Wohnung gemacht. Wenn der Text schon geschickt wurde oder die Platte in den Druck ging, gibt es keine Rückgabe: es ist eine personalisierte Ware.",
        "Wenn die Platte noch ein Entwurf ist und nicht in den Druck ging, schreiben Sie an info@staysutra.com und sie wird storniert.",
      ],
    },
    {
      h: "Recht",
      p: ["Es gilt portugiesisches Recht. Das nimmt Ihnen nicht die Rechte, die Sie als Verbraucher in der Europäischen Union haben. Kaufen Sie im Vereinigten Königreich, bleiben die britischen Verbraucherrechte."],
    },
  ]),
  it: page("Condizioni", "Chi vende, cosa si compra e cosa succede dopo il pagamento.", [
    { h: "Il venditore", p: [who, contact] },
    {
      h: "Cosa si vende",
      p: [
        "Il libro e i messaggi sono testi scritti con il nome della tua casa. Arrivano per email quando il pagamento è fatto. Il prezzo è quello della pagina, nella valuta del paese di spedizione.",
        "La targa è acrilico da 4 mm o compensato di betulla da 10 mm, 20 per 30 centimetri. Il libro degli ospiti è un A5 di 48 pagine. Si spedisce in Spagna, Regno Unito, Germania, Italia, Paesi Bassi, Belgio, Polonia o Irlanda. L'ordine di stampa resta una bozza finché la spedizione non è confermata.",
        "Non è una registrazione di casa vacanza e non è una consulenza legale.",
      ],
    },
    {
      h: "Prezzo e pagamento",
      p: ["I prezzi includono l'imposta del paese di spedizione. Euro, salvo il Regno Unito (sterlina) e la Polonia (złoty). Il pagamento passa da Stripe."],
    },
    {
      h: "Recesso",
      p: [
        "Libro, messaggi e targa sono fatti per una casa precisa. Quando il testo è già stato inviato, o la targa è andata in stampa, non si restituisce: è un bene personalizzato.",
        "Se la targa è ancora una bozza e non è stata mandata in stampa, scrivi a info@staysutra.com e si annulla.",
      ],
    },
    {
      h: "Legge",
      p: ["Si applica la legge portoghese. Questo non toglie i diritti che hai come consumatore nell'Unione europea. Se compri dal Regno Unito, restano i diritti dei consumatori britannici."],
    },
  ]),
  nl: page("Voorwaarden", "Wie verkoopt, wat u koopt, en wat er na de betaling gebeurt.", [
    { h: "De verkoper", p: [who, contact] },
    {
      h: "Wat er verkocht wordt",
      p: [
        "Het boek en de berichten zijn teksten met de naam van uw huis. Ze komen per e-mail als de betaling gedaan is. De prijs op de pagina is wat u betaalt, in de munt van het land van verzending.",
        "De plaat is 4 mm acryl of 10 mm berkentriplex, 20 bij 30 centimeter. Het gastenboek is een A5 van 48 pagina's. Verzending gaat naar Spanje, het Verenigd Koninkrijk, Duitsland, Italië, Nederland, België, Polen of Ierland. De drukorder blijft een concept tot de verzending bevestigd is.",
        "Het is geen registratie van een vakantiewoning en geen juridisch advies.",
      ],
    },
    {
      h: "Prijs en betaling",
      p: ["De prijzen zijn inclusief de belasting van het land van verzending. Euro, behalve het Verenigd Koninkrijk (pond) en Polen (złoty). De betaling loopt via Stripe."],
    },
    {
      h: "Herroeping",
      p: [
        "Boek, berichten en plaat worden voor één bepaald huis gemaakt. Als de tekst al verstuurd is, of de plaat al naar de druk ging, is terugsturen niet mogelijk: het is een gepersonaliseerd goed.",
        "Als de plaat nog een concept is en niet naar de druk ging, schrijft u naar info@staysutra.com en hij wordt geannuleerd.",
      ],
    },
    {
      h: "Recht",
      p: ["Portugees recht is van toepassing. Dat neemt de rechten niet weg die u als consument in de Europese Unie hebt. Koopt u vanuit het Verenigd Koninkrijk, dan blijven de Britse consumentenrechten gelden."],
    },
  ]),
  pl: page("Warunki", "Kto sprzedaje, co się kupuje i co dzieje się po płatności.", [
    { h: "Sprzedawca", p: [who, contact] },
    {
      h: "Co jest sprzedawane",
      p: [
        "Książka i wiadomości to teksty z nazwą domu. Przychodzą e-mailem, gdy płatność jest zrobiona. Cena na stronie jest ceną, w walucie kraju wysyłki.",
        "Tabliczka to akryl 4 mm albo sklejka brzozowa 10 mm, 20 na 30 centymetrów. Księga gości to A5, 48 stron. Wysyłka idzie do Hiszpanii, Wielkiej Brytanii, Niemiec, Włoch, Holandii, Belgii, Polski albo Irlandii. Zlecenie druku zostaje szkicem, aż wysyłka zostanie potwierdzona.",
        "To nie jest zgłoszenie najmu krótkoterminowego i nie jest poradą prawną.",
      ],
    },
    {
      h: "Cena i płatność",
      p: ["Ceny zawierają podatek kraju wysyłki. Euro, poza Wielką Brytanią (funt) i Polską (złoty). Płatność idzie przez Stripe."],
    },
    {
      h: "Odstąpienie",
      p: [
        "Książka, wiadomości i tabliczka powstają dla jednego domu. Gdy tekst już poszedł, albo tabliczka poszła do druku, zwrot nie przysługuje: to towar spersonalizowany.",
        "Jeśli tabliczka jest nadal szkicem i nie poszła do druku, napisz na info@staysutra.com i zamówienie jest anulowane.",
      ],
    },
    {
      h: "Prawo",
      p: ["Obowiązuje prawo portugalskie. Nie odbiera to praw, które masz jako konsument w Unii Europejskiej. Przy zakupie z Wielkiej Brytanii zostają brytyjskie prawa konsumenta."],
    },
  ]),
  fr: page("Conditions", "Qui vend, ce que vous achetez, et ce qui se passe après le paiement.", [
    { h: "Le vendeur", p: [who, contact] },
    {
      h: "Ce qui est vendu",
      p: [
        "Le livre et les messages sont des textes écrits avec le nom de votre logement. Ils arrivent par e-mail une fois le paiement fait. Le prix affiché est le prix, dans la monnaie du pays d'envoi.",
        "La plaque est en acrylique de 4 mm ou en contreplaqué de bouleau de 10 mm, 20 par 30 centimètres. Le livre d'or est un A5 de 48 pages. L'envoi va en Espagne, au Royaume-Uni, en Allemagne, en Italie, aux Pays-Bas, en Belgique, en Pologne ou en Irlande. La commande d'impression reste un brouillon jusqu'à confirmation de l'envoi.",
        "Ce n'est pas une déclaration de meublé de tourisme et ce n'est pas un conseil juridique.",
      ],
    },
    {
      h: "Prix et paiement",
      p: ["Les prix incluent la taxe du pays d'envoi. Euros, sauf au Royaume-Uni (livre) et en Pologne (zloty). Le paiement passe par Stripe."],
    },
    {
      h: "Rétractation",
      p: [
        "Le livre, les messages et la plaque sont faits pour un logement précis. Une fois le texte envoyé, ou la plaque partie à l'impression, il n'y a pas de retour : c'est un bien personnalisé.",
        "Si la plaque est encore un brouillon et n'est pas partie à l'impression, écrivez à info@staysutra.com et elle est annulée.",
      ],
    },
    {
      h: "Droit",
      p: ["Le droit portugais s'applique. Cela n'enlève pas les droits que vous avez comme consommateur dans l'Union européenne. Si vous achetez depuis le Royaume-Uni, vos droits de consommateur britanniques restent."],
    },
  ]),
};


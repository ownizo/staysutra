import type { PieceId } from "@/lib/catalog";

export type Lang = "es" | "en" | "de" | "it" | "nl" | "pl" | "fr";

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

const es: Dict = {
  mark: "staysutra",
  pieces: "Las piezas",
  cart: "Cesta",
  heroTitle: "La casa se explica sola.",
  heroLead: "El PDF. La placa, en acrílico o en madera, a la vivienda.",
  heroNote: "Para viviendas turísticas. No es un kit legal ni una licencia.",
  howTitle: "Cómo sale",
  steps: [
    { n: "01", t: "Eliges", d: "Una pieza, o las tres." },
    { n: "02", t: "Escribes la casa", d: "Nombre, red y ciudad. Nada más." },
    { n: "03", t: "Sale solo", d: "El PDF al correo. La placa, impresa, a la vivienda." },
  ],
  catalogue: "Las tres piezas",
  add: "Añadir",
  added: "En la cesta",
  view: "Ver",
  back: "Volver",
  includes: "Qué incluye",
  empty: "La cesta está vacía.",
  emptyLead: "El PDF o la placa. Una casa basta para empezar.",
  browse: "Ver las piezas",
  qty: "Cantidad",
  remove: "Quitar",
  subtotal: "Total",
  vat: "El impuesto va incluido. El envío es al país del pedido.",
  checkout: "Escribir la casa",
  continue: "Seguir mirando",
  orderTitle: "Los datos de la casa",
  orderLead: "El pago se hace en Stripe. El libro y los tres textos salen al correo cuando el pago está hecho. La placa y el libro de visitas, si los hay, se imprimen y se envían.",
  house: "Nombre de la casa",
  city: "Ciudad",
  wifi: "Nombre de la red",
  password: "Contraseña",
  email: "Correo",
  address: "Dirección de la vivienda",
  addressHint: "Calle y número. Solo si el pedido lleva una placa.",
  recipient: "Quien recibe",
  postcode: "Código postal",
  phone: "Teléfono",
  postcodeBad: "El código postal español tiene 5 cifras.",
  confirm: "Pagar",
  sending: "Pasando al pago",
  payWait: "Confirmando el pago",
  demo: "El cargo lo hace Stripe. Nada se envía antes de que el pago esté hecho.",
  required: "Hace falta este dato.",
  emailBad: "El correo no parece válido.",
  doneKicker: "Pedido",
  doneTitle: "La casa ya está escrita.",
  doneLead: "El libro está escrito. El correo sale cuando el pago está hecho. La placa y el libro de visitas, si los hay, van a la imprenta.",
  book: "El libro",
  messages: "Los mensajes",
  packNote: "La placa sale hacia",
  gelatoOk: "Pedido en la imprenta",
  gelatoBad: "La imprenta no aceptó el pedido",
  mailOk: "Correo enviado",
  mailBad: "El correo no salió",
  copy: "Copiar",
  copied: "Copiado",
  another: "Otro pedido",
  sampleHouse: "Casa Alto",
  sampleCity: "Málaga",
  sampleWifi: "CasaAlto",
  samplePass: "mar-2031",
  network: "La red",
  waste: "La basura",
  wasteBody: "Envases al contenedor amarillo. El resto, al gris. El vidrio, al verde.",
  departure: "La salida",
  departureBody: "Antes de las 11. Luces apagadas. Llaves sobre la mesa.",
  footer: "staysutra. Materiales de la casa, listos antes de que llegue el huésped.",
  guides: "Guías",
  privacy: "Privacidad",
  terms: "Condiciones",
  country: "País de envío",
  piece: {
    libro: {
      name: "El libro",
      kicker: "PDF · al momento",
      summary: "La guía de la casa. El huésped la abre en el móvil.",
      body: "Wi-Fi, normas, basura, electrodomésticos y la hora de salida. Se compone con el nombre de tu casa y llega como PDF. No vuelves a escribirlo en el chat.",
      not: "No es una plantilla vacía de Canva. Sale escrito. Los tres textos para el chat van con el pedido.",
    },
    acrilico: {
      name: "Acrílico",
      kicker: "20×30 cm · 4 mm",
      summary: "Una placa. La red, la salida y la basura, en la pared.",
      body: "Acrílico de 4 mm, vertical, 20 por 30 centímetros. Letra negra sobre claro, o letra crema sobre oscuro. Se envía a la vivienda.",
      not: "No es una hoja de papel. No incluye extintor ni nada que exija una norma.",
    },
    madera: {
      name: "Madera",
      kicker: "20×30 cm · abedul 10 mm",
      summary: "La misma placa, sobre contrachapado de abedul.",
      body: "Contraplacado de abedul, 20 por 30 centímetros, 10 mm. Con letra negra, el fondo es la madera. En la oscura, el fondo se imprime y la letra queda del color del abedul.",
      not: "El veteado cambia de una placa a otra. El texto no.",
    },
    visitas: {
      name: "Libro de visitas",
      kicker: "A5 · 48 páginas",
      summary: "La tapa con el nombre de la casa. Dentro, páginas para escribir.",
      body: "Wire-o, papel sin estucar para que el boli escriba. La tapa sigue la misma versión que la placa: letra negra o oscura. Las páginas de dentro se quedan claras.",
      not: "No es el libro en PDF. Este se queda en la mesa y se va llenando.",
    },
  },
  messageSet: [
    {
      title: "Llegada",
      body: (house, _wifi, _password) =>
        `Hola. Ya podéis entrar en ${house}. Las llaves están donde indicamos en la reserva. El libro de la casa está sobre la mesa: la red, la basura y la salida están ahí. Si algo no funciona, escribidnos. Buen descanso.`,
    },
    {
      title: "La red",
      body: (house, wifi, password) =>
        `La red de ${house} se llama ${wifi}. La contraseña es ${password}. También está en la placa, junto al libro.`,
    },
    {
      title: "Salida",
      body: (house, _wifi, _password) =>
        `Mañana la salida de ${house} es antes de las 11. Luces apagadas, ventanas cerradas y llaves sobre la mesa. Gracias por dejarla como la encontrasteis.`,
    },
  ],
};

const en: Dict = {
  mark: "staysutra",
  pieces: "The pieces",
  cart: "Basket",
  heroTitle: "The house explains itself.",
  heroLead: "The PDF. The plaque, acrylic or wood, to the flat.",
  heroNote: "For short-term rentals. Not a legal kit and not a licence.",
  howTitle: "How it leaves",
  steps: [
    { n: "01", t: "You choose", d: "One piece, or all three." },
    { n: "02", t: "You name the house", d: "Name, network and city. Nothing else." },
    { n: "03", t: "It goes out alone", d: "The PDF by email. The plaque, printed, to the flat." },
  ],
  catalogue: "The three pieces",
  add: "Add",
  added: "In the basket",
  view: "View",
  back: "Back",
  includes: "What's inside",
  empty: "The basket is empty.",
  emptyLead: "The PDF or the plaque. One house is enough to start.",
  browse: "See the pieces",
  qty: "Quantity",
  remove: "Remove",
  subtotal: "Total",
  vat: "Tax is included. Shipping is to the country on the order.",
  checkout: "Write the house",
  continue: "Keep looking",
  orderTitle: "The house details",
  orderLead: "Payment happens on Stripe. The book and the three texts go by email once it is paid. A plaque or a guest book, if there is one, is printed and sent.",
  house: "House name",
  city: "City",
  wifi: "Network name",
  password: "Password",
  email: "Email",
  address: "Address of the flat",
  addressHint: "Street and number. Only if the order includes a plaque.",
  recipient: "Who receives it",
  postcode: "Postcode",
  phone: "Phone",
  postcodeBad: "A Spanish postcode has 5 digits.",
  confirm: "Pay",
  sending: "Going to payment",
  payWait: "Confirming the payment",
  demo: "Stripe takes the payment. Nothing is sent before it is paid.",
  required: "This is needed.",
  emailBad: "That email doesn't look valid.",
  doneKicker: "Order",
  doneTitle: "The house is already written.",
  doneLead: "The book is written. The email goes out once it is paid. A plaque or a guest book, if there is one, goes to the printer.",
  book: "The book",
  messages: "The messages",
  packNote: "The plaque is addressed to",
  gelatoOk: "Order at the printer",
  gelatoBad: "The printer did not accept the order",
  mailOk: "Email sent",
  mailBad: "The email did not go out",
  copy: "Copy",
  copied: "Copied",
  another: "Another order",
  sampleHouse: "Casa Alto",
  sampleCity: "Málaga",
  sampleWifi: "CasaAlto",
  samplePass: "mar-2031",
  network: "The network",
  waste: "The bins",
  wasteBody: "Packaging in the yellow bin. The rest in the grey. Glass in the green.",
  departure: "Leaving",
  departureBody: "Before 11. Lights off. Keys on the table.",
  footer: "staysutra. House materials, ready before the guest arrives.",
  guides: "Guides",
  privacy: "Privacy",
  terms: "Terms",
  country: "Shipping country",
  piece: {
    libro: {
      name: "The book",
      kicker: "PDF · at once",
      summary: "The house guide. The guest opens it on their phone.",
      body: "Wi-Fi, rules, bins, appliances and checkout time. It is set with your house name and arrives as a PDF. You don't type it into the chat again.",
      not: "Not an empty Canva template. It arrives already written. The three chat texts come with the order.",
    },
    acrilico: {
      name: "Acrylic",
      kicker: "20×30 cm · 4 mm",
      summary: "One plaque. The network, checkout and the bins, on the wall.",
      body: "4 mm acrylic, vertical, 20 by 30 centimetres. Black letter on a light ground, or cream letter on dark. Sent to the flat.",
      not: "Not a sheet of paper. No fire extinguisher and nothing that needs a regulation.",
    },
    madera: {
      name: "Wood",
      kicker: "20×30 cm · 10 mm birch",
      summary: "The same plaque, on birch plywood.",
      body: "Birch plywood, 20 by 30 centimetres, 10 mm. With black letter, the ground is the wood. On the dark version, the ground is printed and the letter stays the colour of the birch.",
      not: "The grain changes from one plaque to the next. The text does not.",
    },
    visitas: {
      name: "Guest book",
      kicker: "A5 · 48 pages",
      summary: "The cover carries the house name. Inside, pages to write on.",
      body: "Wire-bound, uncoated paper so a pen works. The cover follows the same version as the plaque: black letter or dark. The inside pages stay light.",
      not: "Not the PDF book. This one stays on the table and fills up.",
    },
  },
  messageSet: [
    {
      title: "Arrival",
      body: (house) =>
        `Hello. You can come into ${house} now. The keys are where the booking said. The house book is on the table: the network, the bins and checkout are in it. If something fails, write to us. Rest well.`,
    },
    {
      title: "The network",
      body: (house, wifi, password) =>
        `The network at ${house} is called ${wifi}. The password is ${password}. It is also on the plaque, next to the book.`,
    },
    {
      title: "Checkout",
      body: (house) =>
        `Checkout at ${house} is before 11. Lights off, windows shut, keys on the table. Thank you for leaving it as you found it.`,
    },
  ],
};

import { de, fr, it, nl, pl } from "@/lib/i18n/dict-extra";

export const copy: Record<Lang, Dict> = { es, en, de, it, nl, pl, fr };

export type Copy = Dict;

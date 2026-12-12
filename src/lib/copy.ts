import type { PieceId } from "@/lib/catalog";

export type Lang = "es" | "en";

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
  piece: Record<PieceId, PieceCopy>;
  messageSet: { title: string; body: (house: string, wifi: string, password: string) => string }[];
};

const es: Dict = {
  mark: "Stay Sutra",
  pieces: "Las piezas",
  cart: "Cesta",
  heroTitle: "La casa se explica sola.",
  heroLead: "El libro, el pack y los mensajes. El huésped lee. Tú no vuelves a contarlo.",
  heroNote: "Para viviendas turísticas en España. No es un kit legal ni una licencia.",
  howTitle: "Cómo sale",
  steps: [
    { n: "01", t: "Eliges", d: "Una pieza, o las tres." },
    { n: "02", t: "Escribes la casa", d: "Nombre, red y ciudad. Nada más." },
    { n: "03", t: "Sale solo", d: "El PDF al correo. El pack, impreso, a la vivienda." },
  ],
  catalogue: "Las tres piezas",
  add: "Añadir",
  added: "En la cesta",
  view: "Ver",
  back: "Volver",
  includes: "Qué incluye",
  empty: "La cesta está vacía.",
  emptyLead: "El libro, el pack o los mensajes. Una casa basta para empezar.",
  browse: "Ver las piezas",
  qty: "Cantidad",
  remove: "Quitar",
  subtotal: "Total",
  vat: "IVA 23% incluido. El pack se envía dentro de España.",
  checkout: "Escribir la casa",
  continue: "Seguir mirando",
  orderTitle: "Los datos de la casa",
  orderLead: "El pago se hace en Stripe. El libro y los mensajes salen al correo cuando el pago está hecho. El pack, si lo hay, queda en borrador.",
  house: "Nombre de la casa",
  city: "Ciudad",
  wifi: "Nombre de la red",
  password: "Contraseña",
  email: "Correo",
  address: "Dirección de la vivienda",
  addressHint: "Calle y número. Solo si el pedido lleva el pack.",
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
  doneLead: "El libro está escrito. El correo sale si la clave de envío está puesta. El pack, si lo hay, es un borrador: no se imprime solo.",
  book: "El libro",
  messages: "Los mensajes",
  packNote: "El pack sale hacia",
  gelatoOk: "Borrador en la imprenta",
  gelatoBad: "La imprenta no aceptó el borrador",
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
  footer: "Stay Sutra. Materiales de la casa, listos antes de que llegue el huésped.",
  piece: {
    libro: {
      name: "El libro",
      kicker: "PDF · al momento",
      summary: "La guía de la casa. El huésped la abre en el móvil.",
      body: "Wi-Fi, normas, basura, electrodomésticos y la hora de salida. Se compone con el nombre de tu casa y llega como PDF. No vuelves a escribirlo en el chat.",
      not: "No es una plantilla vacía de Canva. Sale escrito.",
    },
    pack: {
      name: "El pack",
      kicker: "Impreso · España",
      summary: "Tarjeta de la red, normas y reciclaje. Llegan a la vivienda.",
      body: "Tres piezas de papel para dejar en la casa. Se imprimen y se envían a la dirección, dentro de España. Tú no las empaquetas ni vas a la copistería.",
      not: "No incluye extintor ni nada que exija una norma. Eso no se automatiza.",
    },
    mensajes: {
      name: "Los mensajes",
      kicker: "Texto · Airbnb y Booking",
      summary: "Llegada, contraseña y salida. Copiar y pegar.",
      body: "Tres textos listos, con el nombre de la casa y la red ya puestos. Uno para el mensaje de llegada, otro con la contraseña, otro para la salida.",
      not: "No entra en la cuenta de Airbnb. Tú pegas el texto. El resto ya está escrito.",
    },
    casa: {
      name: "La casa",
      kicker: "Las tres piezas",
      summary: "Libro, pack y mensajes. Un solo pedido.",
      body: "Todo lo que la casa necesita para explicarse: el PDF, las tres piezas impresas y los textos de las plataformas. Sale más barato que comprarlas sueltas.",
      not: "Sigue sin ser un alta de vivienda turística.",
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
        `La red de ${house} se llama ${wifi}. La contraseña es ${password}. También está en la tarjeta, junto al libro.`,
    },
    {
      title: "Salida",
      body: (house, _wifi, _password) =>
        `Mañana la salida de ${house} es antes de las 11. Luces apagadas, ventanas cerradas y llaves sobre la mesa. Gracias por dejarla como la encontrasteis.`,
    },
  ],
};

const en: Dict = {
  mark: "Stay Sutra",
  pieces: "The pieces",
  cart: "Basket",
  heroTitle: "The house explains itself.",
  heroLead: "The book, the pack and the messages. The guest reads. You don't explain it again.",
  heroNote: "For short-term rentals in Spain. Not a legal kit and not a licence.",
  howTitle: "How it leaves",
  steps: [
    { n: "01", t: "You choose", d: "One piece, or all three." },
    { n: "02", t: "You name the house", d: "Name, network and city. Nothing else." },
    { n: "03", t: "It goes out alone", d: "The PDF by email. The pack, printed, to the flat." },
  ],
  catalogue: "The three pieces",
  add: "Add",
  added: "In the basket",
  view: "View",
  back: "Back",
  includes: "What's inside",
  empty: "The basket is empty.",
  emptyLead: "The book, the pack or the messages. One house is enough to start.",
  browse: "See the pieces",
  qty: "Quantity",
  remove: "Remove",
  subtotal: "Total",
  vat: "23% VAT included. The pack ships within Spain.",
  checkout: "Write the house",
  continue: "Keep looking",
  orderTitle: "The house details",
  orderLead: "Payment happens on Stripe. The book and the messages go by email once it is paid. A pack, if there is one, stays as a draft.",
  house: "House name",
  city: "City",
  wifi: "Network name",
  password: "Password",
  email: "Email",
  address: "Address of the flat",
  addressHint: "Street and number. Only if the order includes the pack.",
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
  doneLead: "The book is written. Email goes out when the sending key is set. A pack, if there is one, is a draft: it does not print on its own.",
  book: "The book",
  messages: "The messages",
  packNote: "The pack is addressed to",
  gelatoOk: "Draft at the printer",
  gelatoBad: "The printer did not accept the draft",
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
  footer: "Stay Sutra. House materials, ready before the guest arrives.",
  piece: {
    libro: {
      name: "The book",
      kicker: "PDF · at once",
      summary: "The house guide. The guest opens it on their phone.",
      body: "Wi-Fi, rules, bins, appliances and checkout time. It is set with your house name and arrives as a PDF. You don't type it into the chat again.",
      not: "Not an empty Canva template. It arrives already written.",
    },
    pack: {
      name: "The pack",
      kicker: "Printed · Spain",
      summary: "Network card, rules and recycling. They arrive at the flat.",
      body: "Three pieces of paper to leave in the house. They are printed and sent to the address, inside Spain. You don't pack them or visit a print shop.",
      not: "No fire extinguisher and nothing that needs a regulation. That cannot be automated.",
    },
    mensajes: {
      name: "The messages",
      kicker: "Text · Airbnb and Booking",
      summary: "Arrival, password and checkout. Copy and paste.",
      body: "Three ready texts, with the house name and the network already in them. One for arrival, one with the password, one for checkout.",
      not: "It does not log into Airbnb. You paste the text. The writing is already done.",
    },
    casa: {
      name: "The whole house",
      kicker: "All three pieces",
      summary: "Book, pack and messages. One order.",
      body: "Everything the house needs in order to explain itself: the PDF, the three printed pieces and the platform texts. Less than buying them separately.",
      not: "Still not a tourist-licence filing.",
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
        `The network at ${house} is called ${wifi}. The password is ${password}. It is also on the card, next to the book.`,
    },
    {
      title: "Checkout",
      body: (house) =>
        `Checkout at ${house} is before 11. Lights off, windows shut, keys on the table. Thank you for leaving it as you found it.`,
    },
  ],
};

export const copy: Record<Lang, Dict> = { es, en };

export type Copy = Dict;

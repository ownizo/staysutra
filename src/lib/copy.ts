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
  mark: "staysutra",
  pieces: "Las piezas",
  cart: "Cesta",
  heroTitle: "La casa se explica sola.",
  heroLead: "El PDF a 9 €. La placa, en acrílico o en madera, a la vivienda.",
  heroNote: "Para viviendas turísticas en España. No es un kit legal ni una licencia.",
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
  emptyLead: "El PDF, la placa o los mensajes. Una casa basta para empezar.",
  browse: "Ver las piezas",
  qty: "Cantidad",
  remove: "Quitar",
  subtotal: "Total",
  vat: "IVA 23% incluido. La placa se envía dentro de España.",
  checkout: "Escribir la casa",
  continue: "Seguir mirando",
  orderTitle: "Los datos de la casa",
  orderLead: "El pago se hace en Stripe. El libro y los mensajes salen al correo cuando el pago está hecho. La placa, si la hay, queda en borrador.",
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
  doneLead: "El libro está escrito. El correo sale si la clave de envío está puesta. La placa, si la hay, es un borrador: no se imprime sola.",
  book: "El libro",
  messages: "Los mensajes",
  packNote: "La placa sale hacia",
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
  footer: "staysutra. Materiales de la casa, listos antes de que llegue el huésped.",
  piece: {
    libro: {
      name: "El libro",
      kicker: "PDF · al momento",
      summary: "La guía de la casa. El huésped la abre en el móvil.",
      body: "Wi-Fi, normas, basura, electrodomésticos y la hora de salida. Se compone con el nombre de tu casa y llega como PDF. No vuelves a escribirlo en el chat.",
      not: "No es una plantilla vacía de Canva. Sale escrito.",
    },
    acrilico: {
      name: "Acrílico",
      kicker: "20×30 cm · 4 mm · España",
      summary: "Una placa. La red, la salida y la basura, en la pared.",
      body: "Acrílico de 4 mm, vertical, 20 por 30 centímetros. Se imprime con el nombre de la casa y se envía a la vivienda, dentro de España. El PDF va aparte, a 9 €.",
      not: "No es una hoja de papel. No incluye extintor ni nada que exija una norma.",
    },
    madera: {
      name: "Madera",
      kicker: "20×30 cm · abedul 10 mm · España",
      summary: "La misma placa, sobre contrachapado de abedul.",
      body: "En la madera clara no se imprime el fondo: se ve el abedul. El texto va oscuro. 20 por 30 centímetros, 10 mm, a la vivienda.",
      not: "El veteado cambia de una placa a otra. El texto no.",
    },
    mensajes: {
      name: "Los mensajes",
      kicker: "Texto · Airbnb y Booking",
      summary: "Llegada, contraseña y salida. Copiar y pegar.",
      body: "Tres textos listos, con el nombre de la casa y la red ya puestos. Uno para el mensaje de llegada, otro con la contraseña, otro para la salida.",
      not: "No entra en la cuenta de Airbnb. Tú pegas el texto. El resto ya está escrito.",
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
  heroLead: "The PDF at €9. The plaque, acrylic or wood, to the flat.",
  heroNote: "For short-term rentals in Spain. Not a legal kit and not a licence.",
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
  emptyLead: "The PDF, the plaque or the messages. One house is enough to start.",
  browse: "See the pieces",
  qty: "Quantity",
  remove: "Remove",
  subtotal: "Total",
  vat: "23% VAT included. The plaque ships within Spain.",
  checkout: "Write the house",
  continue: "Keep looking",
  orderTitle: "The house details",
  orderLead: "Payment happens on Stripe. The book and the messages go by email once it is paid. A plaque, if there is one, stays as a draft.",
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
  doneLead: "The book is written. Email goes out when the sending key is set. A plaque, if there is one, is a draft: it does not print on its own.",
  book: "The book",
  messages: "The messages",
  packNote: "The plaque is addressed to",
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
  footer: "staysutra. House materials, ready before the guest arrives.",
  piece: {
    libro: {
      name: "The book",
      kicker: "PDF · at once",
      summary: "The house guide. The guest opens it on their phone.",
      body: "Wi-Fi, rules, bins, appliances and checkout time. It is set with your house name and arrives as a PDF. You don't type it into the chat again.",
      not: "Not an empty Canva template. It arrives already written.",
    },
    acrilico: {
      name: "Acrylic",
      kicker: "20×30 cm · 4 mm · Spain",
      summary: "One plaque. The network, checkout and the bins, on the wall.",
      body: "4 mm acrylic, vertical, 20 by 30 centimetres. It is printed with the house name and sent to the flat, inside Spain. The PDF is separate, at €9.",
      not: "Not a sheet of paper. No fire extinguisher and nothing that needs a regulation.",
    },
    madera: {
      name: "Wood",
      kicker: "20×30 cm · 10 mm birch · Spain",
      summary: "The same plaque, on birch plywood.",
      body: "On the pale wood the background is not printed: the birch shows. The text is dark. 20 by 30 centimetres, 10 mm, to the flat.",
      not: "The grain changes from one plaque to the next. The text does not.",
    },
    mensajes: {
      name: "The messages",
      kicker: "Text · Airbnb and Booking",
      summary: "Arrival, password and checkout. Copy and paste.",
      body: "Three ready texts, with the house name and the network already in them. One for arrival, one with the password, one for checkout.",
      not: "It does not log into Airbnb. You paste the text. The writing is already done.",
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

export const copy: Record<Lang, Dict> = { es, en };

export type Copy = Dict;

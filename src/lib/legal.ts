import type { Lang } from "@/lib/copy";
import { company } from "@/lib/company";
import { extraPrivacy, extraTerms } from "@/lib/i18n/legal-extra";

export type LegalBlock = { h: string; p: string[] };

const privacy: Partial<Record<Lang, { title: string; lead: string; blocks: LegalBlock[] }>> = {
  es: {
    title: "Privacidad",
    lead: "Qué datos guarda staysutra, para qué, y cómo pedir que se borren.",
    blocks: [
      {
        h: "Quién es el responsable",
        p: [
          `${company.name}, ${company.street}, ${company.postal}, ${company.country}.`,
          `Correo: ${company.email}. Teléfono: ${company.phone}.`,
        ],
      },
      {
        h: "Qué se guarda",
        p: [
          "El nombre de la casa, la ciudad, el nombre de la red, la contraseña, el correo y, si el pedido lleva una placa, el nombre de quien lo recibe, la dirección y el teléfono.",
          "El pago lo cobra Stripe. staysutra no guarda el número de la tarjeta.",
        ],
      },
      {
        h: "Para qué",
        p: [
          "Para escribir el libro y los mensajes, imprimir la placa y enviarla a la vivienda, y para la factura.",
          "La contraseña de la red solo sirve para eso. No se vende ni se usa para otra cosa.",
        ],
      },
      {
        h: "Quién más lo ve",
        p: [
          "Stripe, para el pago. Gelato, para imprimir y enviar la placa. Resend, para el correo del pedido. Netlify, que aloja el sitio.",
        ],
      },
      {
        h: "Cuánto tiempo",
        p: [
          "Los datos de la casa, el tiempo necesario para entregar el pedido y atender una reclamación.",
          "La factura y los datos de pago, el plazo que exige la ley portuguesa.",
        ],
      },
      {
        h: "Tus derechos",
        p: [
          "Puedes pedir acceso, rectificación o borrado escribiendo a info@staysutra.com.",
          "También puedes reclamar ante la Comissão Nacional de Proteção de Dados, en Portugal.",
        ],
      },
    ],
  },
  en: {
    title: "Privacy",
    lead: "What staysutra keeps, why, and how to ask for it to be deleted.",
    blocks: [
      {
        h: "Who is responsible",
        p: [
          `${company.name}, ${company.street}, ${company.postal}, ${company.country}.`,
          `Email: ${company.email}. Phone: ${company.phone}.`,
        ],
      },
      {
        h: "What is kept",
        p: [
          "The house name, the city, the network name, the password, the email and, if the order includes a plaque, the recipient, the address and the phone.",
          "Stripe takes the payment. staysutra does not store the card number.",
        ],
      },
      {
        h: "Why",
        p: [
          "To write the book and the messages, to print the plaque and send it to the flat, and for the invoice.",
          "The network password is only used for that. It is not sold and it is not used for anything else.",
        ],
      },
      {
        h: "Who else sees it",
        p: [
          "Stripe, for payment. Gelato, to print and ship the plaque. Resend, for the order email. Netlify, which hosts the site.",
        ],
      },
      {
        h: "How long",
        p: [
          "The house details, for as long as it takes to deliver the order and handle a complaint.",
          "The invoice and payment record, for the period Portuguese law requires.",
        ],
      },
      {
        h: "Your rights",
        p: [
          "You can ask for access, correction or deletion by writing to info@staysutra.com.",
          "You can also complain to the Comissão Nacional de Proteção de Dados, in Portugal.",
        ],
      },
    ],
  },
};

const terms: Partial<Record<Lang, { title: string; lead: string; blocks: LegalBlock[] }>> = {
  es: {
    title: "Condiciones",
    lead: "Quién vende, qué se compra y qué pasa después del pago.",
    blocks: [
      {
        h: "El vendedor",
        p: [
          `${company.name}, ${company.street}, ${company.postal}, ${company.country}.`,
          `Correo: ${company.email}. Teléfono: ${company.phone}.`,
        ],
      },
      {
        h: "Qué se vende",
        p: [
          "El libro y los mensajes son textos hechos con el nombre de tu casa. Llegan por correo cuando el pago está hecho. El PDF cuesta 9 €.",
          "La placa es de acrílico de 4 mm o de contrachapado de abedul de 10 mm, 20 por 30 centímetros. El libro de visitas es un A5 de 48 páginas. Se envían a España, Reino Unido, Alemania, Italia, Países Bajos, Bélgica, Polonia o Irlanda. El pedido de imprenta queda en borrador hasta que se confirma el envío.",
          "No es un alta de vivienda turística ni un asesoramiento legal.",
        ],
      },
      {
        h: "Precio y pago",
        p: [
          "Los precios incluyen el IVA del país de envío. En euros, salvo el Reino Unido (libra) y Polonia (esloti). El pago se hace en Stripe.",
        ],
      },
      {
        h: "Desistimiento",
        p: [
          "El libro, los mensajes y la placa se hacen para una casa concreta. Cuando el texto ya se ha enviado, o la placa ya ha pasado a impresión, no cabe devolverlo: es un bien personalizado.",
          "Si la placa sigue en borrador y aún no se ha mandado a imprimir, escribe a info@staysutra.com y se cancela.",
        ],
      },
      {
        h: "Ley",
        p: [
          "Se aplica la ley portuguesa. Esto no quita los derechos que tengas como consumidor en la Unión Europea.",
        ],
      },
    ],
  },
  en: {
    title: "Terms",
    lead: "Who sells, what you buy, and what happens after payment.",
    blocks: [
      {
        h: "The seller",
        p: [
          `${company.name}, ${company.street}, ${company.postal}, ${company.country}.`,
          `Email: ${company.email}. Phone: ${company.phone}.`,
        ],
      },
      {
        h: "What is sold",
        p: [
          "The book and the messages are texts written with your house name. They arrive by email once the payment is done. The price on the page is what you pay, in the currency of the shipping country.",
          "The plaque is 4 mm acrylic or 10 mm birch plywood, 20 by 30 centimetres. The guest book is an A5 of 48 pages. They ship to Spain, the United Kingdom, Germany, Italy, the Netherlands, Belgium, Poland or Ireland. The print order stays a draft until shipping is confirmed.",
          "It is not a tourist-dwelling registration and it is not legal advice.",
        ],
      },
      {
        h: "Price and payment",
        p: ["Prices include the VAT of the shipping country. Euros, except the United Kingdom (pounds) and Poland (zloty). Payment is taken by Stripe."],
      },
      {
        h: "Withdrawal",
        p: [
          "The book, the messages and the plaque are made for one specific house. Once the text has been sent, or the plaque has gone to print, it cannot be returned: it is a personalised good.",
          "If the plaque is still a draft and has not been sent to print, write to info@staysutra.com and it is cancelled.",
        ],
      },
      {
        h: "Law",
        p: [
          "Portuguese law applies. That does not remove the rights you have as a consumer in the European Union.",
        ],
      },
    ],
  },
};

export function legalPage(kind: "privacy" | "terms", lang: Lang) {
  const table = kind === "privacy" ? { ...privacy, ...extraPrivacy } : { ...terms, ...extraTerms };
  return table[lang] ?? table.en ?? table.es!;
}

import type { Lang } from "@/lib/copy";
import { company } from "@/lib/company";

export type LegalBlock = { h: string; p: string[] };

const privacy: Record<Lang, { title: string; lead: string; blocks: LegalBlock[] }> = {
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
          "El nombre de la casa, la ciudad, el nombre de la red, la contraseña, el correo y, si el pedido lleva el pack, el nombre de quien lo recibe, la dirección y el teléfono.",
          "El pago lo cobra Stripe. staysutra no guarda el número de la tarjeta.",
        ],
      },
      {
        h: "Para qué",
        p: [
          "Para escribir el libro y los mensajes, imprimir el pack y enviarlo a la vivienda, y para la factura.",
          "La contraseña de la red solo sirve para eso. No se vende ni se usa para otra cosa.",
        ],
      },
      {
        h: "Quién más lo ve",
        p: [
          "Stripe, para el pago. Gelato, para imprimir y enviar el pack dentro de España. Resend, para el correo del pedido. Netlify, que aloja el sitio.",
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
          "The house name, the city, the network name, the password, the email and, if the order includes the pack, the recipient, the address and the phone.",
          "Stripe takes the payment. staysutra does not store the card number.",
        ],
      },
      {
        h: "Why",
        p: [
          "To write the book and the messages, to print the pack and send it to the flat, and for the invoice.",
          "The network password is only used for that. It is not sold and it is not used for anything else.",
        ],
      },
      {
        h: "Who else sees it",
        p: [
          "Stripe, for payment. Gelato, to print and ship the pack inside Spain. Resend, for the order email. Netlify, which hosts the site.",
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

const terms: Record<Lang, { title: string; lead: string; blocks: LegalBlock[] }> = {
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
          "El libro y los mensajes son textos hechos con el nombre de tu casa. Llegan por correo cuando el pago está hecho.",
          "El pack son hojas impresas con esos mismos datos. Se envían a una dirección dentro de España. El pedido de imprenta queda en borrador hasta que se confirma el envío.",
          "No es un alta de vivienda turística ni un asesoramiento legal.",
        ],
      },
      {
        h: "Precio y pago",
        p: [
          "Los precios están en euros e incluyen el IVA del 23%. El pago se hace en Stripe.",
        ],
      },
      {
        h: "Desistimiento",
        p: [
          "El libro, los mensajes y el pack se hacen para una casa concreta. Cuando el texto ya se ha enviado, o la hoja ya ha pasado a impresión, no cabe devolverlo: es un bien personalizado.",
          "Si el pack sigue en borrador y aún no se ha mandado a imprimir, escribe a info@staysutra.com y se cancela.",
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
          "The book and the messages are texts written with your house name. They arrive by email once the payment is done.",
          "The pack is printed sheets with those same details. It ships to an address in Spain. The print order stays a draft until shipping is confirmed.",
          "It is not a tourist-dwelling registration and it is not legal advice.",
        ],
      },
      {
        h: "Price and payment",
        p: ["Prices are in euros and include 23% VAT. Payment is taken by Stripe."],
      },
      {
        h: "Withdrawal",
        p: [
          "The book, the messages and the pack are made for one specific house. Once the text has been sent, or the sheet has gone to print, it cannot be returned: it is a personalised good.",
          "If the pack is still a draft and has not been sent to print, write to info@staysutra.com and it is cancelled.",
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
  return kind === "privacy" ? privacy[lang] : terms[lang];
}

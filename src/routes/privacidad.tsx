import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/legal";

export const Route = createFileRoute("/privacidad")({
  head: () => ({
    meta: [
      { title: "Privacidad — staysutra" },
      {
        name: "description",
        content:
          "Qué datos guarda staysutra, de Ownizo Unipessoal Lda, y cómo pedir que se borren.",
      },
    ],
  }),
  component: () => <LegalPage kind="privacy" />,
});

import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/legal";

export const Route = createFileRoute("/condiciones")({
  head: () => ({
    meta: [
      { title: "Condiciones — staysutra" },
      {
        name: "description",
        content: "Condiciones de venta de staysutra. Ownizo Unipessoal Lda, Lisboa.",
      },
    ],
  }),
  component: () => <LegalPage kind="terms" />,
});

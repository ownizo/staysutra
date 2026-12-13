import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/legal";
import { legalPage } from "@/lib/legal";
import { alternateLinks, isLang } from "@/lib/markets";

export const Route = createFileRoute("/{-$lang}/privacidad")({
  head: ({ params }) => {
    const lang = isLang(params.lang) ? params.lang : "es";
    const page = legalPage("privacy", lang);
    return {
      meta: [
        { title: `${page.title} — staysutra` },
        { name: "description", content: page.lead },
      ],
      links: alternateLinks("/privacidad"),
    };
  },
  component: () => <LegalPage kind="privacy" />,
});

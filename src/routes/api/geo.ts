import { createFileRoute } from "@tanstack/react-router";
import { isCountry, marketByCountry } from "@/lib/markets";

function countryCode(request: Request) {
  const direct = request.headers.get("x-country") ?? request.headers.get("x-nf-country");
  if (direct && isCountry(direct.toUpperCase())) return direct.toUpperCase();
  const geo = request.headers.get("x-nf-geo");
  if (!geo) return null;
  try {
    const parsed = JSON.parse(geo) as { country?: { code?: string } | string };
    const code = typeof parsed.country === "string" ? parsed.country : parsed.country?.code;
    if (code && isCountry(code.toUpperCase())) return code.toUpperCase();
  } catch {
    if (isCountry(geo.toUpperCase())) return geo.toUpperCase();
  }
  return null;
}

export const Route = createFileRoute("/api/geo")({
  server: {
    handlers: {
      GET: async ({ request }: { request: Request }) => {
        const country = countryCode(request);
        if (!country) return Response.json({ country: null, lang: null });
        return Response.json({ country, lang: marketByCountry(country).lang });
      },
    },
  },
});

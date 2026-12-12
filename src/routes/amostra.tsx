import { createFileRoute } from "@tanstack/react-router";

const shots = [
  { src: "/amostra/libro-1.png", alt: "Capa del libro" },
  { src: "/amostra/libro-2.png", alt: "La red" },
  { src: "/amostra/libro-3.png", alt: "La salida" },
  { src: "/amostra/libro-4.png", alt: "La basura" },
  { src: "/amostra/red.png", alt: "Tarjeta de la red" },
  { src: "/amostra/salida.png", alt: "Tarjeta de la salida" },
  { src: "/amostra/basura.png", alt: "Tarjeta de la basura" },
];

export const Route = createFileRoute("/amostra")({
  component: Amostra,
});

function Amostra() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-10">
      <p className="font-serif text-3xl tracking-tight">Así llega a la casa</p>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-mute">
        Tres hojas A5. La red, la salida y la basura. El libro no se imprime: va en PDF.
      </p>
      <img
        src="/amostra/fisico.jpg"
        alt="Las tres hojas impresas sobre la mesa"
        className="mt-8 w-full"
      />
      <a className="mt-4 inline-block text-sm underline" href="/amostra/libro.pdf">
        Abrir el PDF
      </a>
      <div className="mt-8 grid gap-10">
        {shots.map((shot) => (
          <img key={shot.src} src={shot.src} alt={shot.alt} className="w-full border border-line" />
        ))}
      </div>
    </main>
  );
}

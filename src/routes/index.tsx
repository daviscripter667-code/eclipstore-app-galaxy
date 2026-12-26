import { createFileRoute } from "@tanstack/react-router";
import { Download, FolderArchive, Gauge, Sparkles } from "lucide-react";

import hero from "@/assets/eclipse-hero.jpg.asset.json";
import { Button } from "@/components/ui/button";
import { downloadUrl, titles } from "@/lib/site";

const title = "eclipStore — a loja de apps e jogos";
const description =
  "Baixe a eclipStore no iPhone ou Android: apps e jogos com barra de progresso no download e arquivos .zip extraídos sozinhos.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const features = [
  {
    icon: Gauge,
    title: "Você vê o download andar",
    text: "Uma barra mostra a porcentagem e quanto já chegou, do começo ao fim.",
  },
  {
    icon: FolderArchive,
    title: ".zip aberto sozinho",
    text: "Se o arquivo vier compactado, a eclipStore extrai tudo assim que termina de baixar.",
  },
  {
    icon: Sparkles,
    title: "Apps e jogos em um lugar",
    text: "Um catálogo só, no iPhone e no Android, que cresce a cada título novo.",
  },
];

function DownloadButton() {
  if (!downloadUrl) {
    return (
      <div className="flex flex-col items-center gap-3 sm:items-start">
        <Button variant="corona" size="hero" disabled>
          <Download aria-hidden />
          Baixar a eclipStore
        </Button>
        <p className="text-sm text-muted-foreground">Download disponível em breve.</p>
      </div>
    );
  }
  return (
    <Button asChild variant="corona" size="hero">
      <a href={downloadUrl}>
        <Download aria-hidden />
        Baixar a eclipStore
      </a>
    </Button>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="relative isolate overflow-hidden">
        <img
          src={hero.url}
          alt="Eclipse total do sol com a coroa dourada sobre um céu escuro"
          fetchPriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover object-right-top"
        />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-linear-to-b from-transparent to-background" />

        <div className="mx-auto flex min-h-[92vh] max-w-6xl flex-col px-6 pt-8 pb-20 sm:px-10">
          <p className="font-display text-xl font-extrabold tracking-tight">
            eclip<span className="text-primary">Store</span>
          </p>

          <div className="mt-auto flex max-w-2xl flex-col items-center text-center sm:items-start sm:text-left">
            <h1 className="font-display text-5xl leading-[1.02] font-extrabold tracking-tight text-balance sm:text-7xl">
              Apps e jogos, do download ao pronto.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground sm:text-xl">
              A eclipStore é uma loja para iPhone e Android que baixa, mostra o progresso e extrai os arquivos para
              você.
            </p>
            <div className="mt-10">
              <DownloadButton />
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 pb-24 sm:px-10">
        <section aria-labelledby="como-funciona" className="pt-12">
          <h2 id="como-funciona" className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            O que ela faz por você
          </h2>
          <ul className="mt-10 grid gap-10 sm:grid-cols-3">
            {features.map((feature) => (
              <li key={feature.title}>
                <feature.icon className="size-7 text-primary" aria-hidden />
                <h3 className="mt-4 text-xl font-semibold">{feature.title}</h3>
                <p className="mt-2 text-muted-foreground">{feature.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="na-loja" className="mt-24">
          <h2 id="na-loja" className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Na loja agora
          </h2>
          <ul className="mt-8 divide-y divide-border border-y border-border">
            {titles.map((item) => (
              <li key={item.name} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5 py-6">
                <span className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-card ring-1 ring-border">
                  <Sparkles className="size-7 text-primary" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="text-xl font-semibold">{item.name}</p>
                  <p className="text-muted-foreground">
                    {item.kind} · {item.blurb}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted-foreground">Novos apps e jogos aparecem aqui quando chegarem.</p>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-8 text-sm text-muted-foreground sm:px-10">
          eclipStore · loja de apps e jogos para iPhone e Android
        </div>
      </footer>
    </div>
  );
}

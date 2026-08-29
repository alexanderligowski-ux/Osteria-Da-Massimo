"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "../app/galerie/galerie.module.css";

type Language = "de" | "it";

type Poster = {
  src: string;
  title: string;
  de: { style: string; text: string; tags: string[] };
  it: { style: string; text: string; tags: string[] };
};

const posters: Poster[] = [
  {
    src: "/posters/07_grande_osteria.png",
    title: "Grande Osteria",
    de: {
      style: "Klassische narrative Illustration",
      text: "Die maximal erzählerische Richtung: warm, lebendig und voller italienischer Atmosphäre. Musik, Gastlichkeit und Osteria werden als ganze Szene inszeniert.",
      tags: ["warm", "narrativ", "klassisch"],
    },
    it: {
      style: "Illustrazione narrativa classica",
      text: "La direzione più narrativa: calda, viva e ricca di atmosfera italiana. Musica, ospitalità e osteria diventano una scena completa.",
      tags: ["calda", "narrativa", "classica"],
    },
  },
  {
    src: "/posters/06_la_notte.png",
    title: "La Notte",
    de: {
      style: "Historische Plakatgrafik",
      text: "Die klassische Osteria-Welt wird in eine stärker grafische Sprache übersetzt. Reduzierte Farben und sichtbare Druckästhetik geben dem Motiv Charakter.",
      tags: ["historisch", "grafisch", "atmosphärisch"],
    },
    it: {
      style: "Grafica storica da manifesto",
      text: "Il mondo classico dell’osteria viene tradotto in un linguaggio più grafico. Colori ridotti e texture di stampa danno carattere all’immagine.",
      tags: ["storica", "grafica", "atmosferica"],
    },
  },
  {
    src: "/posters/03_tricolore.png",
    title: "Tricolore",
    de: {
      style: "Typografisches Markenplakat",
      text: "Typografie und italienische Farbcodes übernehmen die Hauptrolle. Marco bleibt präsent, die Gestaltung wird direkter und klarer.",
      tags: ["direkt", "typografisch", "italienisch"],
    },
    it: {
      style: "Manifesto tipografico identitario",
      text: "Tipografia e codici cromatici italiani diventano protagonisti. Marco resta presente, mentre il linguaggio diventa più diretto e chiaro.",
      tags: ["diretta", "tipografica", "italiana"],
    },
  },
  {
    src: "/posters/05_milano_notturno.png",
    title: "Milano Notturno",
    de: {
      style: "Experimentelle Typografie & Fotografie",
      text: "Große Typografie trifft auf die nächtliche Fotografie von Marco. Die Richtung wirkt urban, selbstbewusst und zeitgenössisch, ohne die Osteria-Atmosphäre zu verlieren.",
      tags: ["urban", "markant", "nächtlich"],
    },
    it: {
      style: "Tipografia sperimentale & fotografia",
      text: "La grande tipografia incontra la fotografia notturna di Marco. La direzione è urbana, decisa e contemporanea, senza perdere l’atmosfera dell’osteria.",
      tags: ["urbana", "decisa", "notturna"],
    },
  },
  {
    src: "/posters/04_editoriale.png",
    title: "Editoriale",
    de: {
      style: "Editorialer Modernismus",
      text: "Viel Weißraum, eine schmale Typografie und Schwarzweißfotografie erzeugen eine ruhige, hochwertige Wirkung. Die modernste und formal reduzierteste fotografische Richtung.",
      tags: ["reduziert", "editorial", "präzise"],
    },
    it: {
      style: "Modernismo editoriale",
      text: "Molto spazio bianco, tipografia sottile e fotografia in bianco e nero creano un effetto calmo e raffinato. È la direzione fotografica più moderna e ridotta.",
      tags: ["ridotta", "editoriale", "precisa"],
    },
  },
  {
    src: "/posters/01_eleganza.png",
    title: "L’Eleganza Italiana",
    de: {
      style: "Fotografische Eleganz",
      text: "Mandoline, Wein und Gastlichkeit werden zu einem ruhigen Stillleben. Klassisch im Gefühl, aber durch Komposition und Fotografie klar zeitgemäß.",
      tags: ["elegant", "warm", "zeitlos"],
    },
    it: {
      style: "Eleganza fotografica",
      text: "Mandolino, vino e ospitalità diventano una natura morta calma. Classica nel sentimento, ma contemporanea nella composizione e nella fotografia.",
      tags: ["elegante", "calda", "senza tempo"],
    },
  },
  {
    src: "/posters/02_simbolo.png",
    title: "Vintage / Il Segno Italiano",
    de: {
      style: "Essentielle grafische Synthese",
      text: "Mandoline und Weinglas verschmelzen zu einem einzigen Zeichen. Die italienische Tradition steckt im Inhalt, die Moderne in der Form – die eigenständigste Markenidee der Serie.",
      tags: ["essentiell", "eigenständig", "memorabel"],
    },
    it: {
      style: "Sintesi grafica essenziale",
      text: "Mandolino e calice si fondono in un unico segno. La tradizione italiana vive nel contenuto, la modernità nella forma: l’idea di marca più distintiva della serie.",
      tags: ["essenziale", "distintiva", "memorabile"],
    },
  },
];

const ui = {
  de: {
    eyebrow: "Osteria da Massimo · Visual Directions 2026/27",
    heading: "Die Entwürfe",
    subheading: "Sieben Richtungen – von maximaler Erzählung bis zum verdichteten Zeichen.",
    previous: "Zurück",
    next: "Weiter",
    open: "Plakat groß öffnen",
    hint: "Pfeiltasten oder wischen",
    aria: "Plakat-Karussell",
  },
  it: {
    eyebrow: "Osteria da Massimo · Visual Directions 2026/27",
    heading: "Le proposte",
    subheading: "Sette direzioni – dal racconto massimale al segno essenziale.",
    previous: "Indietro",
    next: "Avanti",
    open: "Apri il manifesto",
    hint: "Frecce o swipe",
    aria: "Carosello dei manifesti",
  },
} as const;

export default function PosterGallery() {
  const [index, setIndex] = useState(0);
  const [language, setLanguage] = useState<Language>("de");
  const pointerStart = useRef<number | null>(null);

  const go = useCallback((direction: number) => {
    setIndex((current) => (current + direction + posters.length) % posters.length);
  }, []);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("osteria-language");
      if (saved === "de" || saved === "it") setLanguage(saved);
    } catch {}
  }, []);

  useEffect(() => {
    try { window.localStorage.setItem("osteria-language", language); } catch {}
  }, [language]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") go(-1);
      if (event.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  const current = posters[index];
  const copy = current[language];
  const t = ui[language];

  return (
    <main
      className={styles.page}
      aria-label={t.aria}
      onPointerDown={(event) => { pointerStart.current = event.clientX; }}
      onPointerUp={(event) => {
        if (pointerStart.current === null) return;
        const delta = event.clientX - pointerStart.current;
        pointerStart.current = null;
        if (Math.abs(delta) > 55) go(delta > 0 ? -1 : 1);
      }}
      onPointerCancel={() => { pointerStart.current = null; }}
    >
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>{t.eyebrow}</p>
          <h1>{t.heading}</h1>
          <p className={styles.subheading}>{t.subheading}</p>
        </div>

        <div className={styles.language} role="group" aria-label="Language / Sprache">
          <button type="button" aria-pressed={language === "de"} onClick={() => setLanguage("de")}>DE</button>
          <span aria-hidden="true">/</span>
          <button type="button" aria-pressed={language === "it"} onClick={() => setLanguage("it")}>IT</button>
        </div>
      </header>

      <section className={styles.stage}>
        <div className={styles.copy} aria-live="polite">
          <p className={styles.counter}>{String(index + 1).padStart(2, "0")} / {String(posters.length).padStart(2, "0")}</p>
          <p className={styles.styleName}>{copy.style}</p>
          <h2>{current.title}</h2>
          <p className={styles.description}>{copy.text}</p>

          <ul className={styles.tags} aria-label="Eigenschaften">
            {copy.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>

          <div className={styles.controls}>
            <button type="button" onClick={() => go(-1)} aria-label={t.previous}>
              <span aria-hidden="true">←</span><span>{t.previous}</span>
            </button>
            <button type="button" onClick={() => go(1)} aria-label={t.next}>
              <span>{t.next}</span><span aria-hidden="true">→</span>
            </button>
          </div>

          <p className={styles.hint}>{t.hint}</p>
        </div>

        <figure className={styles.posterFrame}>
          <a href={current.src} target="_blank" rel="noreferrer" aria-label={t.open}>
            <img
              key={current.src}
              src={current.src}
              alt={current.title}
              className={styles.poster}
              draggable={false}
            />
          </a>
        </figure>
      </section>

      <nav className={styles.rail} aria-label={t.aria}>
        {posters.map((poster, itemIndex) => (
          <button
            type="button"
            key={poster.src}
            className={itemIndex === index ? styles.activeThumb : styles.thumb}
            onClick={() => setIndex(itemIndex)}
            aria-label={poster.title}
            aria-current={itemIndex === index ? "true" : undefined}
          >
            <span>{String(itemIndex + 1).padStart(2, "0")}</span>
            <img src={poster.src} alt="" draggable={false} />
          </button>
        ))}
      </nav>
    </main>
  );
}

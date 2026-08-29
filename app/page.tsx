"use client";

import { useEffect, useState, type ReactNode } from "react";\nimport PosterGallery from "../components/PosterGallery";

type Language = "it" | "de";

const posters = [
  "/posters/01_eleganza.png",
  "/posters/02_simbolo.png",
  "/posters/03_tricolore.png",
  "/posters/04_editoriale.png",
  "/posters/05_milano_notturno.png",
  "/posters/06_la_notte.png",
  "/posters/07_grande_osteria.png",
] as const;

const copy = {
  it: {
    live: "Musica italiana dal vivo",
    date: "Ottobre 2026 — Maggio 2027",
    next: "Avanti",
    start: "Inizio",
    premiseLabel: "Il punto di partenza",
    premiseTitle: ["Due sensibilità.", "Una sola identità."],
    ulrike: {
      name: "Ulrike",
      wish: "Desidera un linguaggio moderno: chiaro, ridotto e contemporaneo.",
      pole: "Moderno",
    },
    massimo: {
      name: "Massimo",
      wish: "Cerca un’Italia più classica: calore, tradizione e atmosfera.",
      pole: "Classico",
    },
    premiseQuestion: "Come può una sola immagine parlare a entrambi?",
    pathLabel: "Il percorso creativo",
    pathTitle: ["Dal racconto massimale", "al segno essenziale."],
    pathBody:
      "Non abbiamo scelto subito tra classico e moderno. Abbiamo ridotto progressivamente: dalla scena illustrata, alla tipografia, fino a due sintesi capaci di tenere insieme entrambi i desideri.",
    maximal: "Massimale",
    essential: "Essenziale",
    styles: [
      {
        title: "Grande Osteria",
        style: "Illustrazione narrativa classica",
        text: "Una scena ricca di dettagli, luce, vino, musica e convivialità. È la risposta più vicina al desiderio di Massimo: un’Italia calda e immediatamente riconoscibile.",
        traits: ["calda", "narrativa", "decorativa"],
        position: "Il massimo del racconto",
      },
      {
        title: "La Notte",
        style: "Grafica storica da manifesto",
        text: "La scena viene tradotta in forme nette, una palette limitata e una texture di stampa. Mantiene il carattere classico, ma inizia già a ridurre il racconto.",
        traits: ["storica", "grafica", "atmosferica"],
        position: "Prima riduzione",
      },
      {
        title: "Tricolore",
        style: "Manifesto tipografico identitario",
        text: "La narrazione lascia spazio a lettere, proporzioni e colori italiani. Marco resta presente, mentre la composizione diventa più diretta e contemporanea.",
        traits: ["diretta", "tipografica", "italiana"],
        position: "Dalla scena alla tipografia",
      },
      {
        title: "Milano Notturno",
        style: "Tipografia sperimentale e fotografia",
        text: "Le lettere diventano architettura. Il giardino notturno conserva atmosfera e calore, ma il linguaggio è urbano, geometrico e decisamente moderno.",
        traits: ["urbana", "sperimentale", "notturna"],
        position: "La modernità entra in scena",
      },
      {
        title: "Editoriale",
        style: "Modernismo editoriale",
        text: "Griglia asimmetrica, fotografia in bianco e nero, campi di colore e molto spazio libero. La forma è rigorosa e vicina al desiderio di Ulrike.",
        traits: ["rigorosa", "editoriale", "precisa"],
        position: "Riduzione strutturale",
      },
      {
        title: "L’Eleganza Italiana",
        style: "Eleganza fotografica",
        text: "Una natura morta gastronomica fatta di mandolino, vino, luce e ospitalità. Classico nel sentimento, contemporaneo nella calma e nella composizione.",
        traits: ["calda", "elegante", "senza tempo"],
        position: "Finalista 01",
      },
      {
        title: "Vintage / Il Segno Italiano",
        style: "Sintesi grafica essenziale",
        text: "Mandolino e calice diventano un solo simbolo. La tradizione vive nel contenuto, la modernità nella forma: la risposta più chiara ai desideri di Ulrike e Massimo.",
        traits: ["essenziale", "distintiva", "memorabile"],
        position: "Finalista 02 · La nostra scelta",
      },
    ],
    finalistsLabel: "Le due sintesi finali",
    finalistsTitle: "Due modi di unire classico e moderno.",
    finalistOne: "L’equilibrio attraverso atmosfera, fotografia e ospitalità.",
    finalistTwo: "L’equilibrio attraverso un simbolo unico, semplice e riconoscibile.",
    recommendationLabel: "La nostra raccomandazione",
    recommendationTitle: "Vintage / Il Segno Italiano",
    recommendationClaim: "Classico nel contenuto. Moderno nella forma.",
    reasons: [
      ["Parla a entrambi", "Mandolino, vino e calore per Massimo. Riduzione, chiarezza e precisione per Ulrike."],
      ["È italiana senza folklore", "I codici italiani sono immediati, ma non diventano una scena nostalgica o un cliché."],
      ["È distintiva", "Un solo segno si riconosce da lontano, in piccolo e anche senza una grande fotografia."],
      ["Può diventare identità", "Non è soltanto un manifesto: può vivere come serie, social, story e segno nel locale."],
    ],
    recommendationEnd: "Non scegliamo un compromesso tra due gusti. Scegliamo il segno che li contiene entrambi.",
    systemLabel: "Il potenziale",
    systemTitle: ["Un segno.", "Molte applicazioni."],
    systemBody: "La forza della direzione Vintage è la capacità di restare riconoscibile in ogni formato senza dover inventare ogni volta una nuova immagine.",
    applications: ["Manifesto", "Social", "Story", "Nel locale", "Serie"],
    finale: ["Otto serate.", "Un’Osteria.", "Un segno."],
    navLabels: [
      "Titolo", "Punto di partenza", "Percorso creativo", "Grande Osteria", "La Notte", "Tricolore",
      "Milano Notturno", "Editoriale", "L’Eleganza Italiana", "Il Segno Italiano", "Due finalisti",
      "Raccomandazione", "Il sistema", "Finale",
    ],
    posterAlts: [
      "Manifesto L’Eleganza Italiana con mandolino, calice di vino e ritratto di Marco",
      "Manifesto Vintage con mandolino e calice fusi in un unico segno grafico",
      "Manifesto orizzontale Tricolore con Marco e tipografia italiana",
      "Manifesto Editoriale con ritratto in bianco e nero di Marco",
      "Manifesto Milano Notturno con tipografia geometrica e Marco nel giardino serale",
      "Manifesto illustrato La Notte in stile stampa storica",
      "Manifesto illustrato Grande Osteria con Marco in primo piano",
    ],
  },
  de: {
    live: "Italienische Live-Musik",
    date: "Oktober 2026 — Mai 2027",
    next: "Weiter",
    start: "Anfang",
    premiseLabel: "Der Ausgangspunkt",
    premiseTitle: ["Zwei Vorstellungen.", "Eine gemeinsame Identität."],
    ulrike: {
      name: "Ulrike",
      wish: "Wünscht sich eine moderne Sprache: klar, reduziert und zeitgemäß.",
      pole: "Modern",
    },
    massimo: {
      name: "Massimo",
      wish: "Sucht ein klassischeres Italien: Wärme, Tradition und Atmosphäre.",
      pole: "Klassisch",
    },
    premiseQuestion: "Wie kann ein einziges Bild beide erreichen?",
    pathLabel: "Der gestalterische Weg",
    pathTitle: ["Von maximaler Erzählung", "zum verdichteten Zeichen."],
    pathBody:
      "Wir haben uns nicht sofort zwischen klassisch und modern entschieden. Stattdessen wurde die Gestaltung schrittweise reduziert: von der illustrierten Szene über Typografie bis zu zwei Synthesen, die beide Wünsche miteinander verbinden.",
    maximal: "Maximal",
    essential: "Essentiell",
    styles: [
      {
        title: "Grande Osteria",
        style: "Klassische narrative Illustration",
        text: "Eine detailreiche Szene aus Licht, Wein, Musik und Geselligkeit. Sie liegt Massimos Vorstellung am nächsten: ein warmes, unmittelbar erkennbares Italien.",
        traits: ["warm", "erzählerisch", "dekorativ"],
        position: "Das Maximum der Erzählung",
      },
      {
        title: "La Notte",
        style: "Historische Plakatgrafik",
        text: "Die Szene wird in klare Formen, eine begrenzte Farbpalette und sichtbare Drucktextur übersetzt. Der klassische Charakter bleibt, die Erzählung wird bereits reduziert.",
        traits: ["historisch", "grafisch", "atmosphärisch"],
        position: "Erste Reduktion",
      },
      {
        title: "Tricolore",
        style: "Typografisches Markenplakat",
        text: "Die Erzählung weicht Buchstaben, Proportionen und italienischen Farben. Marco bleibt präsent, während die Komposition direkter und zeitgemäßer wird.",
        traits: ["direkt", "typografisch", "italienisch"],
        position: "Von der Szene zur Typografie",
      },
      {
        title: "Milano Notturno",
        style: "Experimentelle Typografie und Fotografie",
        text: "Die Buchstaben werden zur Architektur. Der nächtliche Biergarten bewahrt Atmosphäre und Wärme, die Sprache ist jedoch urban, geometrisch und deutlich modern.",
        traits: ["urban", "experimentell", "nächtlich"],
        position: "Die Moderne tritt auf",
      },
      {
        title: "Editoriale",
        style: "Editorialer Modernismus",
        text: "Asymmetrisches Raster, Schwarzweißfotografie, Farbflächen und viel Freiraum. Die Form ist streng und kommt Ulrikes Vorstellung besonders nahe.",
        traits: ["streng", "editorial", "präzise"],
        position: "Strukturelle Reduktion",
      },
      {
        title: "L’Eleganza Italiana",
        style: "Fotografische Eleganz",
        text: "Ein gastronomisches Stillleben aus Mandoline, Wein, Licht und Gastlichkeit. Klassisch im Gefühl, zeitgemäß in Ruhe und Komposition.",
        traits: ["warm", "elegant", "zeitlos"],
        position: "Finalist 01",
      },
      {
        title: "Vintage / Il Segno Italiano",
        style: "Essentielle grafische Synthese",
        text: "Mandoline und Weinglas werden zu einem einzigen Symbol. Die Tradition lebt im Inhalt, die Moderne in der Form – die klarste Antwort auf die Wünsche von Ulrike und Massimo.",
        traits: ["essentiell", "eigenständig", "einprägsam"],
        position: "Finalist 02 · Unsere Empfehlung",
      },
    ],
    finalistsLabel: "Die beiden finalen Synthesen",
    finalistsTitle: "Zwei Wege, Klassik und Moderne zu verbinden.",
    finalistOne: "Die Balance durch Atmosphäre, Fotografie und Gastlichkeit.",
    finalistTwo: "Die Balance durch ein einziges, einfaches und wiedererkennbares Zeichen.",
    recommendationLabel: "Unsere Empfehlung",
    recommendationTitle: "Vintage / Il Segno Italiano",
    recommendationClaim: "Klassisch im Inhalt. Modern in der Form.",
    reasons: [
      ["Spricht beide an", "Mandoline, Wein und Wärme für Massimo. Reduktion, Klarheit und Präzision für Ulrike."],
      ["Italienisch ohne Folklore", "Die italienischen Codes sind unmittelbar, werden aber weder zur nostalgischen Szene noch zum Klischee."],
      ["Eigenständig", "Ein einziges Zeichen funktioniert aus der Entfernung, im kleinen Format und ohne große Fotografie."],
      ["Wird zur Identität", "Es ist nicht nur ein Plakat, sondern kann als Serie, Social, Story und Zeichen in der Osteria leben."],
    ],
    recommendationEnd: "Wir wählen keinen Kompromiss zwischen zwei Geschmäckern. Wir wählen das Zeichen, das beide in sich trägt.",
    systemLabel: "Das Potenzial",
    systemTitle: ["Ein Zeichen.", "Viele Anwendungen."],
    systemBody: "Die Stärke der Vintage-Richtung liegt darin, in jedem Format wiedererkennbar zu bleiben, ohne für jede Anwendung ein neues Bild erfinden zu müssen.",
    applications: ["Plakat", "Social", "Story", "In der Osteria", "Serie"],
    finale: ["Acht Abende.", "Eine Osteria.", "Ein Zeichen."],
    navLabels: [
      "Titel", "Ausgangspunkt", "Gestalterischer Weg", "Grande Osteria", "La Notte", "Tricolore",
      "Milano Notturno", "Editoriale", "L’Eleganza Italiana", "Il Segno Italiano", "Zwei Finalisten",
      "Empfehlung", "Das System", "Finale",
    ],
    posterAlts: [
      "Plakat L’Eleganza Italiana mit Mandoline, Weinglas und Porträt von Marco",
      "Vintage-Plakat mit Mandoline und Weinglas als gemeinsames grafisches Zeichen",
      "Horizontales Tricolore-Plakat mit Marco und italienischer Typografie",
      "Editoriales Plakat mit Schwarzweißporträt von Marco",
      "Plakat Milano Notturno mit geometrischer Typografie und Marco im abendlichen Biergarten",
      "Illustriertes Plakat La Notte in historischer Druckästhetik",
      "Illustriertes Plakat Grande Osteria mit Marco im Vordergrund",
    ],
  },
} as const;

const stylePosters = [6, 5, 2, 4, 3, 0, 1] as const;
const styleTones = ["rust", "night", "paper", "ink", "paper", "green", "warm"] as const;
const totalSlides = 14;

function Poster({ index, alt, eager = false }: { index: number; alt: string; eager?: boolean }) {
  return <img className="poster" src={posters[index]} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" draggable={false} />;
}

function Slide({ index, label, className = "", children }: { index: number; label: string; className?: string; children: ReactNode }) {
  return (
    <section id={`slide-${index + 1}`} className={`slide ${className} ${index === 0 ? "is-seen" : ""}`} data-slide={index} data-label={label}>
      <div className="slide-shell">{children}</div>
    </section>
  );
}

function SlideHeader({ count, label }: { count: string; label: string }) {
  return <div className="slide-header"><span>{count}</span><span>{label}</span></div>;
}

export default function Home() {
  const [language, setLanguage] = useState<Language>("it");
  const [activeSlide, setActiveSlide] = useState(0);
  const [galleryMode, setGalleryMode] = useState(false);
  const c = copy[language];

  useEffect(() => {
    try {
      setGalleryMode(new URLSearchParams(window.location.search).get("view") === "galerie");
    } catch {}
  }, []);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("osteria-language");
      if (saved === "it" || saved === "de") setLanguage(saved);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    try { window.localStorage.setItem("osteria-language", language); } catch {}
  }, [language]);

  useEffect(() => {
    const slides = Array.from(document.querySelectorAll<HTMLElement>("[data-slide]"));
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) {
        const index = Number((visible.target as HTMLElement).dataset.slide ?? 0);
        setActiveSlide(index);
        visible.target.classList.add("is-seen");
      }
    }, { threshold: [0.38, 0.58, 0.78] });
    slides.forEach((slide) => observer.observe(slide));
    return () => observer.disconnect();
  }, []);

  if (galleryMode) return <PosterGallery />;\n\n  const activeLabel = c.navLabels[activeSlide] ?? c.navLabels[0];
  const number = String(activeSlide + 1).padStart(2, "0");
  const atEnd = activeSlide === totalSlides - 1;
  const move = () => {
    const slides = Array.from(document.querySelectorAll<HTMLElement>("[data-slide]"));
    const nearest = slides.reduce((closest, slide, index) => {
      const distance = Math.abs(slide.getBoundingClientRect().top);
      return distance < closest.distance ? { index, distance } : closest;
    }, { index: 0, distance: Number.POSITIVE_INFINITY });
    const target = nearest.index === slides.length - 1 ? slides[0] : slides[nearest.index + 1];
    target?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  };

  return (
    <main className="deck">
      <header className="top-chrome">
        <span>Osteria da Massimo</span>
        <span>Visual Directions&nbsp;&nbsp;2026 / 27</span>
        <div className="language-switch" role="group" aria-label="Language / Sprache">
          <button type="button" aria-pressed={language === "it"} onClick={() => setLanguage("it")}>IT</button>
          <span aria-hidden="true">/</span>
          <button type="button" aria-pressed={language === "de"} onClick={() => setLanguage("de")}>DE</button>
        </div>
      </header>

      <nav className="deck-nav" aria-label={language === "it" ? "Navigazione della presentazione" : "Präsentationsnavigation"}>
        <div className="nav-count"><span>{number}</span><span>/ {totalSlides}</span></div>
        <button className="next-slide" type="button" onClick={move} aria-label={atEnd ? c.start : c.next}>
          <span>{atEnd ? c.start : c.next}</span><span className="nav-arrow" aria-hidden="true">{atEnd ? "↑" : "↓"}</span>
        </button>
        <div className="nav-context" aria-live="polite"><span>{activeLabel}</span></div>
      </nav>

      <Slide index={0} label={c.navLabels[0]} className="title-slide tone-paper">
        <div className="title-layout slide-content">
          <p className="kicker">{c.live}</p>
          <h1><span>Osteria</span><span>da Massimo</span></h1>
          <div className="title-meta"><span>{c.date}</span><span>Visual Directions&nbsp;&nbsp;2026 / 27</span></div>
        </div>
      </Slide>

      <Slide index={1} label={c.navLabels[1]} className="premise-slide tone-ink">
        <div className="slide-content">
          <SlideHeader count="01" label={c.premiseLabel} />
          <h2 className="premise-title">{c.premiseTitle.map((line) => <span key={line}>{line}</span>)}</h2>
          <div className="two-voices">
            <article><strong>{c.ulrike.name}</strong><em>{c.ulrike.pole}</em><p>{c.ulrike.wish}</p></article>
            <span className="voice-arrow" aria-hidden="true">↔</span>
            <article><strong>{c.massimo.name}</strong><em>{c.massimo.pole}</em><p>{c.massimo.wish}</p></article>
          </div>
          <p className="premise-question serif">{c.premiseQuestion}</p>
        </div>
      </Slide>

      <Slide index={2} label={c.navLabels[2]} className="path-slide tone-paper">
        <div className="slide-content">
          <SlideHeader count="02" label={c.pathLabel} />
          <div className="path-grid">
            <h2>{c.pathTitle.map((line) => <span key={line}>{line}</span>)}</h2>
            <p>{c.pathBody}</p>
          </div>
          <div className="reduction-scale" aria-label={`${c.maximal} — ${c.essential}`}>
            <span>{c.maximal}</span><div><i /></div><span>{c.essential}</span>
          </div>
        </div>
      </Slide>

      {c.styles.map((style, styleIndex) => {
        const slideIndex = styleIndex + 3;
        const posterIndex = stylePosters[styleIndex];
        const isLandscape = posterIndex === 2;
        return (
          <Slide key={style.title} index={slideIndex} label={c.navLabels[slideIndex]} className={`poster-slide tone-${styleTones[styleIndex]} ${isLandscape ? "landscape-poster" : "portrait-poster"}`}>
            <div className="poster-layout slide-content">
              <div className="poster-copy">
                <SlideHeader count={`${String(styleIndex + 1).padStart(2, "0")} / 07`} label={style.position} />
                <p className="style-name">{style.style}</p>
                <h2>{style.title}</h2>
                <p className="style-explanation">{style.text}</p>
                <p className="style-traits">{style.traits.join(" · ")}</p>
                <div className="mini-scale" aria-hidden="true"><span>{c.maximal}</span><div><i style={{ left: `${(styleIndex / 6) * 100}%` }} /></div><span>{c.essential}</span></div>
              </div>
              <figure className="poster-stage"><Poster index={posterIndex} alt={c.posterAlts[posterIndex]} eager={styleIndex === 0} /></figure>
            </div>
          </Slide>
        );
      })}

      <Slide index={10} label={c.navLabels[10]} className="finalists-slide tone-paper">
        <div className="slide-content finalists-content">
          <SlideHeader count="10" label={c.finalistsLabel} />
          <h2>{c.finalistsTitle}</h2>
          <div className="finalist-pair">
            <figure><Poster index={0} alt={c.posterAlts[0]} /><figcaption><strong>L’Eleganza Italiana</strong><span>{c.finalistOne}</span></figcaption></figure>
            <figure className="chosen"><Poster index={1} alt={c.posterAlts[1]} /><figcaption><strong>Vintage / Il Segno Italiano</strong><span>{c.finalistTwo}</span></figcaption></figure>
          </div>
        </div>
      </Slide>

      <Slide index={11} label={c.navLabels[11]} className="recommendation-slide tone-warm">
        <div className="slide-content recommendation-layout">
          <div className="recommendation-copy">
            <SlideHeader count="11" label={c.recommendationLabel} />
            <h2>{c.recommendationTitle}</h2>
            <p className="recommendation-claim serif">{c.recommendationClaim}</p>
            <div className="reason-list">
              {c.reasons.map(([title, text], index) => <article key={title}><span>0{index + 1}</span><div><strong>{title}</strong><p>{text}</p></div></article>)}
            </div>
            <p className="recommendation-end">{c.recommendationEnd}</p>
          </div>
          <figure className="recommendation-poster"><Poster index={1} alt={c.posterAlts[1]} /></figure>
        </div>
      </Slide>

      <Slide index={12} label={c.navLabels[12]} className="system-slide tone-green">
        <div className="slide-content system-layout">
          <div>
            <SlideHeader count="12" label={c.systemLabel} />
            <h2>{c.systemTitle.map((line) => <span key={line}>{line}</span>)}</h2>
            <p className="system-body">{c.systemBody}</p>
          </div>
          <div className="application-list">
            {c.applications.map((item, index) => <div key={item}><span>0{index + 1}</span><strong>{item}</strong><span aria-hidden="true">↗</span></div>)}
          </div>
        </div>
      </Slide>

      <Slide index={13} label={c.navLabels[13]} className="finale-slide tone-paper">
        <div className="slide-content finale-content">
          <SlideHeader count="13" label="Finale" />
          <div className="finale-statement serif">{c.finale.map((line) => <p key={line}>{line}</p>)}</div>
          <div className="finale-meta"><p>La vita è bella.</p><p>Osteria da Massimo&nbsp;&nbsp;×&nbsp;&nbsp;Marco Mandolino Man</p><p>{c.date}</p></div>
        </div>
      </Slide>

    </main>
  );
}

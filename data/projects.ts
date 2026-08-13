export type Stat = {
  value: string;
  label: { it: string; en: string };
};

export type Project = {
  id: string;
  kind: "software" | "hardware";
  status: { it: string; en: string };
  title: { it: string; en: string };
  summary: { it: string; en: string };
  description: { it: string; en: string };
  highlights: { it: string[]; en: string[] };
  stats?: Stat[];
  tags: string[];
  images?: string[]; // percorsi in /public
  cta?: { label: { it: string; en: string }; href: string };
  repo?: string;
};

// Puoi aggiungere/rimuovere elementi da questo array liberamente:
// ogni oggetto qui dentro diventa automaticamente una sezione "case study"
// nella pagina "Progetti".
export const projects: Project[] = [
  {
    id: "suite-sicurezza-8108",
    kind: "software",
    status: { it: "Beta pubblica", en: "Public beta" },
    title: { it: "Suite Sicurezza 81/08", en: "Suite Sicurezza 81/08" },
    summary: {
      it: "Piattaforma web che genera bozze di documenti di sicurezza per i cantieri, in pochi minuti invece che da un modello vuoto.",
      en: "Web platform that generates draft construction-site safety documents in minutes instead of starting from a blank template.",
    },
    description: {
      it: "Sto costruendo una suite web pensata per imprese, coordinatori per la sicurezza (CSP/CSE) e RSPP: si inseriscono i dati del cantiere e la piattaforma genera la bozza di partenza dei principali documenti richiesti dal D.Lgs. 81/08. Ogni documento resta una bozza da far verificare a un professionista abilitato prima dell'uso ufficiale — l'obiettivo non è sostituire il consulente, ma togliere il lavoro ripetitivo del partire da zero. È il progetto in cui unisco più direttamente la formazione da ingegnere informatico con la qualifica di Coordinatore Sicurezza Cantieri. È attualmente in beta pubblica: si può già provare, e sto raccogliendo feedback per le prossime funzionalità (PSS, registri, nomine...).",
      en: "I'm building a web suite for contractors, safety coordinators (CSP/CSE) and safety managers (RSPP): you enter the site data and the platform generates a starting draft of the main documents required under Italian regulation D.Lgs. 81/08. Every document is still a draft to be checked by a qualified professional before official use — the goal isn't to replace the consultant, but to remove the repetitive work of starting from a blank page. It's the project where I most directly combine my computer engineering background with my Construction Site Safety Coordinator qualification. It's currently in public beta: you can already try it, and I'm collecting feedback for upcoming features (PSS, registers, appointments...).",
    },
    highlights: {
      it: [
        "Generatore POS — Piano Operativo di Sicurezza, per ogni impresa esecutrice",
        "Generatore PSC — Piano di Sicurezza e Coordinamento",
        "Generatore DVR — Documento di Valutazione dei Rischi",
        "Generatore PIMUS — montaggio, uso e smontaggio dei ponteggi",
        "Generatore DUVRI — rischi da interferenza con imprese esterne",
      ],
      en: [
        "POS generator — Operational Safety Plan, per executing company",
        "PSC generator — Safety and Coordination Plan",
        "DVR generator — Risk Assessment Document",
        "PIMUS generator — scaffolding assembly, use and dismantling plans",
        "DUVRI generator — interference risk with external contractors",
      ],
    },
    stats: [
      { value: "5", label: { it: "generatori di documenti", en: "document generators" } },
      { value: "81/08", label: { it: "riferimento normativo", en: "regulatory reference" } },
    ],
    tags: ["Beta pubblica", "D.Lgs. 81/08", "POS", "PSC", "DVR", "PIMUS", "DUVRI"],
    cta: {
      label: { it: "Prova la beta →", en: "Try the beta →" },
      href: "https://suitesicurezza8108.netlify.app/",
    },
  },
  {
    id: "tesi-centrale-betonaggio",
    kind: "hardware",
    status: {
      it: "Progetto completato — Tesi di Laurea",
      en: "Completed project — Bachelor's thesis",
    },
    title: {
      it: "Centrale di Betonaggio Automatizzata",
      en: "Automated Concrete Batching Plant",
    },
    description: {
      it: "Per la tesi ho progettato e costruito, da solo e in gran parte a mano, un impianto di betonaggio funzionante in scala 1:18. Non è stato solo un progetto software: prima ho tagliato e saldato la lamiera per tramogge e struttura portante, costruito i nastri trasportatori a terra e in quota, stampato in 3D i tappi su misura del silo di stoccaggio in PVC, e cablato da zero l'intero impianto elettrico (morsettiere, relè, pulsante di emergenza, sensori). Solo a struttura completata sono passato alla parte di automazione e controllo: un PLC Schneider Electric Zelio per la logica di dosaggio e caricamento automatico, e un sistema di supervisione SCADA con Vijeo Citect per monitorare in tempo reale livelli, peso, umidità, temperatura e allarmi. Alla fine ho anche raccolto e analizzato i dati di produzione simulata, confrontando il sistema automatizzato con il metodo tradizionale.",
      en: "For my thesis I designed and built, mostly by hand and on my own, a working 1:18 scale concrete batching plant. It wasn't just a software project: I first cut and welded the sheet metal for the hoppers and load-bearing structure, built the ground-level and elevated conveyor belts, 3D-printed custom caps for the PVC storage silo, and wired the entire electrical system from scratch (terminal blocks, relays, emergency button, sensors). Only once the structure was complete did I move on to automation and control: a Schneider Electric Zelio PLC for the dosing and automatic loading logic, and a Vijeo Citect SCADA supervision system to monitor levels, weight, humidity, temperature and alarms in real time. At the end I also collected and analyzed simulated production data, comparing the automated system against the traditional method.",
    },
    summary: {
      it: "Un impianto di betonaggio funzionante in scala 1:18: progettato, costruito e automatizzato da zero, dalla lamiera al PLC.",
      en: "A working 1:18 scale concrete batching plant: designed, built and automated from scratch, from sheet metal to PLC.",
    },
    highlights: {
      it: [
        "Struttura autoprogettata e costruita a mano: lamiera tagliata e saldata, tramogge, nastri trasportatori a terra e in quota",
        "Silo di stoccaggio in tubo PVC con tappi su misura realizzati con stampa 3D",
        "Impianto elettrico cablato da zero: morsettiere, relè, pulsante di emergenza, sensori",
        "Automazione con PLC Schneider Electric Zelio SR3B261BD (10 I/O digitali)",
        "Sensori di peso (cella di carico HX711), umidità (AM1001) e pressione (BMP280) per il controllo di processo",
        "Supervisione SCADA con Vijeo Citect: interfaccia HMI con livelli, ricette, storico operazioni e allarmi in tempo reale",
        "Analisi dati su cicli di produzione simulati: -40% di scarti medi rispetto al metodo tradizionale",
      ],
      en: [
        "Self-designed, hand-built structure: cut and welded sheet metal, hoppers, ground-level and elevated conveyor belts",
        "PVC pipe storage silo with custom 3D-printed caps",
        "Electrical system wired from scratch: terminal blocks, relays, emergency button, sensors",
        "Automation with a Schneider Electric Zelio PLC SR3B261BD (10 digital I/O)",
        "Weight (HX711 load cell), humidity (AM1001) and pressure (BMP280) sensors for process control",
        "SCADA supervision with Vijeo Citect: HMI interface with levels, recipes, operation history and real-time alarms",
        "Data analysis on simulated production cycles: -40% average waste vs. the traditional method",
      ],
    },
    stats: [
      { value: "1:18", label: { it: "scala del modello", en: "model scale" } },
      { value: "−40%", label: { it: "scarti medi ridotti", en: "average waste reduction" } },
      { value: "10", label: { it: "I/O digitali del PLC", en: "PLC digital I/O" } },
    ],
    tags: ["PLC Zelio", "Vijeo Citect (SCADA)", "Automazione Industriale", "Tesi di Laurea"],
    images: [
      "/projects/tesi-betonaggio-1.jpg",
      "/projects/tesi-betonaggio-2.jpg",
      "/projects/tesi-betonaggio-3.jpg",
    ],
  },
];

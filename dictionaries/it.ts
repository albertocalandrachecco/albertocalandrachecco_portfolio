const it = {
  meta: {
    title: "Alberto Calandra Checco — Portfolio",
    description:
      "Portfolio di Alberto Calandra Checco: progetti, competenze e contatti.",
  },
  nav: {
    about: "Chi sono",
    projects: "Progetti",
    contact: "Contatti",
    languageSwitch: "EN",
  },
  hero: {
    kicker: "Ciao, sono",
    name: "Alberto Calandra Checco",
    role: "Ingegnere Informatico | Coordinatore Sicurezza Cantieri (CSE/CSP)",
    tagline:
      "Laureato in Ingegneria Informatica, mi occupo di automazione industriale, sviluppo software e sicurezza nei cantieri temporanei e mobili.",
    ctaPrimary: "Guarda i progetti",
    ctaSecondary: "Contattami",
  },
  about: {
    title: "Chi sono",
    body: "Sono laureato in Ingegneria Informatica, con un percorso di studi incentrato su programmazione, basi di dati, ingegneria del software, reti di calcolatori e sistemi embedded. Accanto al percorso informatico, ho conseguito la qualifica di Coordinatore per la Sicurezza in fase di Progettazione ed Esecuzione dei lavori (CSP/CSE) nei cantieri temporanei e mobili, unendo competenze tecniche e attenzione alla sicurezza sul lavoro. Mi piace lavorare su progetti che uniscono automazione, software e problem solving concreto.",
    skillsTitle: "Competenze",
    skills: [
      "C / C++ / Java / Python",
      "SQL & Basi di Dati",
      "Ingegneria del Software",
      "Reti di Calcolatori",
      "Sistemi Embedded & Automazione Industriale",
      "PLC Zelio & Vijeo Citect",
      "CAD (AutoCAD, Catia, Fusion 360)",
      "Sicurezza Cantieri — CSE/CSP, PSC, POS",
      "MATLAB & LaTeX",
    ],
  },
  projects: {
    title: "Progetti",
    subtitle:
      "Quello a cui sto lavorando in questo momento: un prodotto software in beta e la sfida tecnica della mia tesi di laurea.",
    highlightsTitle: "Cosa include",
    viewProject: "Vedi il progetto",
    viewCode: "Codice sorgente",
  },
  contact: {
    title: "Contatti",
    subtitle:
      "Hai un progetto in mente o vuoi semplicemente scrivermi? Compila il modulo qui sotto.",
    directTitle: "Contatti diretti",
    emailLinkLabel: "Email",
    phoneLinkLabel: "Telefono",
    locationLabel: "Sede",
    nameLabel: "Nome",
    namePlaceholder: "Il tuo nome",
    emailLabel: "Email",
    emailPlaceholder: "la-tua-email@esempio.com",
    messageLabel: "Messaggio",
    messagePlaceholder: "Scrivi qui il tuo messaggio...",
    submit: "Invia messaggio",
    sending: "Invio in corso...",
    success: "Grazie! Il tuo messaggio è stato ricevuto.",
    error:
      "Qualcosa è andato storto. Riprova più tardi oppure scrivimi direttamente via email.",
    invalid: "Controlla i campi: nome, email e messaggio sono obbligatori.",
  },
  extras: {
    title: "Altri strumenti",
    subtitle:
      "Qualche altra cosa con cui mi piace lavorare, fuori dai due progetti principali.",
    items: [
      {
        icon: "printer",
        title: "Stampante 3D",
        badge: "Prototipazione",
        desc: "La uso per prototipare parti meccaniche e componenti su misura — ad esempio i tappi del silo di stoccaggio nella centrale di betonaggio della mia tesi. Se hai un pezzo da progettare e stampare, scrivimi pure.",
      },
      {
        icon: "drone",
        title: "Drone",
        badge: "Patentino pilota APR",
        desc: "Ho il patentino da pilota di droni (operazioni specifiche APR): lo uso per riprese aeree e sopralluoghi, un'aggiunta naturale al lavoro sui cantieri.",
      },
    ],
  },
  footer: {
    rights: "Tutti i diritti riservati.",
    builtWith: "Sito realizzato con Next.js.",
  },
};

export default it;
export type Dictionary = typeof it;

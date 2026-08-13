# Alberto Calandra Checco — Portfolio

Sito portfolio personale (IT/EN) costruito con Next.js, Tailwind CSS e un
database Postgres (via Prisma) per salvare i messaggi ricevuti dal form di
contatto.

Per la guida completa passo-passo (dominio, deploy, database) vedi il
documento "Guida sito Alberto Calandra Checco" fornito a parte.

## Sviluppo locale

```bash
npm install
cp .env.example .env   # poi inserisci la tua DATABASE_URL
npx prisma migrate dev --name init
npm run dev
```

Il sito sarà visibile su http://localhost:3000

## Struttura del progetto

```
app/                   pagine e route (Next.js App Router)
  page.tsx             homepage
  layout.tsx           layout globale
  api/contact/route.ts endpoint che salva i messaggi nel database
components/            componenti React (Header, Hero, Projects, form, ecc.)
data/projects.ts       elenco progetti mostrati in home — MODIFICA QUESTO FILE
dictionaries/          testi del sito in italiano (it.ts) e inglese (en.ts)
prisma/schema.prisma   struttura del database
```

## Come aggiungere/modificare un progetto

Apri `data/projects.ts` e modifica l'array `projects`: ogni oggetto
diventa automaticamente un blocco "case study" nella sezione "Progetti"
del sito, in entrambe le lingue. Ogni progetto supporta: stato (badge tipo
"Beta pubblica"), descrizione, elenco puntato di highlights, statistiche
numeriche (`stats`), tag, un pulsante di call-to-action con link esterno
(`cta`) e/o una galleria di immagini (`images`).

Le immagini dei progetti stanno in `public/projects/`: per aggiungerne di
nuove basta copiare il file lì dentro e referenziarlo nell'array
`images` con il percorso `/projects/nome-file.jpg`.

## Come modificare i testi del sito

I testi (titoli, bottoni, bio) sono in `dictionaries/it.ts` e
`dictionaries/en.ts`. Modifica il valore delle stringhe: il sito si
aggiorna automaticamente in entrambe le lingue.

## Aspetto grafico

Il tema è scuro/"futuristico" (sfondo quasi nero, accenti ciano e viola,
font monospace per le etichette). I colori si possono cambiare da
`tailwind.config.ts` (chiavi `accent`, `accent2`, `bg`, `panel`); gli
effetti di sfondo (griglia e bagliori sfocati) sono in `app/globals.css`.

Le animazioni di comparsa allo scroll sono gestite dal componente
`components/Reveal.tsx` (fade + leggero movimento verso l'alto quando un
elemento entra nel viewport); rispettano l'impostazione di sistema
"riduci animazioni". I bagliori di sfondo si muovono lentamente via CSS
(`@keyframes float-slow` in `app/globals.css`).

## Contatti mostrati sul sito

Email, telefono e città in "Contatti" vengono da `data/profile.ts`:
modifica quel file se cambiano. Di proposito non è pubblicato l'indirizzo
completo di casa: se lo vuoi comunque visibile, aggiungilo tu in
`data/profile.ts` e in `components/ContactForm.tsx`.

## Sezione "Altri strumenti" (stampante 3D e drone)

`components/Extras.tsx` mostra due card con icone illustrative (non foto
reali, perché non ne avevo a disposizione). Testi e badge sono in
`dictionaries/it.ts` / `en.ts`, chiave `extras`. Se vuoi mettere foto vere
al posto delle icone, copiale in `public/extras/` e sostituisci il
componente `Icon` con un tag `<img>`, sullo stesso modello usato per la
galleria della tesi in `ProjectCard.tsx`.

## Database

Il form di contatto salva ogni messaggio nella tabella `ContactMessage`
tramite Prisma. Per leggere i messaggi ricevuti puoi usare Prisma Studio:

```bash
npx prisma studio
```

oppure consultare direttamente la dashboard del provider del database
(Neon o Supabase).

## Deploy

Il modo più semplice è collegare la repository a Vercel e impostare la
variabile d'ambiente `DATABASE_URL` nelle impostazioni del progetto su
Vercel. Vedi la guida completa allegata per i passaggi dettagliati,
compreso l'acquisto e il collegamento del dominio.

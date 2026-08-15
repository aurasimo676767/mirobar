# mirobar

Template mobile-first stile "Linktree" per locali (bar, ristoranti, ecc.): titolo del locale in alto + pulsanti personalizzabili che aprono link esterni (menu, prenotazioni, social, mappa...).

Tutto il contenuto — titolo, logo, colori, pulsanti e relativi link — si modifica **da una dashboard `/admin` protetta da password**, direttamente sul sito già online. Non serve toccare il codice né rifare il deploy per ogni cliente.

## Requisiti

- [Node.js](https://nodejs.org) versione LTS (18 o superiore)

## Sviluppo locale

```bash
npm install
npm run dev
```

Apri http://localhost:3000 per il sito pubblico, http://localhost:3000/admin per la dashboard.

Senza variabili d'ambiente configurate, il sito funziona comunque mostrando i dati di default in `config/site.config.ts` (utile per sviluppare l'aspetto grafico), ma la dashboard admin richiede `ADMIN_PASSWORD` e `SESSION_SECRET` per il login, e uno storage Blob configurato per poter salvare davvero le modifiche (in locale serve `BLOB_READ_WRITE_TOKEN`; su Vercel, se colleghi lo storage dalla dashboard del progetto, l'autenticazione viene gestita automaticamente e non serve impostare nulla a mano). Copia `.env.example` in `.env.local` e compilalo (vedi sotto per come ottenere questi valori).

## Come attivare un nuovo locale/cliente (passo per passo)

Il repo è pensato per essere marcato come **Template repository** su GitHub, così ogni nuovo cliente parte da una copia pulita e indipendente:

1. **Marca il repo come template** (una volta sola): su GitHub, Settings → sotto "General" spunta **Template repository**.
2. Per un **nuovo locale**: sulla pagina del repo, bottone verde **"Use this template" → "Create a new repository"**. Ottieni un repo nuovo, scollegato da quello degli altri clienti.
3. Importa il nuovo repo su [Vercel](https://vercel.com/new) → deploy automatico ad ogni push su `main`.
4. Nel progetto Vercel:
   - **Storage → Create Database → Blob**: collega uno storage Blob al progetto (serve a salvare la configurazione e le immagini caricate dalla dashboard). Vercel imposta da solo la variabile `BLOB_READ_WRITE_TOKEN`.
   - **Settings → Environment Variables**, aggiungi:
     - `ADMIN_PASSWORD`: la password che darai al gestore del locale per accedere a `/admin`.
     - `SESSION_SECRET`: una stringa casuale, generala con `openssl rand -base64 32`.
   - Fai un redeploy (o un push) perché le nuove variabili siano effettive.
5. Il gestore del locale va su `https://<il-suo-sito>/admin`, entra con la password, e personalizza tutto da lì.

## Cosa si modifica dalla dashboard `/admin`

- **Titolo**: nome del locale (testo) e/o un logo caricato come immagine — puoi mostrare solo il logo disattivando il testo.
- **Sottotitolo** opzionale.
- **Aspetto**: colore principale (accento), colore di sfondo o un'immagine di sfondo caricata, colore del testo (chiaro/scuro, a seconda dello sfondo), carattere (font, a scelta tra 5), stile dei pulsanti (vetro/pieno/contornato) e forma (pillola/arrotondato/squadrato).
- **Pulsanti**: aggiungi, rimuovi e riordina quanti ne vuoi. Per ciascuno:
  - testo e link (`https://...`, `tel:+39...` per chiamate, `mailto:...` per email)
  - icona: scegli da una libreria predefinita (WhatsApp, Instagram, Facebook, Maps, telefono, menu, sito web) **oppure carica una tua immagine** (logo social, icona personalizzata, ecc.)
- **Footer**: indirizzo, telefono e una riga di copyright opzionali, più una riga di icone social (stesso meccanismo dei pulsanti: predefinite o immagine caricata).

Ogni salvataggio si riflette immediatamente sul sito pubblico, senza deploy. Ogni salvataggio scrive un file nuovo su Blob invece di sovrascrivere quello precedente (e cancella quello vecchio subito dopo) — evita che la cache del CDN di Vercel Blob mostri versioni vecchie o incoerenti.

## Personalizzazione via codice (opzionale)

I dati di default che il sito mostra finché nessuno ha ancora salvato nulla da `/admin` (o in sviluppo locale senza uno storage Blob collegato) sono in **`config/site.config.ts`**. Modificarli è utile solo per cambiare i valori "di partenza" di un nuovo repo generato dal template, o per lavorare sull'aspetto grafico in locale.

## Deploy su Vercel

Ogni push su `main` fa deploy automatico. Per i dettagli su come collegare storage e variabili d'ambiente per un nuovo cliente, vedi la sezione "Come attivare un nuovo locale/cliente" sopra.

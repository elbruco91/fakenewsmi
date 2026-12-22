# Taglia la bufala

Minigame sulle fake news per la Mission Impossible "Un'app da salvare" di LV8 (Livello di Sicurezza 2). Pixel art, pensato per il telefono in verticale: ogni schermata sta in una sola pagina.

## Come si gioca

1. Dentro il virus c'è una bomba con 5 luci rosse accese.
2. A ogni domanda compaiono un quesito e da 2 a 4 fili. Ogni filo porta a una risposta (A, B, C, D), che si legge toccando la lettera.
3. Toccando un filo lo si taglia. Se la risposta è giusta si spegne una luce.
4. Si può sbagliare una volta sola: lo schermo trema e tutto diventa rosso. Al secondo errore la bomba esplode e si ricomincia da capo.
5. Spente tutte le luci, compare il codice da inserire nell'app per continuare la Mission.

Dopo ogni taglio il gioco mostra la risposta giusta e una breve spiegazione. La partita si salva nel browser: si può cambiare scheda per verificare una notizia e poi riprendere. Quando si ricomincia, escono prima le domande non ancora viste.

## Modificare domande e testi

È tutto in `content.js`, con le istruzioni in cima al file: domande, risposte, spiegazioni, numero di luci, errori permessi e codice finale. Le immagini vanno nella cartella `img`.

Le domande attuali sono provvisorie.

## Pubblicarlo online

Su GitHub: **Settings → Pages → Deploy from a branch**, poi branch `main`, cartella `/ (root)` e **Save**. Dopo un paio di minuti il gioco è su `https://elbruco91.github.io/fakenewsmi/`.

## Nota

La repository è pubblica: chi legge il codice sorgente può trovare le risposte e il codice finale.

I font (Jersey 10 e Press Start 2P) sono inclusi nella cartella `fonts`, con licenza OFL.

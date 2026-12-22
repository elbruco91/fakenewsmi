// =====================================================================
//  TAGLIA LA BUFALA · contenuti del gioco
//  Per cambiare domande e testi si modifica solo questo file.
//
//  Ogni domanda ha:
//    q:       il quesito
//    opzioni: da 2 a 4 risposte
//    giusta:  la posizione della risposta giusta: 0 = prima, 1 = seconda, ...
//    spiega:  il testo che compare dopo il taglio, giusto o sbagliato
//  Facoltativi:
//    fisse:   true = le risposte restano in quest'ordine (utile per Vera/Fake).
//             Senza, il gioco le mescola a ogni partita.
//    img:     { src: "img/nomefile.png", alt: "descrizione dell'immagine" }
//    fonte:   link di verifica. Non si vede nel gioco, serve a chi aggiorna.
//
//  Servono almeno luci + erroriPermessi domande (ora 5 + 1 = 6).
//  Se un testo contiene le virgolette doppie, scrivile così: \"
// =====================================================================

window.BOMBA = {
  sopratitolo: "Mission Impossible · Un'app da salvare",
  titolo: "Taglia la bufala",
  sottotitolo: "Siete dentro il virus. Disinnescate la bomba prima che le fake news escano da qui.",

  luci: 5,             // risposte giuste per vincere
  erroriPermessi: 1,   // l'errore successivo fa esplodere la bomba

  codiceEtichetta: "Codice di accesso:",
  codice: "B00M",
  codiceNota: "Inseritelo nell'app per continuare la Mission. Al centro ci sono due zeri.",

  // DOMANDE PROVVISORIE, dallo script "Livello di Sicurezza 2"
  domande: [
    {
      q: "«In Europa vietato dire \"Natale\" e perfino chiamarsi Maria». Questa notizia è...",
      opzioni: ["Vera", "Fake"], fisse: true, giusta: 1,
      spiega: "Nessun divieto. Nel 2021 la Commissione europea aveva preparato dei consigli di linguaggio per i propri uffici, poi ritirati. Non riguardavano i cittadini.",
      fonte: "https://www.open.online/2021/11/30/natale-documento-integrale-ue-ritirato/"
    },
    {
      q: "«Chrontella, la nuova Nutella alla marijuana prodotta in Canada». Questa notizia è...",
      opzioni: ["Vera", "Fake"], fisse: true, giusta: 0,
      spiega: "Sembra una bufala, invece è successo davvero: la produceva un'azienda canadese. Una notizia assurda non è per forza falsa. Va verificata.",
      fonte: "https://huffingtonpost.ca/2016/03/23/chrontella-weed-nutella-canada_n_9530882.html"
    },
    {
      q: "«Calamite sul frigo, devi rimuoverle subito: possono far venire il cancro». Questa notizia è...",
      opzioni: ["Vera", "Fake"], fisse: true, giusta: 1,
      spiega: "È una bufala, attribuita a uno studio universitario mai esistito. L'ha smontata l'Istituto superiore di sanità.",
      fonte: "https://www.meteoweb.eu/2019/03/calamite-sul-frigo-cancro/1237684/"
    },
    {
      q: "«Madre recupera quasi tutti i 17mila euro donati dal figlio agli streamer di Twitch». Questa notizia è...",
      opzioni: ["Vera", "Fake"], fisse: true, giusta: 0,
      spiega: "È vera. A restituire quasi tutta la somma è stata la società che gestiva i pagamenti, non Twitch.",
      fonte: "https://dotesports.com/streaming/news/family-recovers-most-of-20000-lost-from-sons-secret-twitch-donations"
    },
    {
      q: "Vi arriva una notizia sospetta. Qual è la prima mossa da fare?",
      opzioni: [
        "Guardare quanti like e commenti ha: se piace a molti, probabilmente è vera",
        "Controllare se le fonti sono citate e se sono attendibili",
        "Condividerla con i propri contatti e vedere come reagiscono",
        "Chiedersi se conferma quello che si pensava già"
      ], giusta: 1,
      spiega: "Like e condivisioni misurano la popolarità, non la verità. E una notizia che ci dà ragione è proprio quella che controlliamo meno."
    },
    {
      q: "Su che cosa puntano soprattutto le fake news per farsi condividere?",
      opzioni: [
        "Sulle emozioni negative, come rabbia e paura",
        "Sull'indifferenza di chi legge",
        "Sulla precisione dei dati"
      ], giusta: 0,
      spiega: "Chi è arrabbiato o spaventato condivide d'impulso, senza verificare. Se una notizia vi fa ribollire, è il momento di rallentare."
    },
    {
      q: "Che cosa sono i bot che diffondono fake news sui social?",
      opzioni: [
        "Giornalisti pagati per scrivere articoli falsi",
        "Profili gestiti da programmi, che pubblicano e condividono in automatico",
        "Filtri che bloccano le notizie false"
      ], giusta: 1,
      spiega: "I bot fanno sembrare popolare un contenuto, così arriva sulle bacheche di molte più persone."
    },
    {
      q: "Guardate la pagina qui accanto. Quale di questi dettagli NON è un campanello d'allarme?",
      img: { src: "img/pagina-sospetta.png", alt: "Pagina di un finto giornale online, Il Corriere di Vattelapesca, all'indirizzo corriere-vattelapesca-news.info. In alto un menu con Cronaca, Sport e Meteo. Titolo: Scienziati sotto shock, il Wi-Fi del vicino ti ruba la memoria. Testo: lo dicono tutti gli esperti. Pulsante: condividi prima che lo cancellino. Non ci sono autore, data né fonti." },
      opzioni: [
        "Il titolo che grida allo shock",
        "L'invito a condividere prima che lo cancellino",
        "Il menu con le sezioni del giornale",
        "L'assenza di autore, data e fonti"
      ], giusta: 2,
      spiega: "Un menu ce l'hanno tutti i siti di notizie, anche quelli seri: le pagine false ne copiano la grafica proprio per sembrare credibili."
    }
  ]
};

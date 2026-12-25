---
published: "2026-12-25"
title: "Rifare il sito senza rompere i vecchi link"
category: Sviluppo
excerpt: "Il menu è nuovo, il QR code sui biglietti da visita è rimasto quello di prima. Ecco come preparare i reindirizzamenti."
cover: /blog/redirect.webp
order: 7
---

Un ristorante ristampa i biglietti da visita una volta all’anno. A marzo cambia il sito e sposta il menu da `/carta/` a `/menu/`. A cena, il primo cliente che inquadra il vecchio QR code trova una pagina di errore.

Il nuovo sito può essere perfettamente navigabile dalla homepage e lasciare comunque fuori chi entra da un indirizzo salvato. Per verificarlo serve una seconda mappa, quella dei percorsi che esistono già.

## Prima di spegnere il vecchio sito

Recupera gli indirizzi dalla sitemap precedente e dalle pagine collegate nel menu. Aggiungi i link pubblicati sui profili social, nelle schede dell’attività e nelle firme email. Controlla anche volantini, QR code e documenti PDF già distribuiti.

Prepara un foglio con tre colonne: vecchio indirizzo, destinazione e motivo della scelta. Per il ristorante potrebbe essere così.

- `/carta/` porta a `/menu/` perché la carta ha cambiato nome.
- `/contatti/` resta invariato perché continua a mostrare telefono e indirizzo.
- `/cenone-2024/` è una pagina scaduta. Se non esiste un contenuto equivalente, valuta di archiviarla oppure rimuoverla restituendo un errore 404 o 410.

## Un passaggio diretto

Per uno spostamento permanente Google consiglia un reindirizzamento lato server, ad esempio con stato HTTP 301 o 308. La configurazione dipende dall’hosting. Se la piattaforma non permette di impostare queste regole, controlla le alternative prima di cambiare gli indirizzi.

Se `/carta/` in passato portava a `/menu-estivo/`, aggiorna entrambe le vecchie destinazioni perché puntino direttamente a `/menu/`. Eviti così un passaggio intermedio. Anche i pulsanti del nuovo sito dovrebbero collegarsi alla pagina definitiva.

## La verifica dopo la pubblicazione

Apri gli indirizzi del foglio in una finestra privata. Nella scheda Rete degli strumenti di sviluppo attiva la conservazione del registro e controlla la prima risposta e quella finale. Per la vecchia carta ti aspetti un reindirizzamento seguito dalla pagina del menu con stato 200.

Infine inquadra il QR code stampato con un telefono. Potresti scoprire che punta a un vecchio PDF, diverso dall’indirizzo che avevi annotato. In quel caso aggiungi anche il PDF al foglio e ripeti la prova.

Per una migrazione più ampia, consulta la [guida di Google Search Central agli spostamenti con cambio di URL](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes).

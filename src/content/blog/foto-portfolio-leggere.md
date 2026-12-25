---
published: "2026-12-25"
title: "Un portfolio fotografico più leggero, senza perdere i dettagli"
category: Sviluppo
excerpt: "Come scegliere le dimensioni delle immagini e distinguere la foto di apertura dalle miniature della galleria."
cover: /blog/foto.webp
order: 4
---

Una fotografia larga 6.000 pixel può finire in tre posti sullo stesso sito. Occupa tutto lo schermo in apertura, appare in una miniatura nella galleria e si apre a grandezza maggiore quando qualcuno decide di guardarla da vicino. Inviare ogni volta lo stesso file significa far scaricare anche i dettagli che la miniatura non può mostrare.

## Misurare lo spazio della foto

Prendiamo una galleria con tre colonne su computer. Ogni anteprima occupa 360 pixel CSS. Su uno schermo con due pixel fisici per ogni pixel CSS, una versione larga 720 pixel è un buon punto di partenza. Un telefono con una sola colonna potrebbe richiedere una dimensione diversa.

Per questo conviene preparare più versioni della stessa foto e descrivere al browser lo spazio che occuperà. In HTML, `srcset` elenca i file disponibili e `sizes` indica la larghezza prevista in base al layout.

Ecco una miniatura in una pagina che lascia il 5% di margine per lato su telefono e assegna 360 pixel alla foto da 800 pixel di schermo in su.

```html
<img
  src="/foto/festa-720.webp"
  srcset="
    /foto/festa-360.webp   360w,
    /foto/festa-720.webp   720w,
    /foto/festa-1440.webp 1440w
  "
  sizes="(min-width: 800px) 360px, 90vw"
  width="720"
  height="480"
  loading="lazy"
  alt="Ballerina in costume dorato tra le luci della sfilata"
/>
```

Le tre versioni hanno lo stesso rapporto tra larghezza e altezza. Le dimensioni dichiarate permettono di riservare lo spazio prima che arrivi il file. Se cambi la griglia, ricordati di aggiornare anche `sizes`.

## La foto che deve arrivare subito

L’esempio riguarda una miniatura più in basso nella pagina. Per la foto principale visibile all’apertura, togli `loading="lazy"`. Se quella fotografia è l’elemento principale misurato dal Largest Contentful Paint, ritardarne la richiesta può allungare il tempo prima che appaia.

## Controllare il risultato

Apri gli strumenti di sviluppo, seleziona la scheda Rete e filtra per immagini. Ricarica con la cache disattivata, prima simulando un telefono e poi un computer. Controlla il nome del file selezionato e quanti byte sono stati trasferiti.

Infine confronta le foto alla dimensione a cui saranno viste. Capelli, tessuti e passaggi di colore nel cielo sono ottimi punti in cui cercare i segni di una compressione eccessiva.

Per approfondire, consulta la [guida alle immagini responsive di MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images) e le [indicazioni di web.dev sul caricamento dell’immagine principale](https://web.dev/articles/optimize-lcp).

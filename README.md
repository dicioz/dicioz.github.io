# cristian-di-cillo

Sito personale. HTML, CSS e JavaScript, senza build.

## Provarlo in locale

    python3 -m http.server 8000

Poi apri http://localhost:8000. Aprendo index.html con un doppio clic le animazioni non partono.

## Metterlo online con GitHub Pages

1. Crea un repository pubblico chiamato `dicioz.github.io`.
2. Carica il contenuto di questa cartella nella radice del repository.
3. In Settings, Pages, scegli il branch `main` come sorgente.

Con un dominio tuo, aggiorna `og:image` in `index.html`.

## Dove mettere le mani

- `index.html`: testi e sezioni in italiano
- `en/index.html`: la stessa pagina in inglese, da aggiornare insieme a quella italiana
- `css/stile.css`: aspetto
- `js/sito.js`: animazioni, una funzione per sezione
- `img/`: schermate e ritagli
- `Cristian-Di-Cillo-CV.pdf` e `Cristian-Di-Cillo-CV-EN.pdf`: i curriculum scaricabili

Il carattere Archivo ha licenza SIL Open Font License, in `font/LICENZA.txt`.

## Dopo ogni modifica a CSS o JavaScript

Aumenta il numero in `stile.css?v=4` e `sito.js?v=4` dentro `index.html` e `en/index.html`, così chi ha già visitato il sito vede subito la versione nuova.

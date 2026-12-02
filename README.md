# Coding Pirates Hørsholm

Forsiden samler projekter og kodeudfordringer fra Coding Pirates Hørsholm. Siden bruger statisk HTML, CSS og JavaScript og udgives via GitHub Pages.

## Lokal forhåndsvisning

Kør `python3 -m http.server 8000` fra repositoryets rod, og åbn [forsiden](http://localhost:8000/index.html). [2026 Jule Udfordringer](http://localhost:8000/subpages/jule-udfordringer-2026/index.html) kan også åbnes direkte.

## Projekter

- `index.html` er forsiden og indeholder projektlisten.
- `images/` indeholder fælles billeder og logoer.
- `subpages/jule-udfordringer-2026/` indeholder juleudfordringerne. Opgaverne redigeres i sidens `script.js`. Fremgang gemmes lokalt i browseren for det domæne, siden åbnes på.

Tilføj et projekt ved at oprette `subpages/<projektnavn>/index.html` og tilføje et relativt link til projektets `index.html` i projektlisten i rodens `index.html`. Brug relative stier til fælles billeder og tilbage til forsiden.

## Udgivelse

GitHub Pages bruger `main` og `/ (root)` som kilde. Ved det senere domæneskift skal det brugerdefinerede domæne opdateres i GitHub Pages og i rodens `CNAME`, og DNS skal konfigureres i Cloudflare.

De planlagte adresser er [forsiden](https://skatte.dele.bid/) og [2026 Jule Udfordringer](https://skatte.dele.bid/subpages/jule-udfordringer-2026/).

UNRELEASED — TESTNA RAZLIČICA 7.1

VSEBINA
- index.html: aplikacija
- manifest.webmanifest: nastavitve za namestitev kot PWA
- sw.js: predpomnjenje in osnovna podpora brez povezave
- icons/: ikone aplikacije
- .nojekyll: omogoča pravilno objavo statičnih datotek na GitHub Pages

KAJ JE PRIPRAVLJENO
- iskanje po katalogu izvajalcev
- odpiranje profilov izvajalcev
- ustvarjanje profila za izvajalca, ki še ni v katalogu
- shranjevanje izvajalcev v Library
- všečkanje in odstranjevanje iz Liked
- lokalno shranjevanje priljubljenih in uporabniško dodanih profilov
- odzivni prikaz za telefon in ikone PWA
- osnovni predpomnilnik za hitrejše ponovno odpiranje

OMEJITVE
- To je testna spletna aplikacija, ne izdana App Store aplikacija.
- Za namestitev na iPhone kot PWA mora biti objavljena na HTTPS naslovu.
- Predvajanje glasbe še ni povezano z licenciranim ponudnikom.
- Večina izvajalcev še nima preverjene fotografije in potrjenih podatkov o izdajah.
- Profili in shranjeni podatki so trenutno lokalni v brskalniku; med napravami se ne sinhronizirajo.

OBJAVA PREKO GITHUB PAGES
1. Na GitHubu ustvari nov javni repozitorij z imenom unreleased-app.
2. Odpri repozitorij in izberi Add file -> Upload files.
3. Razširi ZIP na računalniku in naloži VSE datoteke in mapo iz ZIP-a v glavno mapo repozitorija. Ne naloži samo ZIP datoteke.
4. Izberi Commit changes.
5. Odpri Settings -> Pages.
6. Pri Build and deployment izberi Deploy from a branch.
7. Izberi branch main in mapo /(root), nato Save.
8. Počakaj, da GitHub Pages objavi stran. URL bo oblike https://TVOJE-UPORABNISKO-IME.github.io/unreleased-app/.
9. Odpri URL v Safariju na iPhonu -> Share -> Add to Home Screen.

POMEMBNO
- GitHub uporabniško ime in končni URL sta odvisna od tvojega računa.
- ZIP sam po sebi nima javnega spletnega naslova.
- Nikomur ne pošiljaj gesla ali prijavnih kod. Za objavo jih ne potrebujem.

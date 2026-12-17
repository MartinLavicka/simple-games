# Šachy

Šachy se šachovým motorem Stockfish (WebAssembly). Soupeř počítá přímo v zařízení, celá hra je v jednom souboru.

## Soubory

- `sachy.html` — celá hra včetně vestavěného enginu. Jediný soubor, který se mění.
- `index.html` — jen přesměrování na `sachy.html`, aby fungovala i adresa `…/games/sachy/` bez názvu souboru.
- `COPYING` — text GPLv3.

Aktualizuješ-li hru, nahraď celý `sachy.html` a neměň jeho název. Nedělej ani varianty typu `sachy-new.html` — duplicate se pak jen špatně maže z gitu.

## Použitý engine

- **Stockfish 18**, © T. Romstad, M. Costalba, J. Kiiski, G. Linscott a další přispěvatelé — <https://github.com/official-stockfish/Stockfish>
- Sestavení pro WebAssembly: **Stockfish.js 18**, © 2026 Chess.com, LLC — <https://github.com/nmrugg/stockfish.js>, jednovláknová varianta
- Hodnoticí síť (net): Linmiao Xu (linrock)

Tytéž údaje jsou i v hlavičce vloženého kódu přímo ve hře, ve skriptu `sf-js`. Obě práce jsou GPLv3.

K GPLv3 patří i zdrojový kód sestavení, které je součástí díla — repozitář i verze jsou uvedené nahoře, konkrétní commit nebo release zůstává nezapsaný. Až budeš engine příště měnit, poznamenej ho sem.

## Licence

Složka je díky Stockfishi pod [GPLv3](COPYING), zbytek repozitáře je [MIT](../../LICENSE).

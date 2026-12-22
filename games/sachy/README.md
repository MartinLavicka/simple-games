# Šachy

Šachy se šachovým motorem Stockfish (WebAssembly). Soupeř počítá přímo v zařízení, celá hra je v jednom souboru.

## Soubory

- `sachy.html` — celá hra včetně vestavěného enginu. Jediný soubor, který se mění.
- `index.html` — jen přesměrování na `sachy.html`, aby fungovala i adresa `…/games/sachy/` bez názvu souboru.
- `sachy.webmanifest` — název, ikona a barvy pro instalaci do telefonu.
- `COPYING` — text GPLv3.

Po nainstalování a prvním spuštění hra běží i bez internetu. Poprvé se ale musí stáhnout engine, téměř 10 MB. Postup instalace je v [README webu](../../README.md).

Aktualizuješ-li hru, nahraď celý `sachy.html` a neměň jeho název. Nedělej ani varianty typu `sachy-new.html` — duplicate se pak jen špatně maže z gitu.

A přepni v `../../sw.js` verzi `CACHE`. Šachy se záměrně servírujou z cache telefonu (aby se těch téměř 10 MB stáhlo jednou, pokaždé), takže bez sáhnutí k verzi by zařízení hrálo dál starou hru.

Partie a nastavení se ukládají pod předponu `sachy_`. Tu neměň, rozehraná partie by zmizela.

## Použitý engine

- **Stockfish 18**, © T. Romstad, M. Costalba, J. Kiiski, G. Linscott a další přispěvatelé — <https://github.com/official-stockfish/Stockfish>
- Sestavení pro WebAssembly: **Stockfish.js 18**, © 2026 Chess.com, LLC — <https://github.com/nmrugg/stockfish.js>, jednovláknová varianta
- Hodnoticí síť (net): Linmiao Xu (linrock)

Tytéž údaje jsou i v hlavičce vloženého kódu přímo ve hře, ve skriptu `sf-js`. Obě práce jsou GPLv3.

K GPLv3 patří i zdrojový kód sestavení, které je součástí díla. Vložený build o sobě ví jen tolik, že je to „Stockfish.js 18" — číslo release ani hash commitu v něm není, z WASM je k dohledání ještě překladač (Clang 15.0.0). Proto je tu aspoň otisk toho, co se reálně rozdává:

| vložený blob | SHA‑256 dekódovaného obsahu |
|---|---|
| `sf-js` (loader) | `467fef8902f68df81007fa9e2ea748010e6709a0ed1adf110d320cd387752070` |
| `sf-wasm` (engine) | `28eb156d9a816ea7e8d5e151d0d5363b43543c5d6eafd4894859ece301122ac0` |

Otisk změníš spolu s blobem, přesně k tomu slouží. Odpovídající zdrojový kód ale nenahradí — to dlužíš dál a dokládáš ho odkazem na repozitář výš. Až budeš engine měnit, zapiš si sem aspoň release, ze kterého jsi čerpal.

## Licence

Složka je díky Stockfishi pod [GPLv3](COPYING), zbytek repozitáře je [MIT](../../LICENSE).

# [simple-games](https://martinlavicka.github.io/simple-games/)

Jednoduché hry v prohlížeči. Bez instalace, bez závislostí a bez sestavování.

## Hry

| Hra | Popis | Stav |
|---|---|---|
| [Hledání min](games/hledani-min/README.md) | Klasické miny, 5 obtížností | hotovo |
| [Šachy](games/sachy/README.md) | Hra proti Stockfishi | hotovo |
| [Sudoku](games/sudoku/README.md) | Pět obtížností, generátor hlídá jedinečné řešení | hotovo |
| [Dáma](games/dama/README.md) | Česká dáma, pět úrovní protivníka | hotovo |

## Spuštění

Otevři `index.html` v prohlížeči, nebo si pusť web na <https://martinlavicka.github.io/simple-games/>.

Z disku přes `file://` to jde taky, ale není se na to co spoléhat: šachový engine běží ve Web Workeru ze `blob:` URL a prohlížeč tohle u lokálních souborů často upře. Hra se v tom případě sama přepne na záložní engine a nakonec počítá na hlavním vláknu, jen ukládání partí nemusí vydržet. V diagnostice hry máš na to vlastní test.

## Uložení do telefonu (hraní bez internetu)

Web je progresivní aplikace, takže se dá nainstalovat a potom běží i offline. Řešeno a
ověřováno pro Chrome — na Androidu a na Windows. Jiné prohlížeče jsme neřešili.

- **Celý web najednou:** na rozcestníku dej v nabídce Chrome „Instalovat aplikaci"
  (na telefonu klikni na tlačítko *Uložit hry do telefonu*, které se tam objeví, jakmile
  to Chrome dovolí). Vznikne jedna aplikace a všechny hry jsou uvnitř.
- **Jednotlivá hra zvlášť:** otevři ji a nainstaluj stejně. Každá hra má vlastní manifest,
  takže na ploše vznikne samostatná ikona. Výměna: v takové instalaci vede tlačítko `‹`
  zpět na web do prohlížeče, protože rozcestník leží mimo rozsah té které hry.
- První spuštění hry ještě potřebuje internet — service worker ji uloží do cache.
  Dál už běží bez sítě. Šachy si poprvé stahují engine, téměř 10 MB, takže první
  spuštění trvá znatelně déle než všechna další.
- **Šachy se servírujou z cache** a do sítě se stáhnou znovu jen po změně verze.
  Proto pozor: **měníš-li `games/sachy/sachy.html`, přepni v `sw.js` i `CACHE`**
  (třeba na `sg-v2`). Bez toho by telefon hrál dál starou verzi hry, i když je na
  webu nová. Ostatní hry výjimku nemají, ty se obnovují samy.
- Změny na serveru se projeví při dalším otevření s připojením: stránky se vždycky
  zkouší stáhnout nové, do staré cache se sahá až když síť není. Výjimka jsou šachy,
  viz bod výš.

Patří k tomu `sw.js` a `manifest.webmanifest` v kořeni a `.webmanifest` vedle každé hry.

## Publikování

Repozitář [`MartinLavicka/simple-games`](https://github.com/MartinLavicka/simple-games) už existuje a `origin` na něj ukazuje, takže publikovat znamená push:

```sh
git push

# a jednorázově zapnout Pages:
# Settings → Pages → Source: Deploy from a branch → main, / (root) → Save
```

V kořeni musí zůstat `index.html` (rozcestník), `games.js`, `sw.js`, `manifest.webmanifest` a `.nojekyll`. Bez `.nojekyll` by Pages pouštěly ke každému buildu Jekyll, který projde všechny soubory včetně 9,8MB šachů — zbytečné riziko pomalého nebo odmítnutého buildu. Autoři commitů jsou nastavení lokálně na `MartinLavicka@users.noreply.github.com`, aby se na GitHubu spojily s účtem.

## Přidání další hry

1. Vytvoř složku `games/nazev-hry/` se čtyřmi soubory: `README.md`, hra jako jeden soubor
   `nazev-hry.html`, malý `index.html`, který na hru přesměruje, a `nazev-hry.webmanifest`
   pro instalaci do telefonu. Redirect má dvě výhody: funguje i adresa `…/games/nazev-hry/`
   bez názvu souboru a odkazy na `…/index.html` nepřestanou platit, když se hra pojmenuje.
   Manifest budiž kopie některého existujícího — důležité je `start_url`, `scope` a barvy
   souhlasící se stránkou hry.
2. Ve hře nech odkaz zpět na rozcestník v kořeni, tedy `../../index.html`. Pozor na
   `index.html` ze stejné složky — to je redirect na hru samotnou a v prohlížeči by to
   točilo dokola. Přidej ikonu `<link rel="icon" href="../../favicon.svg" type="image/svg+xml">`,
   manifest `<link rel="manifest" href="nazev-hry.webmanifest">` a na konec skriptu registraci
   workera, bez ní hra offline nepoběží:
   `if('serviceWorker' in navigator&&location.protocol.indexOf('http')==0)navigator.serviceWorker.register('../../sw.js');`
3. Přidej záznam do `games.js` (míř na hru, ne na redirect) a řádek do tabulky výše.
4. Ukládáš-li do `localStorage`, používej vlastní předponu klíčů (např. `nazev-hry:`), protože hry sdílejí jedno úložiště.

## Licence

[MIT](LICENSE), s výjimkou složky `games/sachy/`, která obsahuje Stockfish a je pod [GPLv3](games/sachy/COPYING).

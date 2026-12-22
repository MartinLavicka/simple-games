# [simple-games](https://martinlavicka.github.io/simple-games/)

Jednoduché hry v prohlížeči. Bez instalace, bez závislostí a bez sestavování.

## Hry

| Hra | Popis | Stav |
|---|---|---|
| [Hledání min](games/hledani-min/README.md) | Klasické miny, 5 obtížností | hotovo |
| [Šachy](games/sachy/README.md) | Hra proti Stockfishi | hotovo |
| [Sudoku](games/sudoku/README.md) | Pět obtížností, generátor hlídá jedinečné řešení | hotovo |

## Spuštění

Otevři `index.html` v prohlížeči, nebo si pusť web na <https://martinlavicka.github.io/simple-games/>.

Z disku přes `file://` to jde taky, ale není se na to co spoléhat: šachový engine běží ve Web Workeru ze `blob:` URL a prohlížeč tohle u lokálních souborů často upře. Hra se v tom případě sama přepne na záložní engine a nakonec počítá na hlavním vláknu, jen ukládání partí nemusí vydržet. V diagnostice hry máš na to vlastní test.

## Publikování

Repozitář [`MartinLavicka/simple-games`](https://github.com/MartinLavicka/simple-games) už existuje a `origin` na něj ukazuje, takže publikovat znamená push:

```sh
git push

# a jednorázově zapnout Pages:
# Settings → Pages → Source: Deploy from a branch → main, / (root) → Save
```

V kořeni musí zůstat `index.html` (rozcestník), `games.js` a `.nojekyll`. Bez `.nojekyll` by Pages pouštěly ke každému buildu Jekyll, který projde všechny soubory včetně 9,8MB šachů — zbytečné riziko pomalého nebo odmítnutého buildu. Autoři commitů jsou nastavení lokálně na `MartinLavicka@users.noreply.github.com`, aby se na GitHubu spojily s účtem.

## Přidání další hry

1. Vytvoř složku `games/nazev-hry/` se třemi soubory: `README.md`, hra jako jeden soubor `nazev-hry.html` a malý `index.html`, který na hru přesměruje. Redirect má dvě výhody: funguje i adresa `…/games/nazev-hry/` bez názvu souboru a odkazy na `…/index.html` nepřestanou platit, když se hra později pojmenuje.
2. Ve hře nech odkaz zpět na rozcestník v kořeni, tedy `../../index.html`. Pozor na `index.html` ze stejné složky — to je redirect na hru samotnou a v prohlížeči by to točilo dokola. Přidej i ikonu `<link rel="icon" href="../../favicon.svg" type="image/svg+xml">`.
3. Přidej záznam do `games.js` (míř na hru, ne na redirect) a řádek do tabulky výše.
4. Ukládáš-li do `localStorage`, používej vlastní předponu klíčů (např. `nazev-hry:`), protože hry sdílejí jedno úložiště.

## Licence

[MIT](LICENSE), s výjimkou složky `games/sachy/`, která obsahuje Stockfish a je pod [GPLv3](games/sachy/COPYING).

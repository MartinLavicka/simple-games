# [simple-games](https://martinlavicka.github.io/simple-games/)

Jednoduché hry v prohlížeči. Bez instalace, bez závislostí a bez sestavování.

## Hry

| Hra | Popis | Stav |
|---|---|---|
| [Hledání min](games/hledani-min/README.md) | Klasické miny, 5 obtížností | hotovo |
| [Šachy](games/sachy/README.md) | Hra proti Stockfishi | hotovo |

## Spuštění

Otevři `index.html` v prohlížeči, nebo web na `https://UZIVATEL.github.io/simple-games/`.

## Zveřejnění na GitHub Pages

1. Na GitHubu vytvoř veřejný repozitář `simple-games`.
2. Rozbal ZIP a nahraj **obsah** složky `simple-games` (`index.html` musí být v kořeni). Skrytý soubor `.nojekyll` je dobré nahrát také.
3. Settings → Pages → Source: *Deploy from a branch* → `main`, `/ (root)` → Save.
4. Po chvíli bude web na výše uvedené adrese.

Přes příkazovou řádku:

```sh
cd simple-games
git init -b main
git add .
git commit -m "První verze"
git remote add origin https://github.com/UZIVATEL/simple-games.git
git push -u origin main
```

## Přidání další hry

1. Vytvoř složku `games/nazev-hry/` se soubory `index.html` a `README.md`.
2. Ve hře přidej odkaz zpět na `../../index.html`.
3. Přidej záznam do `games.js` a řádek do tabulky výše.
4. Ukládáš-li do `localStorage`, používej vlastní předponu klíčů (např. `nazev-hry:`), protože hry sdílejí jedno úložiště.

## Licence

[MIT](LICENSE), s výjimkou složky `games/sachy/`, která obsahuje Stockfish a je pod [GPLv3](games/sachy/COPYING).

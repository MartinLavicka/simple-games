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
2. Nahraj **obsah** složky `simple-games` (`index.html` musí být v kořeni). Skrytý soubor `.nojekyll` už v repozitáři je — při nahrávání přes webové rozhraní GitHubu bývá skrytý, zkontroluj, že se nahrál taky.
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

1. Vytvoř složku `games/nazev-hry/` s `README.md` a hrou jako jedním souborem. Jmenuj ji buď `index.html`, nebo pojmenovaně (třeba `sachy.html`) a přidej k ní malý `index.html`, který na ni přesměruje — ať funguje i adresa bez názvu souboru.
2. Ve hře nech odkaz zpět na `../../index.html` a ikonu `<link rel="icon" href="../../favicon.svg" type="image/svg+xml">`.
3. Přidej záznam do `games.js` (míř na hru, ne na redirect) a řádek do tabulky výše.
4. Ukládáš-li do `localStorage`, používej vlastní předponu klíčů (např. `nazev-hry:`), protože hry sdílejí jedno úložiště.

## Licence

[MIT](LICENSE), s výjimkou složky `games/sachy/`, která obsahuje Stockfish a je pod [GPLv3](games/sachy/COPYING).

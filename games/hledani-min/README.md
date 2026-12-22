# Hledání min

Odkryj všechna políčka bez min. Číslo říká, kolik min sousedí s políčkem.

## Soubory

- `hledani-min.html` — celá hra.
- `index.html` — jen přesměrování na `hledani-min.html`, aby fungovala i adresa `…/games/hledani-min/` bez názvu souboru.
- `hledani-min.webmanifest` — název, ikona a barvy pro instalaci do telefonu.

Po nainstalování a prvním spuštění hra běží i bez internetu. Postup instalace je v [README webu](../../README.md).

Rozehraná hra i statistiky se ukládají pod předponu `hledani-min:v1:`. Tu neměň, hotové partie by zmizely.

## Obtížnosti

| Úroveň | Plocha | Miny |
|---|---|---|
| 1 – Velmi snadná | 7 × 7 | 7 |
| 2 – Snadná | 9 × 9 | 12 |
| 3 – Střední | 12 × 12 | 25 |
| 4 – Těžká | 16 × 16 | 45 |
| 5 – Velmi těžká | 20 × 20 | 75 |

## Ovládání

- **Dotyk:** dole přepínáš mezi režimem *Odkrývání* a *Označování min*.
- **Myš:** levé tlačítko provede akci režimu, pravé dá vlaječku.
- **Klávesnice:** šipky, Enter nebo mezerník, F (vlaječka), M (režim), N (nová hra).

## Vlastnosti

- První odkryté políčko je vždy bezpečné.
- Rozehraná hra, nastavení a statistiky se ukládají v prohlížeči.
- Zvukové efekty lze vypnout.

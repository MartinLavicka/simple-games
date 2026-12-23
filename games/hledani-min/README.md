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

- **Dotyk:** pod řádkem se statistikami přepínáš mezi režimem *Odkrývání* a *Označování min*.
- **Myš:** levé tlačítko provede akci režimu, pravé dá vlaječku.
- **Klávesnice:** šipky, Enter nebo mezerník, F (vlaječka), M (režim), N (nová hra).

### Nainstalováno v telefonu

Chrome na Androidu natáhne nainstalovanou appku až ke spodní hraně displeje, kde leží
lišta s ovládáním, a `env(safe-area-inset-bottom)` o ní neřekne nic — na Androidu se
odvozuje od výřezu displeje a bývá nula. Spolehlivě změřit ten překryv taky nejde,
proto hra na nic nesází: **tlačítka režimů jsou posunutá nahoru pod statistiky**, kam
lišta nedosáhne, a pod hrací plochou zbývá 48 px, aby se pod ni neschowała poslední
řada políček. Velikost této mezery se přenastavá ve **Nastavení** (Automaticky, Nic,
24, 48, 72 px); v prohlížeči se nic nepřidává, leda bys si to tam zvolil sám.

## Vlastnosti

- První odkryté políčko je vždy bezpečné.
- Rozehraná hra, nastavení a statistiky se ukládají v prohlížeči.
- Zvukové efekty lze vypnout.

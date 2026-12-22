# Sudoku

Vyplň mřížku 9 × 9 tak, aby se číslice 1–9 objevila právě jednou v každém řádku, sloupci i v každém z devíti čtverců 3 × 3. Čísla ze zadání se měnit nedají.

## Soubory

- `sudoku.html` — celá hra.
- `index.html` — jen přesměrování na `sudoku.html`, aby fungovala i adresa `…/games/sudoku/` bez názvu souboru.
- `sudoku.webmanifest` — název, ikona a barvy pro instalaci do telefonu.

Po nainstalování a prvním spuštění hra běží i bez internetu. Postup instalace je v [README webu](../../README.md).

Hra se ukládá pod předponu `sudoku:` — `sudoku:g` je rozehraná partie, `sudoku:o` nastavení, `sudoku:t` statistiky. Tu neměň, rozehrané sudoku i statistiky by zmizely.

## Obtížnosti

| Úroveň | Zadáno číslic | Čeho se chytíš |
|---|---|---|
| 1 – Velmi snadná | 46–51 | hledá se jediná pozice pro číslici |
| 2 – Snadná | 40–45 | víc singly, občas uzamčení |
| 3 – Střední | 27 | bez technik se to nedá |
| 4 – Těžká | 25 | uzamčení kandidátů a dvojice |
| 5 – Velmi těžká | 21 | to nejtvrdší, co generátor pustí |

Generátor začíná od plně vylušćeného sudoku a číslice odebírá. Po každém odebrání ověří, že zadání má **právě jedno** řešení, a zároveň odhadne, jaké techniky k němu stačí — podle toho teprve přiřadí obtížnost. Proto úroveň 4 není jen „víc vymazané" sudoku jako úroveň 3, ale jiný druh úlohy. U prvních dvou úrovní se počet zadaných číslic losuje z rozmezí, u tří zbývajících je pevný.

Generování tvrdších zadání chvíli trvá, hra v tu dobu drží nápis „Připravuji zadání…".

## Ovládání

### Myší a prstem

- Klepni na políčko a pak na číslici dole. **Poznámky** přepínají režim tužky, **Zpět** maže poslední krok, **Smazat** vyprázdní políčko.
- **Nápověda** číslo zadarmo nedoplní — nejdřív ukáže políčko a vysvětlí, proč do něj něco patří. Číslici z ní pustíš sám, až z ní.

### Klávesnicí

Celou hru přehrajš i bez myši, jen musíš mít zavřený dialog — `Esc` ho zavře:

| Klávesa | Co udělá |
|---|---|
| šipky | posun po mřížce (na ploše jsou, aniž bys kam klikl) |
| `1`–`9` | zapiš číslici do vybraného políčka |
| `0`, `Del`, `Backspace` | smaž vybrané políčko |
| `P` | přepni režim poznámek |
| `Z` | krok zpět |
| `H` | nápověda |
| `N` | nová hra |

Mřížka je navíc focusovatelná (`Tab` z ní projde dál), takže ji najde i klávesnice bez myši. Přehled kláves najdeš i ve hře, dole v Nastavení.

## Vlastnosti

- Průběžná kontrola chybných čísel, volitelně i přísná kontrola přímo podle řešení.
- Zvýraznění řádku, sloupce a čtverce vybraného políčka, zvýraznění stejné číslice, a pod klávesnicí počet zbývajících kusů každé číslice.
- Automatické promazávání poznámek a zvuky, obojí vypnoutelné v Nastavení.
- Statistiky zvlášť za každou obtížnost: nejlepší a průměrný čas, plus celkový počet her a nápověd.
- Rozehraná partie se po zavření karty vrátí. V Nastavení je i záloha a obnovení — obojí jako text, který si můžeš někam přepsat.
- Hodiny se počítají z časových razítek, takže se partie ukládá po tahu a ne každou vteřinu. Při přepnutí do jiné karty nebo zavření stránky se čas uloží a dál neteče — změřený čas tedy odpovídá času, kdy jsi opravdu hrál.

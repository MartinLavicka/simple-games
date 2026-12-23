# Klasická dáma

Česká dáma na 8 × 8 polích, hrají se tmavá. Každý má 12 kamenů, začíná bílý. Cílem je
sestřelat soupeře, nebo mu vzít poslední tah.

## Soubory

- `dama.html` — celá hra, včetně protivníka.
- `index.html` — jen přesměrování na `dama.html`, aby fungovala i adresa `…/games/dama/`
  bez názvu souboru.
- `dama.webmanifest` — název, ikona a barvy pro instalaci do telefonu.

Po nainstalování a prvním spuštění hra běží i bez internetu. Postup instalace je v
[README webu](../../README.md).

Partie, nastavení i statistiky se ukládají pod předponu `dama-v1`. Tu neměň, rozehraná
partie by zmizela.

## Pravidla, jak je hra dodržuje

Celá pravidla jsou i v herní nabídce (**Pravidla**), tady je podstatné:

- Kámen táhne šikmo o pole vpřed a bere přeskokem taky jen vpřed.
- **Dáma** vznikne na poslední řadě, táhne šikmo libovolně daleko a při braní dopadne
  na kterékoli volné pole zabraného kamene.
- **Braní je povinné** a hra tě k němu nutí zvýrazněním. Může brát dáma, musí brát dáma.
  Z možností si vybereš kteroukoli (nemusí být nejdelší), ale vybranou musíš dotáhnout
  až do konce — více tahů za sebou se zadávají poklepáním na další a další pole.
- Brané kameny zmizí až po dokončení celého tahu, proto je můžeš přeskočit jen jednou.
- Proměnou na dámu tah končí, i kdyby bylo kde pokračovat v braní.
- Prohrává ten, kdo přišel o kameny nebo o tah.
- **Remíza** nastane po trojím opakování stejné pozice, po patnácti tazích každého hráče
  jen dámami bez braní, nebo když proti sobě zůstanou dvě dámy a hráč na tahu nemůže brát.

## Režimy a obtížnost

- **Proti počítači** nebo **dva hráči** na jednom zařízení.
- Barvu si vybíráš (bílá × černá); hraješ-li černou, deska se automaticky otočí, a otočit
  ji jde i ručně tlačítkem **Otočit desku**.
- Pět úrovní protivníka: 1 začátečník, 2 snadná, 3 střední, 4 těžká, 5 expert. Řídí se
  hloubkou, do jaké protivník počítá.

## Ovládání myší a prstem

- Poklep na kámen označí, kam může, dalšími poklepy zadáváš jednotlivá pole braní.
- **Vrátit tah** zruší právě rozdělaný tah; opakované stisknutí vrací i celé tahy, a to
  vždycky zpátky na tvůj tah.
- **Nápověda** zvýrazní tah, který bys měl udělat — kameny za tebe nedoplňuje.
- **Historie** vypíše dosavadní tahy včetně označení polí a braní.

### Klávesnicí

| Klávesy | Provedou |
|---|---|
| šipky | posunou bílý rámeček po desce |
| `Enter`, `mezerník` | vyberou pole pod rámečkem, jako bys na něj poklepal |
| `n` | nová hra |
| `v` | vrátit tah |
| `p` | nápověda |
| `o` | otočit desku |
| `s` | nastavení |
| `r` | pravidla |
| `h` | historie tahů |
| `Esc` | zavře otevřené okno |

Rámeček se objeví po prvním stisku šipky a posouvá se podle toho, co zrovna vidíš,
takže po otočení desky sedí jeho smysl pořád. Klávesy se nepouští, když je otevřené
okno s nastavením nebo pravidly, aby ve výběrech šlo běžně listovat. Stejný přehled
je i dole v Nastavení.

## Vlastnosti

- Protivník počítá ve vlastním workeru, takže přemýšlení nezasekne kreslení; když
  worker prohlížeč nepustí, hra spočítá tah sama na hlavním vláknu.
- Zvýraznění povinného braní, posledního tahu a možných dopadů.
- Zvuky braní a tahu (vypnoutelné v Nastavení), hodiny partie.
- Statistiky: hry, výhry, prohry a remízy zvlášť pro každou úroveň i pro režim dvou hráčů.
- Rozehraná partie počká, dokud se nevrátíš.
- Hodiny jedou jen když je hra na očích: skrytá karta, zamčený telefon nebo otevřené
  okno je zastaví. Počítají se ze skutečných časových razítek, proto se po návratu
  nepřipočtou vteřiny, kdy stránka zrovna neběžela.
- Ukládá se po tahu a při odchodu ze stránky, ne každou pátou vteřinu.

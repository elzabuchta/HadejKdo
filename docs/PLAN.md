Warning: fileText was declared with const; use let for reassignable variables.
# Hádej kdo? — plán od prvního prototypu k plné hře

## Cíl první verze

Digitální obdoba deskové hry pro **dva lidi u jednoho zařízení**. Jeden hráč tajně zvolí postavu, druhý se ptá na otázky ano/ne, zavírá nevyhovující karty a pokusí se ji uhodnout. Záměrně ještě neobsahuje účty, online místnost ani rozpoznávání fotografií.

## Co je hotové v prototypu

- výběr a skrytí tajné postavy;
- sada 12 postav s odlišnými rysy;
- otázky na vlasy, odstín pleti, brýle, náušnice, vousy a doplňky;
- zaklápění karet, hádání a vyhodnocení kola;
- vlastní vizuální styl pro počítač i telefon.

---

## Postup vývoje

| Fáze | Výsledek | Co připravíš ty | Co připravím já | Kdy zkontrolovat |
|---|---|---|---|---|
| 0. Herní zadání | Jednostránkové rozhodnutí o první verzi | Rozhodni: věk hráčů, jazyk, zda je cílem rodinná hra, a co má být „výhra“ | Převedu rozhodnutí na konkrétní pravidla a seznam úkolů | Než se mění kód — změna pravidel později prodražuje práci |
| 1. Vizuální směr | Moodboard a jednoduché obrazovky | Vyber náladu: veselá / elegantní / retro; řekni, zda postavy mají být kreslené či z fotek | Navrhnu 2–3 směry obrazovek a zapracují se vybrané prvky | Ty schvaluješ směr, barvy, velikost textu a charakter postav |
| 2. Minimum hry | Hratelné kolo na jednom zařízení | Ověř, že pravidla odpovídají deskové hře | Doplním herní logiku, přístupnost, stav hry a testy | Zahraj 3 kola s někým dalším; piš si každé zmatení nebo zdržení |
| 3. Obsah | Větší kvalitní sada postav a otázek | Dodáš/odsouhlasíš jména, tematické sady a hranice citlivých rysů | Vytvořím datovou strukturu, filtry a obrazovku volby sady | Před zveřejněním odsouhlasíš rozmanitost postav, texty a licence obrázků |
| 4. Vyladění zážitku | Animace, zvuk, nápověda a mobilní verze | Vyber, jestli zvuky a animace chceš spíše jemné, nebo hravé | Přidám pouze odsouhlasené efekty a ověřím ovládání myší i dotykem | Vyzkoušej na vlastním telefonu; zkontroluj hlasitost a čitelnost |
| 5. Online hra | Místnost s kódem pro dva hráče | Rozhodni, zda se hráči mohou přihlašovat a kdo hradí provoz | Navrhnu bezpečné místnosti, synchronizaci tahů a nasazení | Před implementací schvaluješ způsob přihlášení, sdílení dat a rozpočet |
| 6. Vlastní fotky a AI | Dobrovolná sada postav z fotek | Zajistíš souhlas všech lidí na fotkách a stanovíš, kde se data ukládají | Navrhnu nahrání, mazání a případně analýzu jen po odsouhlasení | Povinná kontrola soukromí, chyb rozpoznání a podmínek použití před spuštěním |

## Co musí rozhodnout nebo dodat autorka hry

1. **Herní identita:** komu je hra určená, jazyk, název a tón textů.
2. **Pravidla:** jak přesně vypadá tah, kolik je pokusů o hádání a zda se má automaticky vyřazovat podle odpovědi.
3. **Obsah a práva:** povolené postavy, fotky, zvuky, logo a jejich licence. Neodesílej cizí fotografie bez souhlasu lidí na nich.
4. **Schválení vzhledu:** finální barvy, typ postav a to, zda hra působí přehledně i pro cílové hráče.
5. **Online a fotografie:** výslovně schválit až jako samostatnou etapu; obojí pracuje s osobními údaji a přináší provozní náklady.

## Kontrolní body pro tebe

- **Po prototypu:** umí dva noví hráči odehrát kolo bez vysvětlování? Je zřejmé, kdo má právě zařízení?
- **Před více postavami:** jsou otázky férové, srozumitelné a postavy rozmanité, ale nezesměšňující?
- **Před animacemi:** pomáhají orientaci, nebo jen zdržují? Vypadají dobře i při vypnutém zvuku?
- **Před online režimem:** rozumíš tomu, co se ukládá, kdo má odkaz do místnosti a jak se hra ukončí?
- **Před fotkami/AI:** jsou všichni na fotkách dospělí nebo je pro děti doložen souhlas zákonného zástupce? Je jasné, jak data smažou?

## Jak mi zadávat další části a volba modelu

V Codexu vybírej model, který ve svém výběru skutečně vidíš; dostupnost závisí na tvém účtu a pracovním prostoru. Pro větší změny kódu funguje nejlépe **model označený Codex** s vyšším nastavením důkladnosti. OpenAI uvádí Codex model jako vhodný pro dlouhodobější programátorskou práci; pro obecnější tvorbu a práci s obrázky se hodí univerzální pracovní model. [Podrobnosti k modelům](https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex)

| Potřeba | Jak zadat | Doporučená volba |
|---|---|---|
| Nová herní funkce, oprava chyby, připojení online hry | „V repozitáři přidej…; hotovo poznám podle…; otestuj…“ | Codex model, **High** pro větší změnu; Medium pro drobnost |
| Vzhled, obrazovky, texty pravidel | Přilož inspiraci a řekni cílového hráče i co se nemá změnit | Univerzální model s obrazem; pak nech Codex převést návrh do hry |
| Originální ilustrované postavy | Popiš styl, rozměr, rozmanitost a licenci; vyber referenci | Generování obrázků; před použitím vždy vizuálně schval výsledek |
| Plán, priority, porovnání možností | Uveď omezení: čas, rozpočet, publikum | Silnější univerzální model s vyšší důkladností |
| Rutinní úpravy: přejmenování, doplnění dalších 10 postav | Dej ukázku a přesný formát | Rychlejší/úspornější model; výsledek pak zkontroluj |

### Šablona dobrého zadání

> V projektu Hádej kdo? chci přidat **[jednu konkrétní věc]**. Platí pravidlo **[pravidlo]**. Neměň **[co má zůstat]**. Hotovo bude, když **[co si mohu proklikat/ověřit]**. Projdi prosím i mobilní zobrazení.

## Doporučené další zadání

„Zahraj si v prohlížeči tři kola prototypu Hádej kdo? a uprav pouze místa, kde není jasné, kdo má zařízení předat nebo co má hráč udělat dál. Nic dalšího neměň.“

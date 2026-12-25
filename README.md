# SOLID MARKET Nesvady

Dvojjazyčný návrh webu a vizuálnej identity. Stránka funguje bez inštalácie a bez servera. Stačí otvoriť `index.html` v prehliadači. Pripojenie na internet vyžadujú iba externé odkazy na mapu a Facebook.

## Čo ukázať na stretnutí

1. Na žltej úvodnej fotke kliknite na plus pri plechovke. Vyberte dve balenia a vložte ich do košíka.
2. Zavrite košík a prepnite na HU. Cez lupu vyhľadajte „stetec“ alebo „ecset“. Pridajte štetec, vytlačte zoznam alebo ho uložte do PDF.
3. Vráťte jazyk na SK. V ponuke Sortiment otvorte Náradie, prepnite kategóriu a prejdite k otváracím hodinám.
4. V priečinku `brand` otvorte manuál a porovnajte logo na vývesnom štíte, cenovke a príspevku. Zdroj manuálu je v `manual.html`. Pri exporte použite A4 na šírku, tlač pozadí a vypnite hlavičku a pätu prehliadača.

## GitHub Pages

Nahrajte obsah projektu do koreňa repozitára. V Settings → Pages → Build and deployment vyberte Deploy from a branch, zvoľte svoju vetvu a /(root), potom Save. Web používa relatívne odkazy a trasy s #, takže funguje aj v podpriečinku. [Dokumentácia GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

Na samotný web stačia `index.html`, `catalog.js`, `app.js`, `style.css`, priečinok `assets` a SVG súbory v `brand`. PDF, zdroj manuálu a tento návod vynechajte, ak ich nechcete zverejniť. Samostatná prezentačná kópia Solid-Market.html je iba snímka verzie a po úprave zdrojov sa neaktualizuje.

## Pred zverejnením

- Skontrolujte so správcom predajne adresu, odkaz na Facebook, telefón a hlavne sobotné hodiny. Nastavenia sú v `catalog.js`. [Otváracie hodiny](https://otvaracie-hodiny-sk.sk/prevadzka/solid-market-nesvady) uvádzajú 0905 692 743 a sobotu od 7.30. [Cylex](https://www.cylex.sk/nesvady/solid%2Bmarket%2Bnesvady%2Bs.r.o-11049652.html) uvádza 0911 274 352 a od 8.00. Web zatiaľ používa prvú verziu.
- Overte kategórie a formulácie s predajňou. Maďarské texty dajte pred tlačou prečítať miestnemu rodenému hovoriacemu. Produktové obrázky aj úvodný záber sú vytvorené pre návrh. Nahraďte ich vlastnými fotografiami predajne a skutočných položiek.
- Ceny, parametre a identifikátory sú ukážkové. Web neodosiela objednávky, neprijíma platby a neuvádza stav zásob. Jazyk a obsah zoznamu ukladá lokálne v prehliadači, ak to jeho nastavenia dovoľujú. Stránka obsahuje noindex pre koncept. Pred ostrým spustením ho odstráňte. Noindex neobmedzuje verejný prístup.
- Písmo Montserrat je priložené s licenciou v `assets/fonts/OFL.txt`. Logo je v krivkách vo farebnej, jednofarebnej a inverznej verzii. Pred výrobou označenia predajne preverte dostupnosť značky a urobte skúšobnú tlač.

## Neskoršie prepojenie s pokladňou

Prvým krokom je od dodávateľa získať vzor exportu alebo popis API. Katalóg je oddelený od zobrazenia v `catalog.js`. Pre každú položku sa používa stabilné SKU, kategória, číslo obrázka v mriežke 4 × 4, cena v centoch a dvojjazyčný názov a variant. V aplikácii sú vybrané produkty na úvode a body na fotografii naviazané na ukážkové SKU. Pri výmene katalógu treba premapovať aj tieto odkazy a zmeniť obrázky.

Pre prvú verziu stačí jednosmerný export verejných údajov. Pri živom prepojení má API kľúče spravovať oddelený server. GitHub Pages slúži iba na statickú časť. Objednávky, overenie cien a skladu a platby si vyžiadajú samostatnú implementáciu.


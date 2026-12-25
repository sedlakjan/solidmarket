// Ukážkové údaje. Identifikátor ostáva rovnaký pri zmene jazyka aj ceny.
// Neskorší import z pokladne má posielať ceny v eurocentoch.
window.SOLID = {
  store: {
    address: "Novozámocká 1, 946 51 Nesvady",
    phone: "+421 905 692 743",
    hours: ["07:30 – 17:00", "07:30 – 12:00"],
    facebook: "https://www.facebook.com/p/SOLID-MARKET-Nesvady-61589681775391/",
    directions: "https://www.google.com/maps/dir/?api=1&destination=SOLID%20MARKET%2C%20Novoz%C3%A1mock%C3%A1%201%2C%20Nesvady&destination_place_id=ChIJOwOOUlEHa0cRqo8HbZJ1BJc"
  },
  categories: [
    {id:"farby", sk:"Farby a laky", hu:"Festékek és lakkok", color:"#e4edff"},
    {id:"naradie", sk:"Náradie", hu:"Szerszámok", color:"#fff0ce"},
    {id:"zahrada", sk:"Záhrada", hu:"Kert", color:"#e4f0de"},
    {id:"domacnost", sk:"Domácnosť", hu:"Háztartás", color:"#dff3f4"}
  ],
  // sku, kategória, obrázok, cena, názov SK, názov HU, variant SK, variant HU
  products: [
    ["F01","farby",0,1290,"Univerzálna farba","Univerzális festék","Kráľovská modrá · 0,75 l","Királykék · 0,75 l"],
    ["N01","naradie",1,5990,"Aku vŕtačka","Akkus fúrócsavarozó","18 V · s batériou","18 V · akkumulátorral"],
    ["Z01","zahrada",2,1690,"Kovová krhla","Fém locsolókanna","Šalviová zelená · 5 l","Zsályazöld · 5 l"],
    ["D01","domacnost",3,249,"Čistič na okná","Ablaktisztító","S rozprašovačom · 500 ml","Szórófejjel · 500 ml"],
    ["F02","farby",4,320,"Plochý štetec","Lapos ecset","Drevená rukoväť · 60 mm","Fa nyél · 60 mm"],
    ["N02","naradie",5,1090,"Tesárske kladivo","Ácskalapács","Drevená násada · 450 g","Fa nyél · 450 g"],
    ["Z02","zahrada",6,890,"Záhradné nožnice","Metszőolló","Na strihanie konárov · 20 cm","Ágak metszéséhez · 20 cm"],
    ["D02","domacnost",7,299,"Utierky z mikrovlákna","Mikroszálas törlőkendők","30 × 30 cm · 4 ks","30 × 30 cm · 4 db"],
    ["F03","farby",8,590,"Maliarsky valček","Festőhenger","S rúčkou · 18 cm","Nyéllel · 18 cm"],
    ["N03","naradie",9,490,"Zvinovací meter","Mérőszalag","S aretáciou · 5 m","Rögzíthető · 5 m"],
    ["Z03","zahrada",10,450,"Záhradná lopatka","Ültetőlapát","Nehrdzavejúca oceľ · 30 cm","Rozsdamentes acél · 30 cm"],
    ["D03","domacnost",11,159,"Gumové rukavice","Gumikesztyű","Veľkosť M · 1 pár","M-es méret · 1 pár"],
    ["F04","farby",12,279,"Maliarska páska","Maszkolószalag","Papierová · 38 mm × 50 m","Papír · 38 mm × 50 m"],
    ["N04","naradie",13,799,"Kombinované kliešte","Kombinált fogó","Pogumované rukoväti · 180 mm","Gumírozott markolat · 180 mm"],
    ["Z04","zahrada",14,399,"Hlinený kvetináč","Agyag virágcserép","Terakota · Ø 17 cm","Terrakotta · Ø 17 cm"],
    ["D04","domacnost",15,289,"Kefa na čistenie","Súrolókefe","Drevená · 16 cm","Fa · 16 cm"]
  ].map(([sku,category,image,cents,sk,hu,skSpec,huSpec]) =>
    ({sku,category,image,cents,sk,hu,spec:{sk:skSpec,hu:huSpec}}))
};


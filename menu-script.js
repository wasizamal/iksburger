/* =====================
   INIT NAVBAR & FOOTER
===================== */
function initNavbar() {
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("nav-menu");
    const dropdownToggles = document.querySelectorAll(".dropdown-toggle");

    /* HAMBURGER MENU */
    hamburger?.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
    });

    /* HAMBURGER KEYBOARD */
    hamburger?.addEventListener("keydown", e => {
        if (e.key === "Enter") hamburger.click();
    });

    /* DROPDOWN MULTIPLI (Location + Altro) */
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener("click", (e) => {
            e.stopPropagation(); // evita chiusura immediata

            const menu = toggle.nextElementSibling;
            const isOpen = menu.classList.contains("active");

            // Chiudi tutti gli altri dropdown
            document.querySelectorAll(".dropdown-menu").forEach(m => {
                m.classList.remove("active");
            });
            dropdownToggles.forEach(t => {
                t.setAttribute("aria-expanded", "false");
            });

            // Apri quello cliccato
            if (!isOpen) {
                menu.classList.add("active");
                toggle.setAttribute("aria-expanded", "true");
            }
        });
    });

    /* CHIUDI DROPDOWN CLICCANDO FUORI */
    document.addEventListener("click", () => {
        document.querySelectorAll(".dropdown-menu").forEach(m => {
            m.classList.remove("active");
        });
        dropdownToggles.forEach(t => {
            t.setAttribute("aria-expanded", "false");
        });
    });

    /* CHIUDI MENU MOBILE QUANDO CLICCHI UN LINK */
    document.querySelectorAll(".nav-menu a").forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("active");
            hamburger.classList.remove("active");
        });
    });
}

/* AVVIO */
document.addEventListener("DOMContentLoaded", initNavbar);



/* =====================
   MENU DATA
===================== */
const menuData = {
  manzo: [
    {title:"IKS BEEF", price:"Menu: 9,90€ / Singolo: 7,10€", desc:"Pan brioche, 2 smash burger, formaggio, insalata, cetriolini, cipolla caramellata, jalapenos e salsa burger.", img:"IMG_NEW/Panini/Manzo/IKS MANZO.jpg"},
    {title:"BBQ BEEF", price:"Menu: 10,50€ / Singolo: 7,50€", desc:"Pan brioche, 2 smash burger, formaggio, bacon di tacchino (halal), insalata, cipolla, salsa burger e BBQ.", img:"IMG_NEW/Panini/Manzo/BBQ.jpg"},
    {title:"COMBO MIX", price:"Menu: 9,90€ / Singolo: 7,10€", desc:"Pan brioche, 1 smash burger, 1 pollo fritto, formaggio, insalata, pomodoro e salsa burger.", img:"IMG_NEW/Panini/Pollo/COMBO.jpg"},
    {title:"BLQ BEEF", price:"Menu: 11,50€ / Singolo: 8,50€", desc:"Pan brioche, 2 smash burger, formaggio, uovo occhio di bue, frittella di patate, insalata, cipolla e salsa burger.", img:"IMG_NEW/Panini/Manzo/BLQ.jpg"},
    {title:"BUONO BEEF", price:"Menu: 10,90€ / Singolo: 8,10€", desc:"Pan brioche, 2 smash burger, formaggio, anelli di cipolla, bacon di tacchino (halal), insalata e salsa burger.", img:"IMG_NEW/Panini/Manzo/CRUNCHY BEEF.jpg"},
    {title:"DR BEEF", price:"Menu: 9,90€ / Singolo: 7,10€", desc:"Pan brioche, 2 smash burger, formaggio, insalata, cetriolini, cipolla, pomodoro e formaggio fuso con siringa.", img:"IMG_NEW/Panini/Manzo/DR BEEF.jpg"},
    {title:"TRIPLE CHEESE", price:"Menu: 12,90€ / Singolo: 9,90€", desc:"Pan brioche, 3 smash burger, formaggio, insalata, cipolla, pomodoro, jalapenos e salsa burger.", img:"IMG_NEW/Panini/Manzo/TRIPLE CHEESE.jpg"},
    {title:"VEGGIE", price:"Menu: 9,70€ / Singolo: 6,90€", desc:"Pan brioche, burger vegetariano, formaggio, pomodoro, insalata, e salsa burger.", img:"IMG_NEW/Panini/VEGGIE BURGER.jpg"},
  ],

  pollo: [
    {title:"IK'S CHICKEN", price:"Menu: 9,90€ / Singolo: 7,10€", desc:"Pane sesamo, pollo fritto, formaggio, insalata, cipolla caramellata, jalapenos e salsa burger.", img:"IMG_NEW/Panini/Pollo/IKS POLLO.jpg"},
    {title:"ZINGER", price:"Menu: 9,50€ / Singolo: 6,70€", desc:"Pane sesamo, pollo fritto, formaggio, insalata, cipolla, pomodoro e salsa maionese.", img:"IMG_NEW/Panini/Pollo/SMOKY.jpg"},
    {title:"ROYAL CHICKEN", price:"Menu: 9,90€ / Singolo: 7,10€", desc:"Pane sesamo, pollo fritto, formaggio, frittella di patata, insalata, cipolla, pomodoro, jalapenos e salsa burger.", img:"IMG_NEW/Panini/Pollo/ROOSTER STACK.jpg"},
    {title:"BBQ CHICKEN", price:"Menu: 10,50€ / Singolo: 7,50€", desc:"Pane sesamo, pollo fritto, formaggio, bacon di tacchino (halal), insalata, cipolla, salsa burger e BBQ.", img:"IMG_NEW/Panini/Pollo/SMOKY.jpg"},
    {title:"PERI GRILL CHICKEN", price:"Menu: 9,90€ / Singolo: 7,10€", desc:"Pane sesamo, pollo grigliato, formaggio, insalata, cipolla e salsa burger.", img:"IMG_NEW/Panini/Pollo/GRILL CHICKEN.jpg"},
    {title:"DYNAMITE CHICKEN", price:"Menu: 9,50€ / Singolo: 6,70€", desc:"Pane sesamo, pollo fritto, formaggio, insalata e salsa dynamite.", img:"IMG_NEW/Panini/Pollo/FLAMIN.jpg"},
    {title:"HOT CHICKEN", price:"Menu: 9,90€ / Singolo: 7,10€", desc:"Pane rosso, pollo fritto con salsa spicy, formaggio, insalata, cipolla, pomodoro e salsa ketchup piccante.", img:"IMG_NEW/Panini/Pollo/SPICY DIP.jpg"},
    {title:"EGG SHAMI BURGER", price:"Menu: 10,90€ / Singolo: 8,10€", desc:"Pane baguette, shami pollo, uovo strapazzato, insalata, cipolla, pomodoro, salsa ketchup, mayo e salsa yogurt.", img:"IMG_NEW/Wrap/CHICHKEN WRAP.jpg"}
  ],

  "salva-euro": [
    {title:"HAMBURGER", price:"3,50€", desc:"Pane, smash burger, salsa burger e cipolla.", img:"IMG_NEW/Panini/Manzo/IKS MANZO.jpg"},
    {title:"CHICKEN BURGER", price:"3,50€", desc:"Pane, pollo fritto croccante, insalata e salsa maionese.", img:"IMG_NEW/Panini/Pollo/IKS POLLO.jpg"}
  ],

  wraps: [
    {title:"CHICKEN WRAPS", price:"Menu: 9,70€ / Singolo: 7,10€", desc:"Piadina, pollo fritto, formaggio, insalata, cipolla, pomodoro, salsa bianca e salsa dynamite.", img:"IMG_NEW/Wrap/CHICHKEN WRAP.jpg"},
    {title:"GRILL WRAPS", price:"Menu: 9,70€ / Singolo: 7,10€", desc:"Piadina, pollo grigliato, formaggio, patatine, insalata, cipolla, salsa yogurt e salsa dynamite.", img:"IMG_NEW/Wrap/GRILL WRAP.jpg"},
    {title:"BEEF WRAPS", price:"Menu: 9,90€ / Singolo: 7,10€", desc:"Piadina, smash burger, formaggio, patatine, insalata, cipolla, salsa yogurt e salsa dynamite.", img:"IMG_NEW/Wrap/BEEF WRAP.jpg"}
  ],

  box: [
    {title:"CHICKEN RICE BOX", price:"8,90€", desc:"Pollo grigliato, riso basmati, insalata, cipolla, pomodoro e salsa ketchup, dynamite e yogurt.", img:"IMG_NEW/Box/Rice.jpg"},
    {title:"CHICKEN FRIES BOX", price:"8,90€", desc:"Pollo grigliato, patatine fritte, insalata, cipolla, pomodoro e salsa ketchup, dynamite e yogurt.", img:"IMG_NEW/Box/Grill.jpg"},
    {title:"LOADED BOX", price:"8,90€", desc:"Patatine fritte, maionese, pollo fritto, mozzarella, peperoni, olive, ketchup e salsa dynamite.", img:"IMG_NEW/Box/Loaded.jpg"},
    {title:"SMASH SALAD <span class='price-badge'>NEW!</span>", price:"9,10€", desc:"2 smash, formaggio, insalata, cetriolini e salsa burger.", img:"IMG_NEW/Box/Rice.jpg"},
    {title:"MUNCH BOX", price:"13,90€", desc:"Burger a scelta (IK's Chicken - IK's Beef), patatine, 2 pz chicken wings, 5pz pollo fritto, 2 salse a scelta e bibita.", img:"IMG_NEW/Altro/SNACKS.jpg"}
  ],

  snacks: [
    {title:"PATATINE", price:"3,20€", desc:"Patatine fritte classiche, dorate e croccanti.", img:"IMG_NEW/Snacks/CHIPS.jpg"},
    {title:"PATATINE CURLY", price:"3,80€", desc:"Patatine speziate a spirale super croccanti.", img:"IMG_NEW/Snacks/CURLY.jpg"},
    {title:"PATATINE CHEESE", price:"4,60€", desc:"Patatine fritte con ricca colata di formaggio cheddar fuso.", img:"IMG_NEW/Snacks/CHEESE.jpg"},
    {title:"ONION RINGS (6 PZ)", price:"5,10€", desc:"Anelli di cipolla pastellati e dorati.", img:"IMG_NEW/Snacks/ONION.jpg"},
    {title:"CHICKEN WINGS", price:"5pz: 4,90€ / 8pz: 6,90€", desc:"Alette di pollo fritte marinate e croccanti.", img:"IMG_NEW/Snacks/POLLO 2.jpg"},
    {title:"SPICY WINGS", price:"5pz: 5,10€ / 8pz: 7,20€", desc:"Alette di pollo piccanti con panatura speziata.", img:"IMG_NEW/Snacks/HABANERO.jpg"},
    {title:"NUGGETS", price:"5pz: 4,90€ / 8pz: 6,90€", desc:"Bocconcini di pollo dorati e teneri.", img:"IMG_NEW/Snacks/NUGGETS.jpg"},
    {title:"POLLO FRITTO (250G)", price:"6,90€", desc:"250 grammi di tenero pollo fritto croccante.", img:"IMG_NEW/Snacks/POLLO 1.jpg"},
    {title:"MINI MEAL", price:"7,00€", desc:"4 nuggets, patatine e succo di frutta.", img:"IMG_NEW/Snacks/NUGGETS.jpg"},
    {title:"JUNIOR MEAL", price:"7,00€", desc:"Hamburger, patatine e succo di frutta.", img:"IMG_NEW/Panini/Manzo/IKS MANZO.jpg"}
  ],

  salse: [
    {title:"KETCHUP", price:"0,40€", desc:"Salsa classica a base di pomodoro.", img:"IMG_NEW/Salse/rossa 2.jpg"},
    {title:"MAIONESE", price:"0,40€", desc:"Maionese ricca e vellutata.", img:"IMG_NEW/Salse/Mayo.jpg"},
    {title:"YOGURT", price:"0,40€", desc:"Salsa fresca allo yogurt ed erbe aromatiche.", img:"IMG_NEW/Salse/bianca 1.jpg"},
    {title:"GARLIC", price:"0,40€", desc:"Salsa cremosa con un tocco d'aglio delicato.", img:"IMG_NEW/Salse/gialla 1.jpg"},
    {title:"MANGO C.", price:"0,40€", desc:"Salsa speciale al mango con sfumature al curry.", img:"IMG_NEW/Salse/gialla 1.jpg"},
    {title:"BBQ", price:"0,40€", desc:"Salsa barbecue affumicata e speziata.", img:"IMG_NEW/Salse/BBQ.jpg"},
    {title:"PICCANTE", price:"0,40€", desc:"Salsa al peperoncino per gli amanti del gusto forte.", img:"IMG_NEW/Salse/rossa 1.jpg"},
    {title:"DYNAMITE", price:"0,40€", desc:"Iconica salsa piccante e cremosa IK'S Dynamite.", img:"IMG_NEW/Salse/rosa 1.jpg"},
    {title:"CHEDDAR", price:"1,00€", desc:"Cremosa salsa al formaggio Cheddar fuso.", img:"IMG_NEW/Salse/salsa DR.jpg"},
  ],

  shakes: [
    {title:"OREO", price:"4,90€", desc:"Oreo, cioccolato, panna.", img:"IMG_NEW/Shakes/OREO 2.jpg"},
    {title:"KINDER BUENO", price:"4,90€", desc:"Kinder Bueno, cioccolato, panna.", img:"IMG_NEW/Shakes/BUENO.jpg"},
    {title:"BANANA", price:"4,90€", desc:"Banana fresca, cioccolato, panna.", img:"IMG_NEW/Shakes/Special.jpg"},
    {title:"BISCOFF", price:"4,90€", desc:"Biscotto Lotus Biscoff, caramello, panna.", img:"IMG_NEW/Shakes/LOTUS.jpg"},
    {title:"BUENO BLISS", price:"5,90€", desc:"Kinder Bueno, banana, caramello, panna.", img:"IMG_NEW/Shakes/BUENO.jpg"},
    {title:"BERRY TWIST", price:"5,50€", desc:"Fragola, biscotto Oreo, cioccolato, panna.", img:"IMG_NEW/Shakes/BERRY.jpg"},
    {title:"LOTUS BLISS", price:"5,50€", desc:"Lotus, banana, cioccolato, panna.", img:"IMG_NEW/Shakes/LOTUS.jpg"},
    {title:"MANGO", price:"4,90€", desc:"Mango esotico, caramello, panna.", img:"IMG_NEW/Shakes/MANGO.jpg"}
  ],

  pizze: [
    {title:"Margherita", price:"", desc:"Salsa pizza e mozzarella.", img:"immagini/Menu/z001.png"},
    {title:"Peri Peri", price:"", desc:"Salsa peri peri, mozzarella, olive e pollo peri.", img:"immagini/Menu/z002.png"},
    {title:"Tikka", price:"", desc:"Salsa pizza, mozzarella, chicken tikka, olive, peperoni e mais.", img:"immagini/Menu/z003.png"},
    {title:"Spicy Bite", price:"", desc:"Salsa pizza piccante, mozzarella, chicken fajita, cipolla, olive e peperoni.", img:"immagini/Menu/z004.png"},
    {title:"IK’S Special", price:"", desc:"Salsa IK’S, mozzarella, pollo e olive.", img:"immagini/Menu/z005.png"},
    {title:"Dr. Pizza", price:"", desc:"Salsa alla panna, mozzarella e chicken balti, servita con siringa di formaggio.", img:"immagini/Menu/z006.png"},
    {title:"Pepperoni", price:"", desc:"Salsa pizza, mozzarella e salame halal.", img:"immagini/Menu/z007.png"},
    {title:"Veggie", price:"", desc:"Salsa pizza, mozzarella, peperoni, cipolla, mais, funghi e olive.", img:"immagini/Menu/z008.png"},
    {title:"Tonno Cipolla", price:"", desc:"Salsa pizza, mozzarella, tonno e cipolla.", img:"immagini/Menu/z009.png"},
    {title:"Beef Pizza", price:"", desc:"Salsa pizza, mozzarella e carne di manzo macinata.", img:"immagini/Menu/z010.png"}
  ],

  dessert: [
    {title:"CHURROS 5 PZ CON NUTELLA", price:"", desc:"5 churros caldi cosparsi di zucchero e serviti con Nutella.", img:"IMG_NEW/Desserts/CHURROS SCATOLA.jpg"},
    {title:"CHURROS BITE 5 PZ", price:"", desc:"Bocconcini di churros serviti con gelato cremoso.", img:"IMG_NEW/Desserts/Gelato.jpg"},
    {title:"DONUTS CIOCCOLATO", price:"", desc:"Ciambella americana soffice con glassa al cioccolato.", img:"IMG_NEW/Desserts/DONUTS.jpg"},
    {title:"CHEESECAKE", price:"", desc:"Cheesecake con base croccante e crema morbida ai frutti di bosco.", img:"IMG_NEW/Desserts/CHEESECAKE.jpg"},
    {title:"BROWNIES", price:"", desc:"Trancio di brownie al cioccolato fondente.", img:"IMG_NEW/Desserts/BROWNIES.jpg"},
  ],

  bibite: [
    {title:"COCA COLA", price:"", desc:"In lattina da 33cl.", img:"IMG_NEW/Drinks/COCA.jpg"},
    {title:"COCA ZERO", price:"", desc:"In lattina da 33cl, senza zuccheri.", img:"IMG_NEW/Drinks/COCA ZERO.jpg"},
    {title:"PEPSI", price:"", desc:"In lattina da 33cl.", img:"IMG_NEW/Drinks/PEPSI.jpg"},
    {title:"SPRITE", price:"", desc:"In lattina da 33cl al gusto di limone.", img:"IMG_NEW/Drinks/SPRITE.jpg"},
    {title:"FANTA", price:"", desc:"In lattina da 33cl al gusto di arancia.", img:"IMG_NEW/Drinks/FANTA.jpg"},
    {title:"THE PESCA", price:"", desc:"Tè freddo alla pesca da 33cl.", img:"IMG_NEW/Drinks/THE PESCA.jpg"},
    {title:"THE LIMONE", price:"", desc:"Tè freddo al limone da 33cl.", img:"IMG_NEW/Drinks/THE LIMONE.jpg"},
    {title:"ACQUA NATURALE", price:"", desc:"Acqua minerale naturale da 50cl.", img:"IMG_NEW/Drinks/ACQUA.jpg"},
    {title:"ACQUA FRIZZANTE", price:"", desc:"Acqua minerale frizzante da 50cl.", img:"IMG_NEW/Drinks/ACQUA FRIZ.jpg"},
    {title:"STRAWBERRY LEMONADE", price:"", desc:"Limonata artigianale alla fragola.", img:"IMG_NEW/Drinks/DRINK 2.jpg"},
    {title:"FIZZY BLUE", price:"", desc:"Bibita speciale e rinfrescante al gusto Blue Curacao.", img:"IMG_NEW/Drinks/DRINK 3.jpg"},
    {title:"MANGO FRESH", price:"", desc:"Bibita tropicale al mango.", img:"IMG_NEW/Drinks/DRINK 1.jpg"},
  ]
};

const aggiuntiData = [
  {name: "BACON", price: "+1,00€"},
  {name: "ONION RINGS", price: "+1,00€"},
  {name: "FRITTELLA DI PATATE", price: "+1,50€"},
  {name: "CIPOLLA CARAM.", price: "+0,50€"},
  {name: "JALAPENOS", price: "+0,50€"},
  {name: "UOVO", price: "+1,00€"}
];

/* =====================
   GENERA MENU + POP-UP
===================== */
function generateMenu() {
    for(const section in menuData){
        const container = document.querySelector(`#${section} .menu-items`);
        if(!container) continue;
        container.innerHTML = ""; // reset
        menuData[section].forEach(item=>{
            const div=document.createElement("div");
            div.classList.add("menu-item");
            div.dataset.title=item.title;
            div.dataset.desc=item.desc;
            div.dataset.img=item.img;
            div.dataset.price=item.price || "";

            const priceHtml = item.price ? `<div class="menu-price">${item.price}</div>` : '';

            div.innerHTML=`
                <img src="${item.img}" alt="${item.title.replace(/<[^>]*>/g, '')}">
                <div class="menu-content">
                    <h3>${item.title}</h3>
                    <p>${item.desc}</p>
                    ${priceHtml}
                </div>
            `;
            container.appendChild(div);
        });
    }

    // Render Aggiunti / Extras
    const aggiuntiContainer = document.getElementById("aggiunti-container");
    if (aggiuntiContainer) {
        aggiuntiContainer.innerHTML = "";
        aggiuntiData.forEach(extra => {
            const card = document.createElement("div");
            card.classList.add("aggiunti-card");
            card.innerHTML = `
                <span class="aggiunti-name">${extra.name}</span>
                <span class="aggiunti-price">${extra.price}</span>
            `;
            aggiuntiContainer.appendChild(card);
        });
    }

    // POP-UP
    const modal=document.getElementById("menu-modal");
    const modalImg=document.getElementById("modal-img");
    const modalTitle=document.getElementById("modal-title");
    const modalPrice=document.getElementById("modal-price");
    const modalDesc=document.getElementById("modal-desc");
    const modalClose=modal?.querySelector(".menu-modal-close");

    document.querySelectorAll(".menu-item").forEach(item=>{
        item.addEventListener("click", ()=>{
            if (modalImg) {
                modalImg.src=item.dataset.img;
                modalImg.alt=item.dataset.title.replace(/<[^>]*>/g, " ");
            }
            if (modalTitle) modalTitle.innerHTML=item.dataset.title;
            if (modalPrice) {
                if (item.dataset.price) {
                    modalPrice.innerHTML = item.dataset.price;
                    modalPrice.style.display = "inline-flex";
                } else {
                    modalPrice.style.display = "none";
                }
            }
            if (modalDesc) modalDesc.textContent=item.dataset.desc;
            if (modal) modal.style.display="flex";
        });
    });

    modalClose?.addEventListener("click", ()=>modal.style.display="none");
    window.addEventListener("click", e=>{ if(e.target===modal) modal.style.display="none"; });
}

/* =====================
   MENU CAROUSEL
===================== */
function initMenuCarousel(){
    const menuButtons=document.querySelectorAll(".menu-btn");
    menuButtons.forEach(btn=>{
        btn.addEventListener("click", ()=>{
            menuButtons.forEach(b=>b.classList.remove("active"));
            btn.classList.add("active");
            const section=document.getElementById(btn.dataset.target);
            if(section){
                const topPos=section.getBoundingClientRect().top+window.scrollY-90;
                window.scrollTo({top:topPos,behavior:"smooth"});
            }
        });
    });
}

/* =====================
   INIT
===================== */
document.addEventListener("DOMContentLoaded", () => {
    generateMenu();
    initMenuCarousel();
});

Promise.all([
    fetch("navbar.html").then(r=>r.text()).then(data=>{
        const nav = document.getElementById("navbar");
        if (nav) nav.innerHTML = data;
    }).catch(err=>console.warn("Navbar load error:", err)),
    fetch("footer.html").then(r=>r.text()).then(data=>{
        const footer = document.getElementById("footer");
        if (footer) footer.innerHTML = data;
    }).catch(err=>console.warn("Footer load error:", err))
]).then(()=>{
    initNavbar();
});

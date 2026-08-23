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
   HERO SLIDER
===================== */
function initHeroSlider() {
    const heroSlides = document.querySelectorAll(".hero-slide");
    const heroDots = document.querySelectorAll(".dot");
    let currentSlide = 0;
    const heroPrev = document.querySelector(".hero-prev");
    const heroNext = document.querySelector(".hero-next");
    let heroInterval;

    function showSlide(index){
        heroSlides.forEach((slide,i)=>{
            slide.classList.toggle("active", i===index);
            heroDots[i].classList.toggle("active", i===index);
        });
        currentSlide=index;
    }

    heroPrev?.addEventListener("click", ()=>{ showSlide((currentSlide-1+heroSlides.length)%heroSlides.length); resetHeroInterval(); });
    heroNext?.addEventListener("click", ()=>{ showSlide((currentSlide+1)%heroSlides.length); resetHeroInterval(); });

    heroDots.forEach((dot,i)=>{ dot.addEventListener("click", ()=>{ showSlide(i); resetHeroInterval(); }); });

    // Swipe mobile
    let touchStartX=0, touchEndX=0;
    const heroSlider=document.querySelector(".hero-slider");
    heroSlider?.addEventListener("touchstart", e=>{ touchStartX=e.changedTouches[0].screenX; });
    heroSlider?.addEventListener("touchend", e=>{
        touchEndX=e.changedTouches[0].screenX;
        if(touchEndX<touchStartX-50) heroNext?.click();
        if(touchEndX>touchStartX+50) heroPrev?.click();
    });

    function startHeroInterval(){ heroInterval=setInterval(()=>heroNext?.click(),5000); }
    function resetHeroInterval(){ clearInterval(heroInterval); startHeroInterval(); }

    if(heroSlides.length>0) startHeroInterval();
}

/* =====================
   PRODUCT CAROUSEL
===================== */
function initCarousel() {
    const track = document.querySelector(".carousel-track");
    const prevBtn = document.querySelector(".carousel-prev");
    const nextBtn = document.querySelector(".carousel-next");
    const carouselItems = Array.from(document.querySelectorAll(".carousel-item"));

    if (!track || carouselItems.length === 0) return;

    let itemWidth = carouselItems[0].getBoundingClientRect().width + 16; // gap
    let currentPos = 0;

    // ---- TOUCH VARIABLES ----
    let startX = 0;
    let endX = 0;
    let isDragging = false;

    function getScrollItems() {
        if (window.innerWidth < 768) return 1;
        if (window.innerWidth < 1024) return 1;
        return 1;
    }

    function moveCarousel(direction) {
        const scrollItems = getScrollItems();
        const scrollAmount = itemWidth * scrollItems;
        const trackWidth = track.scrollWidth / 2; // se hai duplicato gli item

        if (direction === "next") {
            currentPos += scrollAmount;
            if (currentPos >= trackWidth) currentPos = 0;
        } else {
            currentPos -= scrollAmount;
            if (currentPos < 0) currentPos = trackWidth - scrollAmount;
        }

        track.style.transition = "transform 0.4s ease";
        track.style.transform = `translateX(-${currentPos}px)`;
    }

    // ---- BUTTON EVENTS ----
    nextBtn?.addEventListener("click", () => moveCarousel("next"));
    prevBtn?.addEventListener("click", () => moveCarousel("prev"));

    setInterval(() => moveCarousel("next"), 4000);

    // ---- TOUCH EVENTS ----
    track.addEventListener("touchstart", (e) => {
        startX = e.touches[0].clientX;
        isDragging = true;
        track.style.transition = "none";
    });

    track.addEventListener("touchmove", (e) => {
        if (!isDragging) return;

        endX = e.touches[0].clientX;
        const diff = startX - endX;

        track.style.transform = `translateX(-${currentPos + diff}px)`;
    });

    track.addEventListener("touchend", () => {
        if (!isDragging) return;

        const diff = startX - endX;
        const threshold = 50; // distanza minima swipe

        track.style.transition = "transform 0.4s ease";

        if (diff > threshold) {
            moveCarousel("next");
        } else if (diff < -threshold) {
            moveCarousel("prev");
        } else {
            // ritorna alla posizione originale
            track.style.transform = `translateX(-${currentPos}px)`;
        }

        isDragging = false;
    });

    // ---- RESIZE ----
    window.addEventListener("resize", () => {
        itemWidth = carouselItems[0].getBoundingClientRect().width + 16;
    });
}

/* =====================
   INIT ALL AFTER NAVBAR/FOOTER LOAD
===================== */
document.addEventListener("DOMContentLoaded", () => {
    initHeroSlider();
    initCarousel();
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
]).then(()=> {
    initNavbar();
    if (typeof initMenuSections === "function") {
        initMenuSections();
    }
});

/* =====================
   PRIVACY & COOKIE POLICY (IUBENDA)
===================== */
window._iub = window._iub || [];

window._iub.csConfiguration = {
    askConsentAtCookiePolicyUpdate: true,
    floatingPreferencesButtonCaptionColor: "#6C141400",
    floatingPreferencesButtonDisplay: "anchored-bottom-left",
    perPurposeConsent: true,
    siteId: 3630298,
    whitelabel: false,
    cookiePolicyId: 56117062,
    banner: {
        acceptButtonDisplay: true,
        backgroundOverlay: true,
        closeButtonRejects: true,
        customizeButtonDisplay: true,
        explicitWithdrawal: true,
        listPurposes: true,
        position: "bottom",
        showTitle: false
    }
};

window._iub.csLangConfiguration = {
    it: {
        cookiePolicyId: 56117062
    }
};

// Script autoblocking
const autoblockingScript = document.createElement("script");
autoblockingScript.src = "https://cs.iubenda.com/autoblocking/3630298.js";
autoblockingScript.type = "text/javascript";
document.head.appendChild(autoblockingScript);

// Script principale iubenda
const iubendaScript = document.createElement("script");
iubendaScript.src = "https://cdn.iubenda.com/cs/iubenda_cs.js";
iubendaScript.charset = "UTF-8";
iubendaScript.async = true;

autoblockingScript.onload = () => {
    document.head.appendChild(iubendaScript);
};

/* =====================
   PUBBLICITÀ FULLSCREEN (UNA SOLA VOLTA)
===================== */
document.addEventListener("DOMContentLoaded", () => {

    // Controlla se è già stata mostrata
    const adAlreadyShown = localStorage.getItem("fullscreen_ad_shown");

    if (!adAlreadyShown) {

        // Overlay fullscreen
        const overlay = document.createElement("div");

        overlay.style.position = "fixed";
        overlay.style.top = "0";
        overlay.style.left = "0";
        overlay.style.width = "100vw";
        overlay.style.height = "100vh";
        overlay.style.backgroundColor = "rgba(0,0,0,0.9)";
        overlay.style.display = "flex";
        overlay.style.justifyContent = "center";
        overlay.style.alignItems = "center";
        overlay.style.zIndex = "999999";

        // Immagine
        const img = document.createElement("img");

        // Cambia il percorso se necessario
        img.src = "./IMG_NEW/Altro/Pubblicita.png";

        img.style.maxWidth = "90%";
        img.style.maxHeight = "90%";
        img.style.objectFit = "contain";
        img.style.borderRadius = "12px";
        img.style.boxShadow = "0 0 30px rgba(0,0,0,0.5)";

        // Bottone chiusura
        const closeBtn = document.createElement("button");

        closeBtn.innerHTML = "✕";

        closeBtn.style.position = "absolute";
        closeBtn.style.top = "20px";
        closeBtn.style.right = "20px";
        closeBtn.style.fontSize = "30px";
        closeBtn.style.background = "white";
        closeBtn.style.border = "none";
        closeBtn.style.borderRadius = "50%";
        closeBtn.style.width = "50px";
        closeBtn.style.height = "50px";
        closeBtn.style.cursor = "pointer";

        // Chiusura
        closeBtn.addEventListener("click", () => {
            overlay.remove();

            // Salva che è già stata mostrata
            localStorage.setItem("fullscreen_ad_shown", "true");
        });

        // Assemblaggio
        overlay.appendChild(img);
        overlay.appendChild(closeBtn);

        document.body.appendChild(overlay);
    }

});

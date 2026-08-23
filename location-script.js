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
   INIT TUTTO DOPO NAVBAR/FOOTER
===================== */
Promise.all([
    fetch("navbar.html").then(r=>r.text()).then(data=>document.getElementById("navbar").innerHTML=data),
    fetch("footer.html").then(r=>r.text()).then(data=>document.getElementById("footer").innerHTML=data)
]).then(()=>{
    if (typeof generateMenu === "function") {
        generateMenu();
    }
    if (typeof initMenuCarousel === "function") {
        initMenuCarousel();
    }
    initNavbar();
});

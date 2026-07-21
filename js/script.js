/*==========================================================
    MENÚ MÓVIL
==========================================================*/

const menuButton = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");
const menuIcon = menuButton.querySelector("i");

menuButton.addEventListener("click", () => {

    navbar.classList.toggle("active");

    if (navbar.classList.contains("active")) {

        menuIcon.classList.remove("ri-menu-line");
        menuIcon.classList.add("ri-close-line");

    } else {

        menuIcon.classList.remove("ri-close-line");
        menuIcon.classList.add("ri-menu-line");

    }

});


/*==========================================================
    HEADER + BOTÓN VOLVER ARRIBA
==========================================================*/

const header = document.querySelector(".header");
const backToTop = document.querySelector(".back-to-top");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

    if (window.scrollY > 300) {

        backToTop.style.display = "flex";

    } else {

        backToTop.style.display = "none";

    }

});


/*==========================================================
    BOTÓN VOLVER ARRIBA
==========================================================*/

backToTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/*==========================================================
    CERRAR MENÚ AL SELECCIONAR UN ENLACE
==========================================================*/

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

        menuIcon.classList.remove("ri-close-line");
        menuIcon.classList.add("ri-menu-line");

    });

});


/*==========================================================
    REAJUSTAR MENÚ EN ESCRITORIO
==========================================================*/

window.addEventListener("resize", () => {

    if (window.innerWidth > 1100) {

        navbar.classList.remove("active");

        menuIcon.classList.remove("ri-close-line");
        menuIcon.classList.add("ri-menu-line");

    }

});
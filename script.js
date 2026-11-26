
// ELEMENTOS DEL MENU

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");


// ABRIR Y CERRAR MENU

menuBtn.addEventListener("click", function() {

    navLinks.classList.toggle("active");

});


// CERRAR MENU AL SELECCIONAR UNA SECCION

const links = document.querySelectorAll(".nav-links a");

links.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

    });

});


// CERRAR MENU AL CAMBIAR EL TAMAÑO DE PANTALLA

window.addEventListener("resize", function() {

    if (window.innerWidth > 650) {

        navLinks.classList.remove("active");

    }

});

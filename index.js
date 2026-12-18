document.addEventListener("DOMContentLoaded", () => {
    const enlaces = document.querySelectorAll("nav.Enlace0 a");
    const paginaActual = window.location.pathname.split("/").pop() || "index1.html";
    enlaces.forEach(a => {
        if (a.getAttribute("href") === paginaActual) {
            a.style.fontWeight = "bold";
            a.style.textDecoration = "underline";
        }
    });
});   
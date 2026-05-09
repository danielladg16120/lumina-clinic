const elementos = document.querySelectorAll(
    ".tratamiento-card, .resultado-card, .testimonio-card, .faq-item, .beneficios-content, .estadisticas, .tecnologia-img, .tecnologia-content, .contacto-info, .formulario"
);

elementos.forEach(elemento => {
    elemento.classList.add("reveal");
});

window.addEventListener("scroll", mostrarElementos);

function mostrarElementos() {
    elementos.forEach(elemento => {
        const posicion = elemento.getBoundingClientRect().top;
        const alturaPantalla = window.innerHeight;

        if (posicion < alturaPantalla - 100) {
            elemento.classList.add("active");
        }
    });
}

mostrarElementos();
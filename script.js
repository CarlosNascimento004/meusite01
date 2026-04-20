// BOTÃO "VER PROJETOS"
const botao = document.querySelector("button");

if (botao) {
    botao.addEventListener("click", () => {
        const secao = document.querySelector("#projetos");
        
        if (secao) {
            secao.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
}

// ANIMAÇÃO AO SCROLL (ELEMENTOS APARECENDO)
const elementos = document.querySelectorAll("section, .card");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.2
});

elementos.forEach(el => observer.observe(el));

// NAVBAR MUDA AO SCROLL
const navbar = document.querySelector(".navbar");

if (navbar) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.style.background = "rgba(10, 10, 15, 0.95)";
            navbar.style.boxShadow = "0 5px 15px rgba(0, 0, 0, 0.5)";
        } else {
            navbar.style.background = "rgba(10, 10, 15, 0.8)";
            navbar.style.boxShadow = "none";
        }
    });
}


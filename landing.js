const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");
const button = document.getElementById("abrir-carta");
const musica = document.getElementById("musica");

const letras = "TE AMO MUCHO ANGELA \u2764\uFE0F";
const fontSize = 16;
let columnas = 0;
let drops = [];

function configurarCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    columnas = Math.floor(canvas.width / fontSize);
    drops = [];

    for (let x = 0; x < columnas; x += 1) {
        drops[x] = Math.random() * canvas.height / fontSize;
    }
}

function dibujarMatrix() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#ff66b8";
    ctx.font = `${fontSize}px monospace`;

    for (let i = 0; i < drops.length; i += 1) {
        const texto = letras.charAt(Math.floor(Math.random() * letras.length));
        ctx.fillText(texto, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }

        drops[i] += 1;
    }
}

configurarCanvas();
setInterval(dibujarMatrix, 50);

window.addEventListener("resize", configurarCanvas);

button.addEventListener("click", () => {
    if (button.disabled) {
        return;
    }

    button.disabled = true;
    localStorage.setItem("playMusica", "1");

    if (musica) {
        musica.play().catch(() => {});
    }

    window.location.href = "carta.html";
});




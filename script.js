const noBtn = document.getElementById("noBtn");

// Botón NO se mueve
noBtn.addEventListener("mouseover", function() {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});

// Cuando dice SÍ
function aceptar() {
    document.getElementById("mensajeFinal").innerHTML = "YEIIIIII 💜✨";

    // lluvia de corazones
    for (let i = 0; i < 80; i++) {
        let heart = document.createElement("div");
        heart.className = "heart";
        heart.innerHTML = "💜";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (Math.random() * 2 + 2) + "s";
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 3000);
    }
}


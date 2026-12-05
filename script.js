
// MOVE BETWEEN SCREENS
function nextScreen(screenNumber) {

    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    const next = document.getElementById("screen" + screenNumber);

    if (next) {
        next.classList.add("active");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // Confetti only on birthday screen
    if (screenNumber === 6) {
        launchConfetti();
    }
}


// RESTART WEBSITE
function restart() {

    nextScreen(1);

}


// GOLDEN SPARKLES
for (let i = 0; i < 35; i++) {

    const sparkle = document.createElement("span");

    sparkle.className = "sparkle";

    sparkle.style.left = Math.random() * 100 + "vw";

    sparkle.style.animationDuration =
        (5 + Math.random() * 8) + "s";

    sparkle.style.animationDelay =
        Math.random() * 8 + "s";

    document.body.appendChild(sparkle);

}


// CONFETTI ANIMATION
function launchConfetti() {

    for (let i = 0; i < 100; i++) {

        const piece = document.createElement("span");

        piece.className = "confetti";

        piece.style.left = Math.random() * 100 + "vw";

        piece.style.animationDelay =
            Math.random() * 1.5 + "s";

        document.body.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 5000);

    }

}

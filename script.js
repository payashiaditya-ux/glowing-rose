const messages = [
    "I Love You ❤️",
    "Je t'aime 💗",
    "Te amo 🌹",
    "Ich liebe dich 💖",
    "愛してる ❤️",
    "मैं तुमसे प्यार करता हूँ 💕",
    "Ti amo 🌹",
    "Eu te amo 💗",
    "Я тебя люблю ❤️",
    "사랑해 💖",
    "I Love You Forever ❤️"
];

let index = 0;

const loveText = document.getElementById("loveText");

function changeMessage() {
    loveText.style.opacity = 0;

    setTimeout(() => {
        index = (index + 1) % messages.length;

        loveText.textContent = messages[index];

        loveText.style.opacity = 1;
    }, 500);
}

setInterval(changeMessage, 2500);


// Floating hearts animation

function createHeart() {
    const heart = document.createElement("div");

    heart.innerHTML = "💗";

    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-30px";
    heart.style.fontSize = "20px";
    heart.style.zIndex = "3";
    heart.style.pointerEvents = "none";

    document.body.appendChild(heart);

    heart.animate([
        {
            transform: "translateY(0)",
            opacity: 1
        },
        {
            transform: "translateY(-100vh)",
            opacity: 0
        }
    ], {
        duration: 5000,
        easing: "linear"
    });

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

setInterval(createHeart, 400);


// ========================================
// FOR KITTY ♡
// DIGITAL LOVE LETTER
// ========================================

// ENVELOPE ELEMENTS
const envelope = document.getElementById("envelope");
const openLetterButton = document.getElementById("openLetterButton");
const letterSection = document.getElementById("letterSection");
const envelopeHint = document.getElementById("envelopeHint");

// GIFT ELEMENTS
const giftButton = document.getElementById("giftButton");
const giftHint = document.getElementById("giftHint");
const surpriseMessage = document.getElementById("surpriseMessage");

// MUSIC ELEMENTS
const musicToggle = document.getElementById("musicToggle");
const petalLayer = document.getElementById("petal-layer");

let letterOpened = false;
let giftOpened = false;


// ========================================
// 1. ENVELOPE OPENING ANIMATION
// ========================================

function openLetter() {

    if (letterOpened) {
        letterSection.scrollIntoView({
            behavior: "smooth"
        });
        return;
    }

    letterOpened = true;

    envelope.classList.add("open");

    envelopeHint.textContent =
        "A little message, just for you ♡";

    openLetterButton.innerHTML =
        'Read your letter <span>♡</span>';

    letterSection.classList.remove("hidden");

    setTimeout(() => {
        letterSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }, 650);
}

envelope.addEventListener("click", openLetter);

envelope.addEventListener("keydown", (event) => {

    if (event.key === "Enter" || event.key === " ") {

        event.preventDefault();

        openLetter();
    }

});

openLetterButton.addEventListener("click", openLetter);


// ========================================
// 2. SURPRISE GIFT ANIMATION
// ========================================

giftButton.addEventListener("click", () => {

    if (giftOpened) return;

    giftOpened = true;

    giftButton.classList.add("open");

    giftHint.textContent = "Surprise! ♡";

    setTimeout(() => {

        surpriseMessage.classList.remove("hidden");

    }, 420);

    setTimeout(() => {

        surpriseMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 500);

});


// ========================================
// 3. FALLING FLOWERS AND HEARTS
// ========================================

function createPetal() {

    if (!petalLayer) return;

    const petal = document.createElement("span");

    petal.className = "petal";

    const decorations = ["✿", "❀", "♡", "✧"];

    petal.textContent =
        decorations[Math.floor(Math.random() * decorations.length)];

    petal.style.left = `${Math.random() * 100}vw`;

    petal.style.fontSize =
        `${12 + Math.random() * 15}px`;

    petal.style.setProperty(
        "--drift",
        `${Math.random() * 180 - 90}px`
    );

    petal.style.animationDuration =
        `${7 + Math.random() * 7}s`;

    petalLayer.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 15000);

}


// Respect reduced-motion preferences
const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (!reduceMotion) {

    setInterval(createPetal, 850);

}

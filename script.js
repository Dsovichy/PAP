// SWITCH BETWEEN SECTIONS

function showSection(sectionId) {

    const activePanel = document.querySelector(".hero.active, .section.active, .question.active");
    const nextPanel = document.getElementById(sectionId);

    if (!nextPanel || activePanel === nextPanel) {
        return;
    }

    if (activePanel) {
        activePanel.classList.add("leaving");

        setTimeout(() => {
            activePanel.classList.remove("active", "leaving");
            nextPanel.classList.add("active");
            window.scrollTo(0, 0);
        }, 220);

    } else {
        nextPanel.classList.add("active");
        window.scrollTo(0, 0);
    }

}

function wrapUpProposal() {

    const activePanel = document.querySelector(".hero.active, .section.active, .question.active");

    if (activePanel) {
        activePanel.classList.add("leaving");
    }

    const overlay = document.createElement("div");
    overlay.className = "wrap-up-overlay";
    document.body.appendChild(overlay);

    requestAnimationFrame(() => {
        overlay.classList.add("show");
    });

    setTimeout(() => {
        location.reload();
    }, 700);

}


// PASSWORD POPUP

function openPasswordPopup() {

    const popup = document.getElementById("passwordPopup");
    const input = document.getElementById("passwordInput");
    const error = document.getElementById("passwordError");

    if (popup) {
        popup.classList.add("show");

        if (input) {
            input.value = "";
            input.focus();
        }

        if (error) {
            error.textContent = "";
        }
    }

}

function closePasswordPopup() {

    const popup = document.getElementById("passwordPopup");

    if (popup) {
        popup.classList.remove("show");
    }

}

function checkPassword(event) {

    event.preventDefault();

    const input = document.getElementById("passwordInput");
    const error = document.getElementById("passwordError");

    if (!input) {
        return;
    }

    const enteredPassword = input.value.trim().toLowerCase();

    if (enteredPassword === "hi churchill!") {
        closePasswordPopup();
        showSection("letter");
        return;
    }

    if (error) {
        error.textContent = "That's not it, Babi. Try again ♡";
    }

    input.select();

}


// SCROLL TO LOVE LETTER

function scrollToLetter() {
    showSection("letter");
}


// BACKGROUND MUSIC

function toggleMusic() {

    const music = document.getElementById("backgroundMusic");

    const button = document.getElementById("musicToggle");

    if (music.paused) {

        music.play()
            .then(() => {
                button.textContent = "Ⅱ YungKai - Blue ♫";
            })
            .catch(() => {
                alert("Please add your song inside the music folder.");
            });

    } else {

        music.pause();

        button.textContent = "▶ YungKai - Blue ♫";

    }

}


// PLAYFUL NO BUTTON

let noMoveCount = 0;

const noButton = document.getElementById("noBtn");

if (noButton && window.matchMedia("(pointer: fine)").matches) {
    noButton.addEventListener("mouseenter", moveNo);
}

function moveNo() {

    if (noMoveCount >= 8) {
        return;
    }

    const button = document.getElementById("noBtn");

    if (!button) {
        return;
    }

    noMoveCount++;

    const angle = (noMoveCount * 137.5 + Math.random() * 35) * Math.PI / 180;
    const distance = 90 + Math.random() * 70;

    const x = Math.round(Math.cos(angle) * distance);
    const y = Math.round(Math.sin(angle) * distance * 0.55);

    button.style.position = "relative";
    button.style.transition = "transform 0.18s ease";
    button.style.transform = `translate(${x}px, ${y}px)`;

    if (noMoveCount === 8) {
        button.style.transform = "translate(0, 0)";
    }

}


function showThinkResult() {

    const isMobile = window.matchMedia("(max-width: 650px), (pointer: coarse)").matches;

    if (isMobile) {
        if (noMoveCount < 8) {
            moveNo();
        }

        if (noMoveCount >= 8) {
            const result = document.getElementById("thinkResult");

            if (result) {
                result.classList.add("show");
            }
        }
        return;
    }

    if (noMoveCount < 8) {
        return;
    }

    const result = document.getElementById("thinkResult");

    if (result) {
        result.classList.add("show");
    }

}


function closeThinkResult() {

    const result = document.getElementById("thinkResult");

    if (result) {
        result.classList.remove("show");
    }

}


// YES BUTTON

function sayYes() {

    const yesButton = document.querySelector(".yes-btn");

    if (yesButton) {
        yesButton.disabled = true;
    }

    const romanticTransition = document.createElement("div");
    romanticTransition.className = "romantic-transition";

    romanticTransition.innerHTML = `
        <div class="romantic-message">It's a YES?</div>
        <div class="romantic-hearts" aria-hidden="true"></div>
    `;

    document.body.appendChild(romanticTransition);

    const heartContainer = romanticTransition.querySelector(".romantic-hearts");

    for (let i = 0; i < 18; i++) {
        const heart = document.createElement("span");
        heart.textContent = i % 3 === 0 ? "♥" : "♡";
        heart.style.setProperty("--heart-x", `${(i * 37 + 8) % 100}%`);
        heart.style.setProperty("--heart-delay", `${(i % 6) * 0.09}s`);
        heart.style.setProperty("--heart-size", `${18 + (i % 5) * 5}px`);
        heartContainer.appendChild(heart);
    }

    requestAnimationFrame(() => {
        romanticTransition.classList.add("show");
    });

    setTimeout(() => {
        const result = document.getElementById("result");

        if (result) {
            result.classList.add("show");
        }

        for (let i = 0; i < 35; i++) {
            setTimeout(createHeart, i * 100);
        }

        romanticTransition.classList.add("fade-out");

        setTimeout(() => {
            romanticTransition.remove();

            if (yesButton) {
                yesButton.disabled = false;
            }
        }, 1000);

    }, 5000);

}


const reactionImages = [
    "images/sanji1.jpeg",
    "images/HappyCat.gif",
    "images/ScubaCat.gif",
    "images/sanji2.jpeg"
];

let reactionIndex = 0;

function updateReactionImage() {

    const image = document.getElementById("reactionImage");
    const counter = document.getElementById("reactionCounter");

    if (!image || !counter) {
        return;
    }

    image.src = reactionImages[reactionIndex];
    counter.textContent = `${reactionIndex + 1} / ${reactionImages.length}`;

}

function openReactionPopup() {

    reactionIndex = 0;
    updateReactionImage();

    const popup = document.getElementById("reactionPopup");

    if (popup) {
        popup.classList.add("show");
    }

}

function closeReactionPopup() {

    const popup = document.getElementById("reactionPopup");

    if (popup) {
        popup.classList.remove("show");
    }

}

function previousReaction() {

    reactionIndex = (reactionIndex - 1 + reactionImages.length) % reactionImages.length;
    updateReactionImage();

}

function nextReaction() {

    reactionIndex = (reactionIndex + 1) % reactionImages.length;
    updateReactionImage();

}


function confirmThinkYes() {

    const flash = document.createElement("div");
    flash.className = "flashbang";
    document.body.appendChild(flash);

    const flashbangAudio = new Audio("music/flashbang.mp3");
    flashbangAudio.preload = "auto";
    flashbangAudio.volume = 1;

    let effectCompleted = false;

    const completeFlashbangEffect = () => {
        if (effectCompleted) {
            return;
        }

        effectCompleted = true;

        const textPopup = document.createElement("div");
        textPopup.className = "flashbang-text";
        textPopup.textContent = "FLASHBANG!!!";
        document.body.appendChild(textPopup);

        requestAnimationFrame(() => {
            textPopup.classList.add("show");
        });

        setTimeout(() => {
            textPopup.classList.remove("show");
        }, 600);

        setTimeout(() => {
            textPopup.remove();
            location.reload();
        }, 900);
    };

    flashbangAudio.addEventListener("loadedmetadata", () => {
        if (Number.isFinite(flashbangAudio.duration)) {
            const durationMs = Math.ceil(flashbangAudio.duration * 1000);
            flash.style.setProperty("--flash-duration", `${durationMs}ms`);

            setTimeout(completeFlashbangEffect, durationMs + 100);
        }
    }, { once: true });

    flashbangAudio.addEventListener("ended", completeFlashbangEffect, { once: true });

    flashbangAudio.play().catch((error) => {
        console.warn("Flashbang audio could not be played.", error);
        setTimeout(completeFlashbangEffect, 800);
    });

    requestAnimationFrame(() => {
        flash.classList.add("active");
    });

}


function confirmThinkNo() {

    const smilingResult = document.getElementById("smilingResult");

    if (!smilingResult) {
        return;
    }

    smilingResult.classList.add("show");

    setTimeout(() => {
        smilingResult.classList.remove("show");
        closeThinkResult();
    }, 1800);

}


// FLOATING HEARTS

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";

    const hearts = ["♡", "♥", "💗", "💕"];

    heart.innerHTML = hearts[
        Math.floor(Math.random() * hearts.length)
    ];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (16 + Math.random() * 23) + "px";

    heart.style.animationDuration = (3 + Math.random() * 3) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6500);

}


// AUTOMATIC FLOATING HEARTS

setInterval(() => {

    if (Math.random() > 0.45) {
        createHeart();
    }

}, 1500);

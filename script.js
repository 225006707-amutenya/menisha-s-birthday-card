
// ======================================
// MENISHA'S BIRTHDAY WEBSITE
// ======================================

// Get website elements
const openButton = document.getElementById("openButton");
const welcome = document.getElementById("welcome");
const mainContent = document.getElementById("mainContent");

const birthdaySong = document.getElementById("birthdaySong");
const musicButton = document.getElementById("musicButton");

const letterButton = document.getElementById("letterButton");
const letterContent = document.getElementById("letterContent");

const wishButton = document.getElementById("wishButton");
const wishMessage = document.getElementById("wishMessage");


// ======================================
// 1. OPEN THE BIRTHDAY WEBSITE
// ======================================

openButton.addEventListener("click", async function () {

    welcome.classList.add("opening");

    setTimeout(function () {
        welcome.classList.add("hidden");
        mainContent.classList.remove("hidden");
    }, 1000);

    // Start birthday music
    birthdaySong.volume = 0.5;

    try {
        await birthdaySong.play();
        musicButton.textContent = "⏸ Pause Music";
    } catch (error) {
        musicButton.textContent = "▶ Play Music";
    }

});


// ======================================
// 2. MUSIC PLAY AND PAUSE
// ======================================

musicButton.addEventListener("click", async function () {

    if (birthdaySong.paused) {

        try {
            await birthdaySong.play();
            musicButton.textContent = "⏸ Pause Music";
        } catch (error) {
            musicButton.textContent = "▶ Play Music";
            alert("The music couldn't play. Please check your music file.");
        }

    } else {

        birthdaySong.pause();
        musicButton.textContent = "▶ Play Music";

    }

});


// ======================================
// 3. OPEN THE BIRTHDAY LETTER
// ======================================

letterButton.addEventListener("click", function () {

    const isHidden = letterContent.classList.toggle("hidden");

    if (isHidden) {
        letterButton.textContent = "Open Letter";
    } else {
        letterButton.textContent = "Close Letter 💗";

        letterContent.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

});



// ======================================
// 4. MAKE A BIRTHDAY WISH
// ======================================

wishButton.addEventListener("click", function () {

    wishMessage.classList.remove("hidden");

    wishMessage.classList.add("wish-celebration");

    wishButton.textContent = "Your wish is sent ✨";

    wishButton.disabled = true;

    // Create floating birthday hearts
    for (let i = 0; i < 20; i++) {

        const heart = document.createElement("span");

        heart.classList.add("celebration-heart");

        heart.textContent = ["♡", "💗", "✨", "💕"][
            Math.floor(Math.random() * 4)
        ];

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDelay = Math.random() * 2 + "s";

        document.body.appendChild(heart);

        setTimeout(function () {
            heart.remove();
        }, 4000);

    }

});

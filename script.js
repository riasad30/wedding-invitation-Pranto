
/* =====================================
   PRANTO & FARZANA WEDDING INVITATION
   Designed by @Riasad Chowdhury
===================================== */

"use strict";

document.documentElement.classList.add("js");

/* =====================================
   WEDDING CONFIGURATION
===================================== */

const wedding = {
    groom: "Md. Mukhlesur Rahman Pranto",
    bride: "Mst. Farzana",

    // Bangladesh Standard Time (UTC+6)
    date: "2027-01-22T14:00:00+06:00",

    venue: "Bhumhaputra Community Center",
    address: "Jamalpur, Bangladesh",

    map: "https://maps.app.goo.gl/Dt4ZHtj3uA9sVYso8?g_st=ac",

    developer: "Riasad Chowdhury"
};

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

/* =====================================
   PERSONALIZED GUEST NAME
===================================== */

const urlParams = new URLSearchParams(window.location.search);

const guestName = (
    urlParams.get("guest") || "Honoured Guest"
).trim().slice(0, 100) || "Honoured Guest";

document.querySelectorAll(".guest-name").forEach(element => {
    element.textContent = guestName;
});

/* =====================================
   ELEMENTS
===================================== */

const intro = document.getElementById("intro");
const envelope = document.getElementById("envelope");
const invitation = document.getElementById("invitation");

const openButton = document.getElementById("openInvitation");
const music = document.getElementById("weddingMusic");
const musicToggle = document.getElementById("musicToggle");
const backToTop = document.getElementById("backToTop");

const toast = document.getElementById("toast");

let invitationOpened = false;
let toastTimeout;

/* =====================================
   TOAST NOTIFICATION
===================================== */

function showToast(message) {
    clearTimeout(toastTimeout);

    toast.textContent = message;
    toast.classList.add("show");

    toastTimeout = setTimeout(() => {
        toast.classList.remove("show");
    }, 3500);
}

/* =====================================
   ENVELOPE OPENING ANIMATION
===================================== */

openButton.addEventListener("click", () => {

    if (invitationOpened) return;

    invitationOpened = true;

    openButton.disabled = true;
    openButton.textContent = "Opening With Love...";

    envelope.classList.add("open");

    // Start audio from a user interaction.
    playMusic(false);

    const openingDelay = reducedMotion ? 0 : 1500;

    setTimeout(() => {

        intro.classList.add("dismissed");
        document.body.classList.remove("locked");

        invitation.removeAttribute("inert");

        musicToggle.hidden = false;

        window.scrollTo({
            top: 0,
            behavior: "instant"
        });

        createConfetti(65);

        setTimeout(() => {
            intro.hidden = true;
            document.querySelector(".brand").focus({
                preventScroll: true
            });
        }, reducedMotion ? 0 : 800);

    }, openingDelay);
});

/* =====================================
   ISLAMIC BACKGROUND MUSIC
===================================== */

music.volume = 0.4;

function updateMusicButton() {

    const playing = !music.paused;

    musicToggle.textContent = playing ? "♫" : "♪";

    musicToggle.classList.toggle("playing", playing);

    musicToggle.setAttribute(
        "aria-pressed",
        String(playing)
    );

    musicToggle.setAttribute(
        "aria-label",
        playing ? "Pause Islamic audio" : "Play Islamic audio"
    );
}

async function playMusic(notify = true) {

    try {

        await music.play();
        updateMusicButton();

        if (notify) {
            showToast("Islamic audio playing");
        }

    } catch (error) {

        updateMusicButton();

        if (notify) {
            showToast(
                "Audio unavailable. Please check islamic.mp3."
            );
        }
    }
}

musicToggle.addEventListener("click", () => {

    if (music.paused) {

        playMusic();

    } else {

        music.pause();
        updateMusicButton();

        showToast("Audio paused");
    }
});

music.addEventListener("play", updateMusicButton);
music.addEventListener("pause", updateMusicButton);
music.addEventListener("error", updateMusicButton);

/* =====================================
   LIVE COUNTDOWN TIMER
===================================== */

const weddingDate = new Date(wedding.date).getTime();

let countdownInterval;
let weddingCelebrated = false;

function updateNumber(id, value) {

    const element = document.getElementById(id);

    const formattedValue = String(value).padStart(2, "0");

    if (element.textContent !== formattedValue) {

        element.textContent = formattedValue;

        element.classList.remove("tick");

        // Restart animation.
        void element.offsetWidth;

        element.classList.add("tick");
    }
}

function updateCountdown() {

    const now = Date.now();

    const distance = weddingDate - now;

    if (distance <= 0) {

        updateNumber("days", 0);
        updateNumber("hours", 0);
        updateNumber("minutes", 0);
        updateNumber("seconds", 0);

        document.getElementById("countdownMessage").textContent =
            "Alhamdulillah! Our wedding day has arrived!";

        clearInterval(countdownInterval);

        if (!weddingCelebrated && invitationOpened) {

            createConfetti(100);
            weddingCelebrated = true;
        }

        return;
    }

    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (distance / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (distance / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (distance / 1000) % 60
    );

    updateNumber("days", days);
    updateNumber("hours", hours);
    updateNumber("minutes", minutes);
    updateNumber("seconds", seconds);
}

countdownInterval = setInterval(updateCountdown, 1000);

updateCountdown();

document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
        updateCountdown();
    }
});

/* =====================================
   GOLDEN FLOATING PARTICLES
===================================== */

function createParticles() {

    if (reducedMotion) return;

    const container = document.getElementById("particles");

    const count = window.innerWidth < 768 ? 22 : 45;

    for (let i = 0; i < count; i++) {

        const particle = document.createElement("span");

        particle.className = "particle";

        const size = Math.random() * 3 + 1;

        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;

        particle.style.left = `${Math.random() * 100}%`;

        particle.style.animationDuration =
            `${Math.random() * 12 + 8}s`;

        particle.style.animationDelay =
            `${-Math.random() * 20}s`;

        container.appendChild(particle);
    }
}

createParticles();

/* =====================================
   ANIMATED FLOWER PETALS
===================================== */

function createPetals() {

    if (reducedMotion) return;

    const container = document.getElementById("petals");

    const count = window.innerWidth < 768 ? 10 : 20;

    for (let i = 0; i < count; i++) {

        const petal = document.createElement("span");

        petal.className = "petal";

        petal.style.left = `${Math.random() * 100}%`;

        petal.style.animationDuration =
            `${Math.random() * 10 + 10}s`;

        petal.style.animationDelay =
            `${-Math.random() * 20}s`;

        petal.style.setProperty(
            "--drift",
            `${Math.random() * 240 - 120}px`
        );

        container.appendChild(petal);
    }
}

createPetals();

/* =====================================
   GOLDEN CELEBRATION CONFETTI
===================================== */

function createConfetti(count = 70) {

    if (reducedMotion) return;

    const container = document.getElementById("confetti");

    const colors = [
        "#d4af37",
        "#f5dfa0",
        "#ffffff",
        "#b68b2e",
        "#36a77c"
    ];

    // Limit active particles for mobile performance.
    if (container.childElementCount > 150) return;

    for (let i = 0; i < count; i++) {

        const piece = document.createElement("span");

        piece.className = "confetti-piece";

        piece.style.left = `${Math.random() * 100}%`;

        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        const duration = Math.random() * 3 + 2;

        piece.style.animationDuration = `${duration}s`;

        piece.style.animationDelay =
            `${Math.random() * 0.6}s`;

        piece.style.setProperty(
            "--drift",
            `${Math.random() * 400 - 200}px`
        );

        container.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, (duration + 1) * 1000);
    }
}

document.getElementById("celebrate").addEventListener("click", () => {

    createConfetti(100);

    showToast("Thank you for celebrating with us!");
});

/* =====================================
   SCROLL REVEAL ANIMATION
===================================== */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !reducedMotion) {

    const revealObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    revealObserver.unobserve(entry.target);
                }
            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add("visible");
    });
}

/* =====================================
   BACK TO TOP BUTTON
===================================== */

window.addEventListener("scroll", () => {

    backToTop.hidden = !invitationOpened ||
        window.scrollY < 400;

}, { passive: true });

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: reducedMotion ? "instant" : "smooth"
    });
});

/* =====================================
   SAVE WEDDING DATE TO CALENDAR
===================================== */

function calendarDate(date) {

    return date.toISOString()
        .replace(/[-:]/g, "")
        .replace(/\.\d{3}/, "");
}

function escapeCalendarText(text) {

    return text
        .replace(/\\/g, "\\\\")
        .replace(/\n/g, "\\n")
        .replace(/;/g, "\\;")
        .replace(/,/g, "\\,");
}

document.getElementById("saveDate").addEventListener("click", () => {

    const start = new Date(wedding.date);

    const calendarContent = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Pranto and Farzana//Wedding Invitation//EN",
        "CALSCALE:GREGORIAN",
        "BEGIN:VEVENT",
        "UID:pranto-farzana-20270122@wedding",
        `DTSTAMP:${calendarDate(new Date())}`,
        `DTSTART:${calendarDate(start)}`,
        "SUMMARY:Wedding of Pranto and Farzana",
        `LOCATION:${escapeCalendarText(
            wedding.venue + ", " + wedding.address
        )}`,
        `DESCRIPTION:${escapeCalendarText(
            "Wedding invitation. Google Maps: " + wedding.map
        )}`,
        "END:VEVENT",
        "END:VCALENDAR"
    ].join("\r\n") + "\r\n";

    const file = new Blob(
        [calendarContent],
        { type: "text/calendar;charset=utf-8" }
    );

    const fileUrl = URL.createObjectURL(file);

    const link = document.createElement("a");

    link.href = fileUrl;
    link.download = "Pranto-Farzana-Wedding.ics";

    document.body.appendChild(link);

    link.click();
    link.remove();

    setTimeout(() => {
        URL.revokeObjectURL(fileUrl);
    }, 1000);

    showToast("Wedding calendar file downloaded!");
});

/* =====================================
   INVITATION SHARING
===================================== */

function getInvitationUrl() {

    const url = new URL(window.location.href);

    url.hash = "";

    // Share a general invitation without another guest's name.
    url.searchParams.delete("guest");

    return url.toString();
}

async function copyInvitation() {

    const url = getInvitationUrl();

    try {

        if (!navigator.clipboard) {
            throw new Error("Clipboard unavailable");
        }

        await navigator.clipboard.writeText(url);

        showToast("Invitation link copied!");

    } catch (error) {

        window.prompt(
            "Copy this invitation link:",
            url
        );
    }
}

document.getElementById("copyInvitation")
    .addEventListener("click", copyInvitation);

document.getElementById("shareInvitation")
    .addEventListener("click", async () => {

        const shareData = {
            title: "Pranto & Farzana Wedding Invitation",
            text: "You are cordially invited to our wedding on 22 January 2027 at 2:00 PM.",
            url: getInvitationUrl()
        };

        if (navigator.share) {

            try {

                await navigator.share(shareData);

            } catch (error) {

                if (error.name !== "AbortError") {
                    await copyInvitation();
                }
            }

        } else {

            await copyInvitation();
        }
    });

/* =====================================
   DEVELOPER CREDIT
===================================== */

console.log(
    "%c Pranto & Farzana Wedding Invitation ",
    "background:#052c23;color:#d4af37;font-size:18px;padding:12px;"
);

console.log(
    "Designed & Developed by @Riasad Chowdhury"
);

const intro = document.getElementById("intro");
const logoGroup = document.getElementById("logo-group");
const message = document.getElementById("intro-message");

const heroVideo = document.getElementById("hero-video");
const soldierVideo = document.getElementById("soldado-video");
const escapeVideo = document.getElementById("escape-video");
const mercedesVideo = document.getElementById("mercedes-video");

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));


/* =========================
   VIDEO TRANSITION
========================= */

async function transitionVideo(currentVideo, nextVideo, videoName) {

    try {

        await nextVideo.play();

        nextVideo.style.opacity = "1";
        currentVideo.style.opacity = "0";

    } catch (error) {

        console.error(`Error reproduciendo ${videoName}:`, error);

    }

}

heroVideo.addEventListener("ended", () => {
    transitionVideo(heroVideo, soldierVideo, "Soldado");
}, { once: true });

soldierVideo.addEventListener("ended", () => {
    transitionVideo(soldierVideo, escapeVideo, "Escape");
}, { once: true });

escapeVideo.addEventListener("ended", () => {
    transitionVideo(escapeVideo, mercedesVideo, "Mercedes");
}, { once: true });

/* =========================
   INTRO ANIMATION
========================= */

async function playIntro() {

    // 1. PREPARACIÓN
    logoGroup.style.opacity = "0";

    message.style.opacity = "0";
    message.style.visibility = "hidden";

    await sleep(300);


    // 2. ACTIVAR CRT
    intro.classList.add("crt-active");


    // 3. FLICKER RÁPIDO -> LENTO

    const flickerSequence = [
        { opacity: 1, time: 35 },
        { opacity: 0, time: 25 },
        { opacity: 1, time: 40 },
        { opacity: 0.1, time: 30 },
        { opacity: 1, time: 45 },
        { opacity: 0, time: 35 },
        { opacity: 0.6, time: 45 },
        { opacity: 1, time: 60 },
        { opacity: 0.2, time: 55 },
        { opacity: 1, time: 75 },
        { opacity: 0, time: 65 },
        { opacity: 1, time: 90 },
        { opacity: 0.3, time: 85 },
        { opacity: 1, time: 110 },
        { opacity: 0, time: 100 },
        { opacity: 1, time: 140 },
        { opacity: 0.5, time: 120 },
        { opacity: 1, time: 180 },
        { opacity: 0.8, time: 160 },
        { opacity: 1, time: 220 }
    ];

    for (const flicker of flickerSequence) {

        logoGroup.style.opacity = flicker.opacity;

        await sleep(flicker.time);
    }


    // 4. PRIMERA ESTABILIZACIÓN

    logoGroup.style.opacity = "1";

    await sleep(350);


    // 5. MENSAJE INTERCALADO

    logoGroup.style.opacity = "0";

    message.style.visibility = "visible";
    message.style.opacity = "1";

    await sleep(1250);

    message.style.opacity = "0";

    await sleep(180);


    // 6. LOGO DE REGRESO

    logoGroup.style.opacity = "1";

    await sleep(300);


    // 7. SEGUNDO FLICKER LIGERO

    logoGroup.style.opacity = "0";

    await sleep(90);

    logoGroup.style.opacity = "1";

    await sleep(250);


    // 8. MENSAJE FINAL INTERCALADO

    logoGroup.style.opacity = "0";

    message.style.opacity = "1";

    await sleep(1050);

    message.style.opacity = "0";

    await sleep(200);


    // 9. LOGO FINAL ESTABLE

    logoGroup.style.opacity = "1";

    message.style.visibility = "hidden";
    message.style.opacity = "0";

    // Mantener CRT y scanlines
    intro.classList.add("crt-active");


    // MANTENER LOGO ESTABLE

    await sleep(1100);


    // 10. GLITCH DE SALIDA

    intro.classList.add("glitch-out");

    await sleep(650);


    // 11. ELIMINAR INTRO

    intro.style.display = "none";


    // 12. REPRODUCIR VIDEO DEL ASTRONAUTA

    try {

        await heroVideo.play();

    } catch (error) {

        console.log("No se pudo reproducir el video del astronauta:", error);

    }

}


/* =========================
   START
========================= */

playIntro();
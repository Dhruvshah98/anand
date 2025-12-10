import { db } from "./firebase-config.js";
import { ref, get, set } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js";

const SECRET_KEY = "anandparv2025"; // MUST match Firebase rules

// Segment ranges for 878 frames
const segments = [
    [0, 60],
    [60, 175],
    [175, 270],
    [270, 360],
    [360, 450],
    [450, 550],
    [550, 650],
    [650, 750],
    [750, 850],
    [850, 1026],
];

// RESET on page load
resetSegmentOnLoad();

async function resetSegmentOnLoad() {
    const segRef = ref(db, "event/currentSegment");
    await set(segRef, {
        segment: -1,
        key: SECRET_KEY,
        timestamp: Date.now(),
    });
    console.log("Segment reset to -1");
}

async function nextSegment() {
    const segRef = ref(db, "event/currentSegment");

    const snap = await get(segRef);
    let current = snap.exists() ? snap.val().segment : -1;

    if (current >= 9) return;

    const next = current + 1;

    set(segRef, {
        segment: next,
        key: SECRET_KEY,
        timestamp: Date.now(),
    });

    const seg = next;

    if (seg < 0 || seg >= segments.length) return;

    const [start, end] = segments[seg];

    // Smooth segment playback
    anim.playSegments([start, end], true);
}

window.nextSegment = nextSegment;

// load full animation
const anim = lottie.loadAnimation({
    container: document.getElementById("lottieContainer"),
    renderer: "svg",
    loop: false,
    autoplay: false,
    path: "sutra.json", // your full Lottie file
});
setTimeout(() => {

    console.log(
        anim.totalFrames
    );
}, 1000);
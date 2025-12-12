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
let isAnimating = false;
// async function nextSegment() {
//     const segRef = ref(db, "event/currentSegment");
//     const snap = await get(segRef);
//     let current = snap.exists() ? snap.val().segment : -1;
//     if (current >= 9) return;
//     const next = current + 1;
//     set(segRef, {
//         segment: next,
//         key: SECRET_KEY,
//         timestamp: Date.now(),
//     });
//     const seg = next;
//     if (seg < 0 || seg >= segments.length) return;
//     const [start, end] = segments[seg];
//     anim.playSegments([start, end], true);
// }


async function nextSegment() {
    if (isAnimating) return;   // ⛔ block click if animation running
    isAnimating = true;        // 🔒 lock

    const segRef = ref(db, "event/currentSegment");

    const snap = await get(segRef);
    let current = snap.exists() ? snap.val().segment : -1;

    if (current >= 9) {
        isAnimating = false;   // unlock even if no more segments
        return;
    }

    const next = current + 1;

    set(segRef, {
        segment: next,
        key: SECRET_KEY,
        timestamp: Date.now(),
    });

    if (next < 0 || next >= segments.length) {
        isAnimating = false;
        return;
    }

    const [start, end] = segments[next];

    // Play animation segment
    anim.playSegments([start, end], true);

    // 🔓 Re-enable click only when animation finishes
    anim.addEventListener("complete", () => {
        isAnimating = false;
    });
}

window.nextSegment = nextSegment;

// load full animation
const anim = lottie.loadAnimation({
    container: document.getElementById("lottieContainer"),
    renderer: "canvas",
    loop: false,
    autoplay: false,
    // path: "sutra.json",
    path: "https://lottie.host/eb1358c4-a408-477b-9235-d3dc1939dfa8/2tC97y3WOy.json"
});
setTimeout(() => {

    console.log(
        anim.totalFrames
    );
}, 1000);
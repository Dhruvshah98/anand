// import { db } from "./firebase-config.js";
// import { ref, onValue } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js";

// // 878 frames, divided into 9 segments
// const segments = [
//     [0, 97],
//     [97, 195],
//     [195, 293],
//     [293, 391],
//     [391, 489],
//     [489, 587],
//     [587, 685],
//     [685, 783],
//     [783, 878]
// ];

// let currentPart = 0;

// const anim = lottie.loadAnimation({
//     container: document.getElementById("lottieContainer"),
//     renderer: "svg",
//     loop: false,
//     autoplay: false,
//     path: "bigAnimation.json" // your full 6MB Lottie file
// });

// document.getElementById("nextBtn").addEventListener("click", playNextPart);

// function playNextPart() {
//     if (currentPart >= segments.length) return; // No more parts

//     const [start, end] = segments[currentPart];

//     anim.playSegments([start, end], true);

//     currentPart++;
// }

// onValue(ref(db, "event/currentInteraction"), (snapshot) => {
//     const data = snapshot.val();
//     if (!data) return;
//     playLottie(data.part);
// });
import { db } from "./firebase-config.js";
import { ref, onValue } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js";

// Segment ranges for 878 frames
const segments = [
    [0, 97],
    [97, 195],
    [195, 293],
    [293, 391],
    [391, 489],
    [489, 587],
    [587, 685],
    [685, 783],
    [783, 878],
];

// load full animation
const anim = lottie.loadAnimation({
    container: document.getElementById("lottieContainer"),
    renderer: "canvas",
    loop: false,
    autoplay: false,
    // path: "sutra-phone.json", 
    path: "https://lottie.host/7b518bc0-f659-4ba1-a0e4-05bcf2d9e321/N2x8jlyOUA.json"
});

onValue(ref(db, "event/currentSegment"), (snap) => {
    if (!snap.exists()) return;
    const seg = snap.val().segment;

    if (seg < 0 || seg >= segments.length) return;

    const [start, end] = segments[seg];

    // Smooth segment playback
    anim.playSegments([start, end], true);
});

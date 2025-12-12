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

// load full animation
const anim = lottie.loadAnimation({
    container: document.getElementById("lottieContainer"),
    renderer: "canvas",
    loop: false,
    autoplay: false,
    // path: "sutra-phone.json", 
    path: "https://lottie.host/eb1358c4-a408-477b-9235-d3dc1939dfa8/2tC97y3WOy.json"
});

onValue(ref(db, "event/currentSegment"), (snap) => {
    if (!snap.exists()) return;
    const seg = snap.val().segment;

    if (seg < 0 || seg >= segments.length) return;

    const [start, end] = segments[seg];

    // Smooth segment playback
    anim.playSegments([start, end], true);
});
anim.setSpeed(1.8)

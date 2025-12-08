// import { db } from "./firebase-config.js";
// import { ref, set } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js";

// const SECRET_KEY = "anandparv2025";
// var partNumber = 0;

// function sendInteraction() {
//     ++partNumber;
//     set(ref(db, "event/currentInteraction"), {
//         part: partNumber,
//         key: SECRET_KEY,
//         timestamp: Date.now()
//     });
// }

// // expose function to global window scope
// window.sendInteraction = sendInteraction;

import { db } from "./firebase-config.js";
import { ref, get, set } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js";

const SECRET_KEY = "anandparv2025"; // same as firebase rules

async function nextSegment() {
    const segRef = ref(db, "event/currentSegment");

    // read existing segment
    const snap = await get(segRef);
    let current = snap.exists() ? snap.val().segment : -1;

    // stop at last part
    if (current >= 8) return;

    // increment
    const next = current + 1;

    // write to Firebase
    set(segRef, {
        segment: next,
        key: SECRET_KEY,
        timestamp: Date.now()
    });
}

window.nextSegment = nextSegment;
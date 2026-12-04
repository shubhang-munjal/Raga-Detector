// app.js
// This file does all the work: it listens to the mic, finds which note
// you're playing, counts the notes, and guesses the raag.
//
// The whole idea in 4 steps:
//   1. Find the pitch (in Hz) of the sound, about 60 times a second.
//   2. Compare that pitch to your Sa, to find which swar it is.
//   3. Count how often each of the 12 swaras is played.
//   4. Compare those counts to every raag's "ideal" counts. Closest wins.

// pitchy is a small library that finds the pitch of a sound. It's the only
// outside code we use. raags.js is our own file with the list of raags.
import { PitchDetector } from "https://esm.sh/pitchy@4";
import { RAAGS, SWARS, SWAR_NAMES, buildTemplate } from "./raags.js";


// ---------- Settings (numbers you can tweak) ----------

const MIN_CLARITY = 0.9;    // 0 to 1. Below 0.9 the sound is noise or breath, not a note.
const MAX_CENTS_OFF = 35;   // A note more than 35 cents away from a swar is a glide (meend).
const NOTES_NEEDED = 100;   // Wait for 100 counted notes (about 2 seconds) before guessing.


// ---------- The parts of the page we change ----------

const startButton = document.getElementById("start-button");
const saButton = document.getElementById("sa-button");
const resetButton = document.getElementById("reset-button");
const noteText = document.getElementById("note-text");
const messageText = document.getElementById("message-text");
const bars = document.querySelectorAll(".bar");
const resultsBox = document.getElementById("results");


// ---------- Things the app remembers ----------

let micStream = null;      // the sound coming from the microphone
let audioContext = null;   // the browser's audio engine
let analyser = null;       // lets us grab the latest slice of sound
let detector = null;       // pitchy's pitch finder
let isListening = false;   // is the mic on right now?

let latestPitch = null;    // the most recent clear pitch we heard, in Hz
let saPitch = null;        // the pitch of your Sa, in Hz (empty until you set it)

let counts = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];  // how often we heard each swar
let totalCounted = 0;                               // all the counts added up


// ---------- Step 0: turning the mic on and off ----------

// Turns the mic on. We switch off echo cancellation, noise suppression and
// auto volume, because those are made for phone calls and they bend the
// pitch of music.
async function startListening() {
  micStream = await navigator.mediaDevices.getUserMedia({
    audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
  });

  // Connect: mic -> audio engine -> analyser
  audioContext = new AudioContext();
  const micSource = audioContext.createMediaStreamSource(micStream);
  analyser = audioContext.createAnalyser();
  analyser.fftSize = 2048;   // look at 2048 samples at a time (about 1/20 of a second)
  micSource.connect(analyser);

  detector = PitchDetector.forFloat32Array(analyser.fftSize);

  isListening = true;
  startButton.textContent = "Stop";
  if (saPitch === null) {
    messageText.textContent = "Now play or sing your Sa, and press \"This is my Sa\".";
  } else {
    messageText.textContent = "Listening…";
  }
  listen();
}

// Turns the mic off, so the browser's recording light goes off too.
function stopListening() {
  isListening = false;
  for (const track of micStream.getTracks()) {
    track.stop();
  }
  audioContext.close();
  startButton.textContent = "Start";
  noteText.textContent = "–";
  messageText.textContent = "Stopped.";
}


// ---------- The main loop ----------

// The browser runs this about 60 times a second, every time it redraws
// the screen. Each time, we find the pitch and (if Sa is set) count the note.
function listen() {
  if (!isListening) {
    return;
  }

  const pitch = getPitch();

  if (pitch === null) {
    noteText.textContent = "–";
  } else {
    latestPitch = pitch;
    if (saPitch === null) {
      noteText.textContent = "♪";   // we can hear a note, but don't know your Sa yet
    } else {
      const note = pitchToSwar(pitch);
      showNote(note);
      if (Math.abs(note.centsOff) <= MAX_CENTS_OFF) {
        countSwar(note.swar);
      }
    }
  }

  requestAnimationFrame(listen);   // run again on the next screen redraw
}


// ---------- Step 1: find the pitch ----------

// Grabs the latest slice of sound and asks pitchy what pitch it is.
// pitchy also says how "clear" the sound is (0 to 1). If it isn't clear,
// or the pitch is too low or too high to be music, we return null (nothing).
function getPitch() {
  const samples = new Float32Array(analyser.fftSize);
  analyser.getFloatTimeDomainData(samples);

  const result = detector.findPitch(samples, audioContext.sampleRate);
  const pitch = result[0];     // in Hz
  const clarity = result[1];   // 0 to 1

  if (clarity < MIN_CLARITY) {
    return null;
  }
  if (pitch < 70 || pitch > 1000) {
    return null;
  }
  return pitch;
}


// ---------- Step 2: which swar is this pitch? ----------

// Called when you press "This is my Sa". Whatever you're playing right now
// becomes your Sa. Every other note is measured from it.
// (Because Sa and the notes are measured the same way, by the same mic,
// any small error in the mic or browser cancels out.)
function setSa() {
  if (latestPitch === null) {
    messageText.textContent = "I can't hear a clear note yet. Press Start, then play your Sa.";
    return;
  }
  saPitch = latestPitch;
  resetCounts();   // old counts were measured from the old Sa, so throw them away
  messageText.textContent = "Sa is set. Now play or sing the raag.";
}

// Turns a pitch into a swar.
//
// Musicians measure the distance between notes in "cents":
// 100 cents = 1 semitone, 1200 cents = 1 octave.
// The formula 1200 × log2(pitch ÷ Sa) gives the distance from Sa in cents.
// (We use log2 because every octave DOUBLES the frequency.)
//
// Then we "fold" it into one octave, so a high Pa and a low Pa both count
// as Pa. Finally we round to the nearest 100 cents to get the swar number:
// 0 = Sa, 1 = komal Re, 2 = Re … 11 = Ni.
function pitchToSwar(pitch) {
  const cents = 1200 * Math.log2(pitch / saPitch);

  // Fold into 0–1200. (The extra "+ 1200" handles notes below Sa.)
  const folded = ((cents % 1200) + 1200) % 1200;

  // Round to the nearest swar. "% 12" turns 12 (upper Sa) back into 0 (Sa).
  const swar = Math.round(folded / 100) % 12;

  // How far off the exact swar are we? (e.g. +8 means 8 cents sharp)
  let centsOff = folded - swar * 100;
  if (centsOff > 600) {
    centsOff = centsOff - 1200;   // e.g. 1190 cents is Sa, 10 cents flat
  }

  return { swar: swar, centsOff: Math.round(centsOff) };
}

// Shows the current note in big text, plus how sharp or flat it is.
function showNote(note) {
  let sign = "";
  if (note.centsOff > 0) {
    sign = "+";
  }
  noteText.textContent = SWAR_NAMES[note.swar] + "  " + sign + note.centsOff + "¢";

  if (Math.abs(note.centsOff) > MAX_CENTS_OFF) {
    messageText.textContent = "Gliding between notes (not counted)";
  } else {
    messageText.textContent = "Listening…";
  }

  highlightBar(note.swar);
}


// ---------- Step 3: count the swaras ----------

// Adds 1 to this swar's count, then redraws the bars and the results.
function countSwar(swar) {
  counts[swar] = counts[swar] + 1;
  totalCounted = totalCounted + 1;
  drawBars();
  showResults();
}

// Sets the height of each of the 12 bars. The most-played swar gets a
// full-height bar, and the others are drawn in proportion to it.
function drawBars() {
  let biggest = 1;
  for (let i = 0; i < 12; i++) {
    if (counts[i] > biggest) {
      biggest = counts[i];
    }
  }
  for (let i = 0; i < 12; i++) {
    const percent = (counts[i] / biggest) * 100;
    bars[i].style.height = percent + "%";
  }
}

// Colours the bar of the note being played right now.
function highlightBar(swar) {
  for (let i = 0; i < 12; i++) {
    if (i === swar) {
      bars[i].classList.add("current");
    } else {
      bars[i].classList.remove("current");
    }
  }
}

// Clears all the counts, to start fresh.
function resetCounts() {
  counts = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  totalCounted = 0;
  drawBars();
  showResults();
}


// ---------- Step 4: compare to every raag ----------

// "Cosine similarity": a score from 0 to 1 for how alike two lists of
// numbers are in SHAPE. 1 = same shape, 0 = nothing in common.
// It ignores size, so playing for 10 seconds or 10 minutes is compared fairly.
//
// The recipe: multiply the lists number by number and add it all up,
// then divide by the "length" of each list.
function cosineSimilarity(a, b) {
  let multiplied = 0;
  let aSquared = 0;
  let bSquared = 0;
  for (let i = 0; i < 12; i++) {
    multiplied = multiplied + a[i] * b[i];
    aSquared = aSquared + a[i] * a[i];
    bSquared = bSquared + b[i] * b[i];
  }
  if (aSquared === 0 || bSquared === 0) {
    return 0;
  }
  return multiplied / (Math.sqrt(aSquared) * Math.sqrt(bSquared));
}

// Scores every raag against your counts, then sorts them best first.
function rankRaags() {
  const scored = [];
  for (const raag of RAAGS) {
    const score = cosineSimilarity(counts, buildTemplate(raag));
    scored.push({ raag: raag, score: score });
  }
  scored.sort(function (first, second) {
    return second.score - first.score;   // biggest score first
  });
  return scored;
}

// Finds other raags that use exactly the same notes. Counting notes can't
// tell these apart (they differ in HOW they move between notes), so the
// app says so honestly.
function sameNotesAs(raag) {
  const names = [];
  for (const other of RAAGS) {
    if (other.notes === raag.notes && other.name !== raag.name) {
      names.push(other.name);
    }
  }
  return names;
}

// Shows the top 3 raags as cards (once we've heard enough notes).
function showResults() {
  if (totalCounted < NOTES_NEEDED) {
    resultsBox.innerHTML = "<p class='hint'>Keep playing…</p>";
    return;
  }

  const top3 = rankRaags().slice(0, 3);   // the first 3 of the sorted list

  let html = "";
  for (const result of top3) {
    const raag = result.raag;
    const percent = Math.round(result.score * 100);

    html += "<div class='card'>";
    html += "<div class='card-top'><b>" + raag.name + "</b><span>" + percent + "%</span></div>";
    html += "<div>Notes: " + raag.notes + " · Vadi " + raag.vadi + " · Samvadi " + raag.samvadi + "</div>";
    html += "<div>Thaat: " + raag.thaat + " · Time: " + raag.time + "</div>";

    const twins = sameNotesAs(raag);
    if (twins.length > 0) {
      html += "<div class='twins'>Same notes as: " + twins.join(", ") + "</div>";
    }
    html += "</div>";
  }
  resultsBox.innerHTML = html;
}


// ---------- Buttons ----------

startButton.addEventListener("click", function () {
  if (isListening) {
    stopListening();
  } else {
    startListening().catch(function () {
      messageText.textContent = "I couldn't open the microphone. Please allow mic access and try again.";
    });
  }
});
saButton.addEventListener("click", setSa);
resetButton.addEventListener("click", resetCounts);

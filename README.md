# Raag Detector

A small web page that listens to you sing or play (through the mic) and guesses which Hindustani raag it is. It shows the 3 closest raags with a score, out of a list of 92 raags.

It's plain HTML, CSS and JavaScript. There's no framework, no build step, no server code and no machine learning. The only outside code is [pitchy](https://github.com/ianprime0509/pitchy), which finds the pitch of a sound.

## How to run

The browser only lets a page use the mic when it comes from a server, so double-clicking `index.html` won't work. Open Terminal and run:

```bash
cd ~/Documents/"Raag Detector"
```
```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 and:
1. Press **Start** and allow the microphone.
2. Play or sing your **Sa**, and while it's sounding press **This is my Sa**.
3. Play the raag. After about 2 seconds of notes, the best matches appear.

Press **Reset** to clear the counts. Press **This is my Sa** again to change your Sa.

## Files

| File | What's in it |
|---|---|
| `index.html` | The page: buttons, the live note, the 12 bars, the results and "How it works" |
| `style.css` | Colours and layout |
| `raags.js` | Information only: the 12 swaras, the 92 raags, and `buildTemplate` |
| `app.js` | Everything that happens: mic, pitch, swar, counting, matching, showing results |

## How it works (in 4 steps)

1. **Find the pitch.** About 60 times a second, the app takes a tiny slice of sound from the mic (about 1/20 of a second) and asks pitchy for its pitch in Hz. Pitchy also says how clear the sound is. If it isn't clear, it's breath or noise, so I skip it.
2. **Compare it to Sa.** Raags are about the distance from Sa, not exact pitches. So you play your Sa once, and every note after that is measured from it in cents (100 cents = 1 semitone). I then fold everything into one octave, so a high Pa and a low Pa are both just "Pa".
3. **Count the notes.** Each note is snapped to the nearest of the 12 swaras, and that swar's count goes up by 1. If a note is more than 35 cents away from every swar, it's a glide between notes (meend), so I don't count it. The 12 bars on the page show these counts.
4. **Find the closest raag.** Every raag gets an "ideal" set of 12 numbers: 0 for notes it doesn't use, 1 for notes it uses, 2 for Sa and the samvadi, 3 for the vadi. I compare your counts to every raag using cosine similarity and show the 3 closest.

## Design decisions and why

- **You set Sa by playing it.** Working out Sa automatically is a hard research problem. Playing it is easy, and you don't need to know its Western note name. It also makes the app more accurate: because Sa and every other note are measured by the same mic, any constant error cancels out. (Safari on a Mac was reading every note about a semitone sharp. With this design, that error no longer matters.)
- **Cents and log2.** We hear pitch on a log scale: every octave doubles the frequency (110 Hz → 220 Hz → 440 Hz). `1200 × log2(pitch ÷ Sa)` turns that into an even scale where every semitone is 100 cents.
- **Folding into one octave.** A raag is the same raag in any octave, so `((cents % 1200) + 1200) % 1200` puts every note between Sa and the Sa above it.
- **Clarity of at least 0.9.** Breath, consonants and room noise give unreliable pitches. Ignoring unclear sound keeps the counts clean. I also ignore anything below 70 Hz or above 1000 Hz.
- **The 35-cent glide filter.** Indian classical music is full of meend. When you glide from Ga to Pa, you pass through Ma without really playing it. Only counting notes within 35 cents of a swar means only held notes count.
- **Cosine similarity.** It compares the *shape* of two lists of numbers, not their size. So 10 seconds of playing and 10 minutes of playing can both be compared fairly to the same raag.
- **Templates from notes, vadi and samvadi.** These are textbook facts about each raag, so the app needs no training data. Adding a raag is one line in `raags.js`.

## Known limitation

Some raags use exactly the same notes, for example **Marwa / Puriya / Sohni**, **Bhupali / Deshkar**, and **Kafi / Bageshree / Bhimpalasi**. They differ in *movement*: the order the notes come in, the characteristic phrases (pakad) and the way the raag moves up and down (chalan). Counting notes can't see movement, so the app can't reliably tell them apart. It says so honestly: each result lists the other raags with the same notes.

## Future work

- Look at note *order*, not just note counts, for example counting which swar follows which (n-grams) or matching known pakad phrases. This would help separate raags with the same notes.
- Detect Sa automatically.
- Let you upload a recording instead of using the mic.

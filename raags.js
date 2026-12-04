// raags.js
// This file is just information: the 12 swaras, and the list of raags.
// There is no sound code in here.


// The 12 swaras, in order from Sa. Small letter = komal (flat).
// The one exception is Ma: "m" is shuddh Ma and "M" is tivra (sharp) Ma.
export const SWARS = ["S", "r", "R", "g", "G", "m", "M", "P", "d", "D", "n", "N"];

export const SWAR_NAMES = [
  "Sa", "komal Re", "Re", "komal Ga", "Ga", "Ma",
  "tivra Ma", "Pa", "komal Dha", "Dha", "komal Ni", "Ni",
];


// The raags. For each one:
//   notes   – the swaras it uses, written in order from Sa
//   vadi    – its most important note
//   samvadi – its second most important note
//   thaat   – the parent scale it belongs to
//   time    – when it is traditionally performed
//
// To add a raag, just add one more line.
export const RAAGS = [
  // ----- Kalyan thaat -----
  { name: "Yaman",              notes: "S R G M P D N",       vadi: "G", samvadi: "N", thaat: "Kalyan",   time: "Evening" },
  { name: "Yaman Kalyan",       notes: "S R G m M P D N",     vadi: "G", samvadi: "N", thaat: "Kalyan",   time: "Evening" },
  { name: "Shuddh Kalyan",      notes: "S R G M P D N",       vadi: "G", samvadi: "D", thaat: "Kalyan",   time: "Evening" },
  { name: "Bhupali",            notes: "S R G P D",           vadi: "G", samvadi: "D", thaat: "Kalyan",   time: "Evening" },
  { name: "Hameer",             notes: "S R G m M P D N",     vadi: "D", samvadi: "G", thaat: "Kalyan",   time: "Night" },
  { name: "Kedar",              notes: "S R G m M P D N",     vadi: "m", samvadi: "S", thaat: "Kalyan",   time: "Night" },
  { name: "Kamod",              notes: "S R G m M P D N",     vadi: "P", samvadi: "R", thaat: "Kalyan",   time: "Night" },
  { name: "Chhayanat",          notes: "S R G m M P D N",     vadi: "P", samvadi: "R", thaat: "Kalyan",   time: "Night" },
  { name: "Shyam Kalyan",       notes: "S R G m M P D N",     vadi: "P", samvadi: "S", thaat: "Kalyan",   time: "Evening" },
  { name: "Maru Bihag",         notes: "S R G m M P D N",     vadi: "G", samvadi: "N", thaat: "Kalyan",   time: "Night" },
  { name: "Nand",               notes: "S R G m M P D N",     vadi: "S", samvadi: "P", thaat: "Kalyan",   time: "Night" },
  { name: "Gaud Sarang",        notes: "S R G m M P D N",     vadi: "G", samvadi: "D", thaat: "Kalyan",   time: "Afternoon" },
  { name: "Shuddh Sarang",      notes: "S R m M P D N",       vadi: "R", samvadi: "P", thaat: "Kalyan",   time: "Afternoon" },
  { name: "Hindol",             notes: "S G M D N",           vadi: "D", samvadi: "G", thaat: "Kalyan",   time: "Morning" },

  // ----- Bilawal thaat -----
  { name: "Bilawal",            notes: "S R G m P D N",       vadi: "D", samvadi: "G", thaat: "Bilawal",  time: "Morning" },
  { name: "Deshkar",            notes: "S R G P D",           vadi: "D", samvadi: "G", thaat: "Bilawal",  time: "Morning" },
  { name: "Durga",              notes: "S R m P D",           vadi: "m", samvadi: "S", thaat: "Bilawal",  time: "Night" },
  { name: "Jaldhar Kedar",      notes: "S R m P D",           vadi: "m", samvadi: "S", thaat: "Bilawal",  time: "Night" },
  { name: "Hamsadhwani",        notes: "S R G P N",           vadi: "S", samvadi: "P", thaat: "Bilawal",  time: "Evening" },
  { name: "Bihag",              notes: "S R G m M P D N",     vadi: "G", samvadi: "N", thaat: "Bilawal",  time: "Night" },
  { name: "Bhinna Shadja",      notes: "S G m D N",           vadi: "m", samvadi: "S", thaat: "Bilawal",  time: "Night" },
  { name: "Shankara",           notes: "S G P D N",           vadi: "G", samvadi: "N", thaat: "Bilawal",  time: "Night" },
  { name: "Pahadi",             notes: "S R G m P D N",       vadi: "S", samvadi: "P", thaat: "Bilawal",  time: "Any time" },

  // ----- Khamaj thaat -----
  { name: "Khamaj",             notes: "S R G m P D n N",     vadi: "G", samvadi: "N", thaat: "Khamaj",   time: "Night" },
  { name: "Desh",               notes: "S R G m P D n N",     vadi: "R", samvadi: "P", thaat: "Khamaj",   time: "Night" },
  { name: "Tilak Kamod",        notes: "S R G m P D n N",     vadi: "R", samvadi: "P", thaat: "Khamaj",   time: "Night" },
  { name: "Gaud Malhar",        notes: "S R G m P D n N",     vadi: "m", samvadi: "S", thaat: "Khamaj",   time: "Monsoon" },
  { name: "Tilang",             notes: "S G m P n N",         vadi: "G", samvadi: "N", thaat: "Khamaj",   time: "Night" },
  { name: "Jaijaivanti",        notes: "S R g G m P D n N",   vadi: "R", samvadi: "P", thaat: "Khamaj",   time: "Night" },
  { name: "Gara",               notes: "S R g G m P D n N",   vadi: "G", samvadi: "N", thaat: "Khamaj",   time: "Night" },
  { name: "Malgunji",           notes: "S R g G m P D n",     vadi: "m", samvadi: "S", thaat: "Khamaj",   time: "Night" },
  { name: "Jhinjhoti",          notes: "S R G m P D n",       vadi: "G", samvadi: "n", thaat: "Khamaj",   time: "Night" },
  { name: "Rageshree",          notes: "S R G m D n",         vadi: "G", samvadi: "n", thaat: "Khamaj",   time: "Night" },
  { name: "Kalavati",           notes: "S G P D n",           vadi: "P", samvadi: "S", thaat: "Khamaj",   time: "Night" },
  { name: "Sorath",             notes: "S R m P D n N",       vadi: "R", samvadi: "D", thaat: "Khamaj",   time: "Night" },
  { name: "Gorakh Kalyan",      notes: "S R m D n",           vadi: "m", samvadi: "S", thaat: "Khamaj",   time: "Night" },
  { name: "Jog",                notes: "S g G m P n",         vadi: "m", samvadi: "S", thaat: "Khamaj",   time: "Night" },

  // ----- Kafi thaat -----
  { name: "Kafi",               notes: "S R g m P D n",       vadi: "P", samvadi: "S", thaat: "Kafi",     time: "Night" },
  { name: "Bhimpalasi",         notes: "S R g m P D n",       vadi: "m", samvadi: "S", thaat: "Kafi",     time: "Afternoon" },
  { name: "Bageshree",          notes: "S R g m P D n",       vadi: "m", samvadi: "S", thaat: "Kafi",     time: "Night" },
  { name: "Sindhura",           notes: "S R g m P D n",       vadi: "S", samvadi: "P", thaat: "Kafi",     time: "Any time" },
  { name: "Miyan ki Malhar",    notes: "S R g m P D n N",     vadi: "m", samvadi: "S", thaat: "Kafi",     time: "Monsoon" },
  { name: "Bahar",              notes: "S R g m P D n N",     vadi: "m", samvadi: "S", thaat: "Kafi",     time: "Spring night" },
  { name: "Sur Malhar",         notes: "S R m P D n N",       vadi: "m", samvadi: "S", thaat: "Kafi",     time: "Monsoon" },
  { name: "Vrindavani Sarang",  notes: "S R m P n N",         vadi: "R", samvadi: "P", thaat: "Kafi",     time: "Afternoon" },
  { name: "Miyan ki Sarang",    notes: "S R m M P D n N",     vadi: "R", samvadi: "P", thaat: "Kafi",     time: "Afternoon" },
  { name: "Madhmad Sarang",     notes: "S R m P n",           vadi: "R", samvadi: "P", thaat: "Kafi",     time: "Afternoon" },
  { name: "Megh",               notes: "S R m P n",           vadi: "S", samvadi: "P", thaat: "Kafi",     time: "Monsoon" },
  { name: "Nayaki Kanada",      notes: "S R g m P n",         vadi: "m", samvadi: "S", thaat: "Kafi",     time: "Night" },
  { name: "Patdeep",            notes: "S R g m P D N",       vadi: "P", samvadi: "S", thaat: "Kafi",     time: "Afternoon" },
  { name: "Abhogi",             notes: "S R g m D",           vadi: "m", samvadi: "S", thaat: "Kafi",     time: "Night" },
  { name: "Dhani",              notes: "S g m P n",           vadi: "g", samvadi: "n", thaat: "Kafi",     time: "Any time" },
  { name: "Shivranjani",        notes: "S R g P D",           vadi: "P", samvadi: "R", thaat: "Kafi",     time: "Night" },
  { name: "Pilu",               notes: "S R g G m P d D n N", vadi: "g", samvadi: "n", thaat: "Kafi",     time: "Any time" },

  // ----- Asavari thaat -----
  { name: "Asavari",            notes: "S R g m P d n",       vadi: "d", samvadi: "g", thaat: "Asavari",  time: "Morning" },
  { name: "Jaunpuri",           notes: "S R g m P d n",       vadi: "d", samvadi: "g", thaat: "Asavari",  time: "Morning" },
  { name: "Darbari Kanada",     notes: "S R g m P d n",       vadi: "R", samvadi: "P", thaat: "Asavari",  time: "Midnight" },
  { name: "Kaunsi Kanada",      notes: "S R g m P d n",       vadi: "m", samvadi: "S", thaat: "Asavari",  time: "Night" },
  { name: "Adana",              notes: "S R g m P d n N",     vadi: "S", samvadi: "P", thaat: "Asavari",  time: "Night" },

  // ----- Bhairavi thaat -----
  { name: "Bhairavi",           notes: "S r g m P d n",       vadi: "m", samvadi: "S", thaat: "Bhairavi", time: "Morning" },
  { name: "Bilaskhani Todi",    notes: "S r g m P d n",       vadi: "d", samvadi: "g", thaat: "Bhairavi", time: "Morning" },
  { name: "Komal Rishabh Asavari", notes: "S r g m P d n",    vadi: "d", samvadi: "g", thaat: "Bhairavi", time: "Morning" },
  { name: "Bhupal Todi",        notes: "S r g P d",           vadi: "d", samvadi: "g", thaat: "Bhairavi", time: "Morning" },
  { name: "Malkauns",           notes: "S g m d n",           vadi: "m", samvadi: "S", thaat: "Bhairavi", time: "Night" },

  // ----- Bhairav thaat -----
  { name: "Bhairav",            notes: "S r G m P d N",       vadi: "d", samvadi: "r", thaat: "Bhairav",  time: "Morning" },
  { name: "Kalingada",          notes: "S r G m P d N",       vadi: "P", samvadi: "S", thaat: "Bhairav",  time: "Dawn" },
  { name: "Ramkali",            notes: "S r G m M P d n N",   vadi: "P", samvadi: "S", thaat: "Bhairav",  time: "Morning" },
  { name: "Ahir Bhairav",       notes: "S r G m P D n",       vadi: "m", samvadi: "S", thaat: "Bhairav",  time: "Morning" },
  { name: "Nat Bhairav",        notes: "S R G m P d N",       vadi: "m", samvadi: "S", thaat: "Bhairav",  time: "Morning" },
  { name: "Jogiya",             notes: "S r m P d N",         vadi: "m", samvadi: "S", thaat: "Bhairav",  time: "Morning" },
  { name: "Gunkali",            notes: "S r m P d",           vadi: "d", samvadi: "r", thaat: "Bhairav",  time: "Morning" },
  { name: "Bairagi",            notes: "S r m P n",           vadi: "m", samvadi: "S", thaat: "Bhairav",  time: "Morning" },
  { name: "Vibhas",             notes: "S r G P d",           vadi: "d", samvadi: "G", thaat: "Bhairav",  time: "Morning" },

  // ----- Todi thaat -----
  { name: "Miyan ki Todi",      notes: "S r g M P d N",       vadi: "d", samvadi: "g", thaat: "Todi",     time: "Morning" },
  { name: "Gujari Todi",        notes: "S r g M d N",         vadi: "d", samvadi: "g", thaat: "Todi",     time: "Morning" },
  { name: "Multani",            notes: "S r g M P d N",       vadi: "P", samvadi: "S", thaat: "Todi",     time: "Afternoon" },
  { name: "Madhuvanti",         notes: "S R g M P D N",       vadi: "P", samvadi: "S", thaat: "Todi",     time: "Evening" },

  // ----- Marwa thaat -----
  { name: "Marwa",              notes: "S r G M D N",         vadi: "r", samvadi: "D", thaat: "Marwa",    time: "Sunset" },
  { name: "Puriya",             notes: "S r G M D N",         vadi: "G", samvadi: "N", thaat: "Marwa",    time: "Sunset" },
  { name: "Sohni",              notes: "S r G M D N",         vadi: "D", samvadi: "G", thaat: "Marwa",    time: "Late night" },
  { name: "Puriya Kalyan",      notes: "S r G M P D N",       vadi: "G", samvadi: "N", thaat: "Marwa",    time: "Sunset" },
  { name: "Lalit",              notes: "S r G m M d N",       vadi: "m", samvadi: "S", thaat: "Marwa",    time: "Dawn" },

  // ----- Purvi thaat -----
  { name: "Purvi",              notes: "S r G m M P d N",     vadi: "G", samvadi: "N", thaat: "Purvi",    time: "Sunset" },
  { name: "Basant",             notes: "S r G m M P d N",     vadi: "S", samvadi: "P", thaat: "Purvi",    time: "Spring night" },
  { name: "Paraj",              notes: "S r G m M P d N",     vadi: "S", samvadi: "P", thaat: "Purvi",    time: "Night" },
  { name: "Shree",              notes: "S r G M P d N",       vadi: "r", samvadi: "P", thaat: "Purvi",    time: "Sunset" },
  { name: "Puriya Dhanashree",  notes: "S r G M P d N",       vadi: "P", samvadi: "r", thaat: "Purvi",    time: "Sunset" },

  // ----- Not in one of the 10 thaats -----
  { name: "Chandrakauns",       notes: "S g m d N",           vadi: "m", samvadi: "S", thaat: "—",        time: "Night" },
  { name: "Madhukauns",         notes: "S g M P n",           vadi: "P", samvadi: "S", thaat: "—",        time: "Night" },
  { name: "Kirwani",            notes: "S R g m P d N",       vadi: "P", samvadi: "S", thaat: "—",        time: "Night" },
  { name: "Charukeshi",         notes: "S R G m P d n",       vadi: "P", samvadi: "S", thaat: "—",        time: "Night" },
  { name: "Saraswati",          notes: "S R M P D n",         vadi: "R", samvadi: "P", thaat: "—",        time: "Night" },
];


// Turns a raag into 12 numbers, one per swar: how much we EXPECT to hear
// each note if someone plays this raag.
//   - a note the raag doesn't use      → 0
//   - a note the raag uses             → 1
//   - Sa (the home note)               → 2
//   - the samvadi (2nd most important) → 2
//   - the vadi (most important)        → 3
//
// Example: Bhupali (S R G P D, vadi G, samvadi D) becomes
//   S  r  R  g  G  m  M  P  d  D  n  N
//   2  0  1  0  3  0  0  1  0  2  0  0
export function buildTemplate(raag) {
  const template = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

  // Give every note in the raag a 1.
  const notes = raag.notes.split(" ");   // "S R G P D" → ["S", "R", "G", "P", "D"]
  for (const note of notes) {
    const position = SWARS.indexOf(note);   // e.g. "G" → 4
    template[position] = 1;
  }

  // Then give the important notes more weight.
  template[0] = 2;                                  // Sa
  template[SWARS.indexOf(raag.samvadi)] = 2;
  template[SWARS.indexOf(raag.vadi)] = 3;

  return template;
}

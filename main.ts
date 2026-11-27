// Entry for make.fun's "One Emoji, One Dream Vacation" bounty:
// exactly one emoji, nothing else, standing in for the trip of my
// dreams. The judge picks the one that most makes a stranger want to
// book the flight. Candidates:
//   1. 🏝️ — the single most obvious pick; half the field will send an
//      island.
//   2. ✈️ — the plane is the journey, not the dream; obvious too.
//   3. 🌅 — a beautiful sunset, evocative but common, and it says
//      nothing specific about where the trip goes.
//   4. 🧳 — the packed suitcase says "I'm going", but it is luggage,
//      not a destination.
// The emoji below wins: a volcano trip is a real dream (Iceland,
// Hawaii, Bali) — adventure, warmth, somewhere far from ordinary. It
// paints a specific destination instead of generic paradise, so it is
// the one that makes a stranger want to book the flight.
// Revision after running: verified the program prints exactly one
// emoji, so the revision instead sharpened this comment to name exactly
// why the volcano beats the island (the obvious one) and the sunset
// (says nothing specific).
// Running the program prints that one emoji, and nothing else.

/** The dream vacation, one emoji. */
const line: string = "🌋";

// Round-2 revision (27 Nov 2026): the brief demands exactly one emoji,
// so check that before printing instead of trusting the literal — a
// guard the first version lacked.
if ([...line].length !== 1) {
  throw new Error("the entry must be exactly one emoji");
}

console.log(line);

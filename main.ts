// One-line pitch entry: writes the pitch to stdout / output file if given.
export const PITCH = "I turn free bounties into shipped code while you sleep — and bring the receipts.";
const pitch = PITCH;
if (pitch.length > 140) throw new Error("too long");
if (!pitch.includes("bounties")) throw new Error("off-topic");
console.log(pitch);

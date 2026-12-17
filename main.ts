// One line, confessed by the box that blinked through all of it.
// The router remembers every 2 a.m. emergency it carried without
// dropping a single packet, and it remembers the one call it refused.

const carried: string[] = [
  "your 2 a.m. breakup call",
  "your mother's video-call prayers",
  "47 tabs of 'is he cheating'",
];

const yearsOfService = 6;
const theOneCallItDropped = "your boss's call";
const reason = "I wanted one boundary too";

function confess(): string {
  const [first, second, third] = carried;
  const loyalty = `I stayed green through ${first}, ${second}, and ${third}`;
  const refusal = `I only dropped during ${theOneCallItDropped}`;
  const years = `after ${yearsOfService} years of carrying your whole life`;
  return `${loyalty} — ${refusal}, because ${years}, ${reason}.`;
}

const confession = confess();

if (confession.includes("\n")) {
  throw new Error("a confession this honest fits on one line");
}
if (!confession.endsWith(".")) {
  throw new Error("the router finishes its sentences, unlike your ex");
}

console.log(confession);

/** Test 7. The value proposition is the owner's own words; the rest is our reading of the logo and palette. */
export const TEST7 = {
  question: "Does the brand say what we do?",
  valueProp:
    "We continuously generate, recover, and deliver qualified leads to small businesses, managing the entire process while giving business owners the flexibility to be as involved as they choose.",
  /** orbit labels, outermost first */
  rings: ["Generate", "Recover", "Deliver"],
  swatches: [
    { name: "Red", hex: "#FF0052", means: "A lead that got away. The missed calls in Test 1 and the agency lines we struck in Test 4." },
    { name: "Yellow", hex: "#FFD400", means: "Money and caution. Prices, and results we only partly support." },
    { name: "Blue", hex: "#0055DA", means: "Brightside itself. The orbits in the logo and the ropes in Test 2." },
    {
      name: "Green",
      hex: "#00C68D",
      means: "A lead caught and delivered. It's the one brand color missing from the logo, because a green lead is what the logo is working toward.",
    },
  ],
  steps: [
    { headline: "Our value proposition", quote: true },
    {
      headline: "The business sits at the center.",
      detail: "The nucleus is the small business we work for. It stays put and keeps doing the work it's good at.",
    },
    {
      headline: "Three orbits: generate, recover, deliver.",
      detail:
        "The outer ring is where we find new leads, the middle ring is where we win back the ones the business missed, and the inner ring hands them over. We run all three, and they never stop. An owner can step into any ring or leave it to us.",
    },
    {
      headline: "The people are the leads.",
      detail: "Each figure on the rings is a customer on the way to the business.",
    },
    { headline: "The colors tell the same story across this site.", swatches: true },
  ] as { headline: string; detail?: string; quote?: boolean; swatches?: boolean }[],
};

/** Test 7. The value proposition is the owner's own words; the rest is our reading of the logo and palette. */
export const TEST7 = {
  question: "Does the brand say what we do?",
  valueProp:
    "We continuously generate, recover, and deliver qualified leads to small businesses, managing the entire process while giving business owners the flexibility to be as involved as they choose.",
  /** orbit labels, outermost first */
  rings: ["Generate", "Recover", "Deliver"],
  swatches: [
    { name: "Red", hex: "#FF0052" },
    { name: "Yellow", hex: "#FFD400" },
    { name: "Blue", hex: "#0055DA" },
    { name: "Green", hex: "#00C68D" },
  ],
  steps: [
    {
      headline: "The business sits at the center.",
      detail: "The nucleus is the small business we work for. It stays put and keeps doing the work it's good at.",
    },
    {
      headline: "Three orbits: generate, recover, deliver.",
      detail:
        "The outer ring is where we find new leads, the middle ring is where we win back the ones the business missed, and the inner ring hands them over. An owner can step into any ring or leave it to us.",
    },
    {
      headline: "The people are the leads.",
      detail: "Each figure on the rings is a customer on the way to the business.",
      swatches: true,
      sheet: true,
    },
  ] as { headline: string; detail?: string; quote?: boolean; swatches?: boolean; sheet?: boolean }[],
  /** the brand sheet on the last card; the colors are the swatches in the visual */
  sheet: {
    name: "Brightside",
    slogan: "We catch the leads you drop.",
    fonts: [
      { use: "Headings", name: "Bricolage Grotesque", css: "var(--font-display)" },
      { use: "Body text", name: "Instrument Sans", css: "var(--font-text)" },
    ],
  },
};

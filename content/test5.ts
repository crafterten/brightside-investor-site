/** Test 5 copy is the owner's own words (one typo fixed: "refered"). */
export const TEST5 = {
  question: "What is the smallest version we can sell?",
  site: "A website we direct our interested customers to so they can see everything we offer, our pricing, and some example automations.",
  /** what the site shows, from the sentence above */
  pages: ["Everything we offer", "Pricing", "Example automations"],
  plan: "Our minimum service would be grabbing leads that a business missed, once we make steady cash flow from pulling in missed leads or get referred to other businesses, then we can scale",
  path: [
    { label: "Grab the leads a business missed", note: "Our minimum service" },
    { label: "Steady cash flow, or referrals to other businesses", note: "Once that happens" },
    { label: "Scale", note: "Then" },
  ],
  /** set when the MVP site is live */
  url: null as string | null,
};

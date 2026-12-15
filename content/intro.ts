/** The market research plan: one row per hypothesis section below. Replaces the old intro. */
export const INTRO = {
  title: "Market research plan",
  body: [
    "We tested eight hypotheses before building anything. Each starts with secondary research: published data is fast and free, and it lets us check a claim before we ask an owner for their time. Then each moves to primary research with our first clients.",
    "Every figure below links to its source and is tagged Gov, Academic, Business or Other.",
  ],
  head: ["Hypothesis", "Method so far", "Why this method", "Next step"],
  rows: [
    {
      n: 1,
      name: "Problem",
      method: "Call-tracking studies and industry surveys",
      why: "Millions of real calls show what happens when nobody answers.",
      next: "Missed-call audits on our first clients' lines",
    },
    {
      n: 2,
      name: "Service",
      method: "Consumer surveys, a case study, an academic study",
      why: "Shows how customers search, book and choose who to trust.",
      next: "Leads per client before and after setup",
    },
    {
      n: 3,
      name: "Target customer",
      method: "Census business data and lead-price benchmarks",
      why: "Shows which trades have big jobs and already pay for leads.",
      next: "Close rates across our first clients' trades",
    },
    {
      n: 4,
      name: "Customer preferences",
      method: "Surveys of small-business owners about agencies",
      why: "Owners' own reasons for hiring and firing marketers.",
      next: "Owner interviews on our first sales calls",
    },
    {
      n: 5,
      name: "MVP",
      method: "Our plan, built from hypotheses 1 to 4",
      why: "The smallest offer the research says owners would pay for.",
      next: "The product-market fit measures in our MVP section",
    },
    {
      n: 6,
      name: "Pricing",
      method: "Federal Reserve survey and competitor price lists",
      why: "Shows what owners can afford and already pay.",
      next: "Pilot pricing with our first clients",
    },
    {
      n: 7,
      name: "Brand",
      method: "Our own design review",
      why: "Checks that the logo tells the story without words.",
      next: "Ask owners what the logo means before we explain it",
    },
    {
      n: 8,
      name: "Marketing",
      method: "Sales benchmark reports",
      why: "Gives a starting dial-to-meeting rate to plan against.",
      next: "Track our own answer and meeting rates",
    },
  ],
};

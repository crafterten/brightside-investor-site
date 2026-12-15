import type { SourceTag, Stat } from "./types";

const stat = (
  id: string,
  docLine: string,
  investorLine: string,
  tags: SourceTag[],
  sources: [string, string][],
): Stat => ({ id, docLine, investorLine, tags, sources: sources.map(([name, url]) => ({ name, url })) });

/** The full research, one card per point. The site shows the shortened TEST8 below. */
const FULL = {
  question: "Can we reach the owners who need this?",
  plan: "cold-call the owners of local contractors on the section 3 list, not the front desk, since owners make marketing decisions alone. Open with the Google missed-call charge, follow up by text and email, and ask every signed client for referrals.",
  trades: ["HVAC", "Plumbing", "Roofing", "Pest control", "Restoration", "Electrical"],
  opener: "Google now bills you for some of the calls you miss.",
  sequence: ["Call the owner", "Text", "Email", "Follow-up email"],
  steps: [
    {
      headline: "We call the owner directly.",
      detail:
        "Our list is local contractors in the six trades from our target customer profile. Owners make marketing decisions alone, so the call goes straight to them.",
      stats: [] as Stat[],
    },
    {
      headline: "We start our sales pitch with a cost they already pay.",
      detail: "The first thing an owner hears is that Google now charges for some of the calls they miss.",
      stats: [
        stat(
          "lsaCharge",
          "Since Oct 1, 2026, Google bills Local Services Ads for business-hours calls nobody answers if the caller waits over 20 seconds",
          "Since Oct 1, 2026, Google bills its local ads for business-hours calls nobody answers if the caller waits more than 20 seconds.",
          ["Business"],
          [
            ["Google LSA help", "https://support.google.com/localservices/answer/7195435?hl=en"],
            ["Search Engine Land", "https://searchengineland.com/google-local-services-ads-will-charge-for-some-missed-calls-starting-oct-1-485798"],
          ],
        ),
      ],
    },
    {
      headline: "A clean list matters more than more dials.",
      detail: "Rough math from the benchmarks: 1,000 dials to a verified list reach about 133 owners and book about 3 or 4 meetings.",
      stats: [
        stat(
          "answerUnverified",
          "Only 3–10% of dials reach a live person on unverified lists",
          "Only 3 to 10% of dials reach a live person on an unverified list.",
          ["Business"],
          [["ZoomInfo", "https://pipeline.zoominfo.com/sales/cold-calling-statistics"]],
        ),
        stat(
          "answerVerified",
          "Callers using verified contact data reached a 13.3% answer rate, close to the 14.4% for warm leads",
          "With verified contact data the answer rate was 13.3%, close to the 14.4% for warm leads.",
          ["Business"],
          [["Cognism State of Outbound 2026", "https://cognism.com/reports/state-of-outbound-2026"]],
        ),
        stat(
          "success",
          "The average cold-call success rate rose to 2.7% in 2026, up from 2.3% (meetings divided by conversations)",
          "2.7% of conversations turned into a meeting in 2026, up from 2.3%.",
          ["Business"],
          [
            ["Cognism", "https://www.cognism.com/reports/cold-calling-competitiveness-gap"],
            ["Carly on method", "https://www.usecarly.com/blog/cold-calling-statistics/"],
          ],
        ),
        stat(
          "attempts",
          "It takes 3 call attempts on average to connect with a lead (2024)",
          "It takes 3 call attempts on average to connect with someone.",
          ["Business"],
          [["Cognism", "https://cognism.com/blog/cold-calling-statistics"]],
        ),
      ],
    },
    {
      headline: "We call when owners traditionally pick up.",
      stats: [
        stat(
          "days",
          "Tuesday and Wednesday produced 44% of all demos booked across 1.4M+ outbound calls",
          "Tuesday and Wednesday produced 44% of all meetings booked across more than 1.4 million calls.",
          ["Business"],
          [["ZoomInfo", "https://pipeline.zoominfo.com/sales/best-days-to-cold-call"]],
        ),
        stat(
          "hours",
          "The best hour is 10–11 a.m., with 2–3 p.m. next",
          "The best hour is 10 to 11 a.m., then 2 to 3 p.m.",
          ["Business"],
          [["Cognism", "https://www.cognism.com/blog/best-time-to-cold-call"]],
        ),
        stat(
          "lunch",
          "Contractors and field workers may answer better around lunch",
          "Contractors and field workers may answer more often around lunch.",
          ["Other"],
          [["Salesfully", "https://www.salesfully.com/single-post/the-ultimate-outreach-timing-guide-best-days-and-hours-to-contact-prospects"]],
        ),
      ],
    },
    {
      headline: "Every call gets a text and an email after it for retention.",
      stats: [
        stat(
          "email",
          "Average reply rate is 3.43%; top campaigns exceed 10%",
          "Cold email averages a 3.43% reply rate, and the best campaigns pass 10%.",
          ["Business"],
          [["Instantly 2026 benchmark", "https://instantly.ai/report-page"]],
        ),
        stat(
          "emailCaution",
          "The typical sender across 850M+ emails got a 0.74% reply rate",
          "The typical sender across 850 million emails got only 0.74%.",
          ["Business"],
          [["Smartlead State of Cold Email 2026", "https://www.smartlead.ai/benchmarks"]],
        ),
        stat(
          "followups",
          "Follow-ups produce 42% of all cold email replies",
          "Follow-ups bring in 42% of all replies.",
          ["Business"],
          [["SmartReach", "https://smartreach.io/blog/cold-email-statistics/"]],
        ),
      ],
    },
    {
      headline: "Every signed client is asked for referrals.",
      stats: [
        stat(
          "referralsOwn",
          "83% of small-business owners named referrals as the top source of their own customers, up from 65% a year earlier",
          "83% of small-business owners say referrals are where most of their own customers come from, up from 65% a year earlier.",
          ["Business"],
          [["LocaliQ, via PPC Land", "https://ppc.land/small-businesses-maintain-marketing-budgets-despite-economic-fears/"]],
        ),
        stat(
          "referralsAgency",
          "Word of mouth and referrals are the most common way clients find a new agency",
          "Word of mouth is also the most common way clients find a new agency.",
          ["Business"],
          [["Valpak", "https://valpak.com/advertise/?p=11004"]],
        ),
      ],
    },
  ],
  result: {
    verdict: "Partly supported.",
    note: "Most cold-calling and cold-email benchmarks come from B2B software sales, not calls to local contractors. Treat them as rough guides.",
  },
};

/** Four cards: call the owner, the opener, list and timing, follow-up and referrals. */
const S = FULL.steps;
export const TEST8 = {
  ...FULL,
  /** our own first-90-day targets, from the dial math on the third card; not published figures */
  objectives: [
    "Book 10 owner meetings in the first 90 days, about 3,000 dials to a verified list.",
    "Sign our first 3 paying clients from those meetings.",
    "Send every owner we reach to our website, where they can see our services, pricing and example automations.",
  ],
  /** where we reach owners (place) */
  channels: ["Phone calls to the owner", "Text and email follow-up", "Our website", "Client referrals"],
  steps: [
    S[0],
    S[1],
    {
      headline: "A clean list matters more than more dials, and we call when owners pick up.",
      detail: S[2].detail,
      stats: [...S[2].stats.slice(1, 3), ...S[3].stats.slice(0, 2)],
    },
    {
      headline: "Every call gets a text and an email, and every client is asked for referrals.",
      stats: [S[4].stats[0], S[4].stats[2], S[5].stats[0]],
    },
  ],
};

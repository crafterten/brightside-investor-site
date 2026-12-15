import type { SourceTag, Stat } from "./types";

const U = {
  vcitaPress: "https://www.vcita.com/press/smb-survey-highlights-marketing-agency-churn",
  hireReport: "https://www.scribd.com/document/620104305/How-businesses-hire-agencies",
  localogy: "https://www.localogy.com/?p=43644",
  vcitaWant: "https://intandem.vcita.com/blog/smb-insights/what-smbs-want-from-their-agency",
  ep: "https://www.editorandpublisher.com/stories/killing-churn-how-local-publishers-win-with-roi-and-new-revenue-streams,257822",
  sel: "https://searchengineland.com/?p=267985",
  brightlocal: "https://www.brightlocal.com/resources/local-seo-statistics/",
  cmm: "https://cmmonline.com/news/most-would-rather-speak-to-a-person-when-booking-a-home-service",
  entrepreneur: "https://www.entrepreneur.com/leadership/ai-could-be-driving-customers-away-heres-how-to-stop-it/500911",
};

const stat = (
  id: string,
  docLine: string,
  investorLine: string,
  tags: SourceTag[],
  sources: [string, string][],
): Stat => ({ id, docLine, investorLine, tags, sources: sources.map(([name, url]) => ({ name, url })) });

export type Test4Step = { headline: string; detail?: string; stats: Stat[] };

/** The full research, one card per finding. The site shows the shortened TEST4 below. */
const FULL = {
  question: "What do our customers want to hear?",
  /** the card: a typical agency pitch, rewritten one line per step (order matches lib/test4/pitch LINE_EDIT_STEP) */
  lines: [
    { agency: "To: the front desk", ours: "To: the owner" },
    { agency: "Up to $3,000 a month, results or not", ours: "$0 upfront. Pay only for qualified leads." },
    { agency: "Sign a long-term contract", ours: "Billed each Friday, up to a monthly cap you set" },
    { agency: "A vague monthly report", ours: "Call recordings and a lead log with every charge" },
    { agency: "AI-powered marketing", ours: "Leads first. AI only takes overflow and after-hours calls." },
  ],
  steps: [
    {
      headline: "Most of these owners have already paid an agency.",
      stats: [
        stat(
          "outsource",
          "52% of SMBs outsource their marketing, most spending up to $3,000 a month",
          "52% of small businesses pay someone else for their marketing, most of them up to $3,000 a month.",
          ["Business"],
          [["vcita press release", U.vcitaPress]],
        ),
      ],
    },
    {
      headline: "Many of them leave within the first year.",
      stats: [
        stat(
          "churn",
          "40% of SMBs that outsource marketing end up dropping or switching their agency, and 56% of that churn happens 6–12 months in",
          "40% of those owners drop or switch their agency, and more than half of them leave 6 to 12 months in.",
          ["Business"],
          [["vcita press release", U.vcitaPress]],
        ),
        stat(
          "contracts",
          "Owners' advice to others hiring agencies: don't sign long-term contracts",
          "Their advice to other owners hiring an agency: don't sign a long-term contract.",
          ["Other"],
          [["How Businesses Hire Agencies report", U.hireReport]],
        ),
      ],
    },
    {
      headline: "They leave when they can't see results.",
      stats: [
        stat(
          "roi",
          "60% of SMBs named lack of ROI and tangible results as the main reason they dropped an agency",
          "60% said no return and no real results was the main reason they dropped an agency.",
          ["Business"],
          [["vcita 2025, via Localogy", U.localogy]],
        ),
        stat(
          "value",
          '"Value for money" was the top factor when SMBs choose a marketing agency',
          "Value for money is the first thing they look at when choosing one.",
          ["Business"],
          [["vcita / inTandem", U.vcitaWant]],
        ),
        stat(
          "convert",
          "Converting leads into paying customers was the top marketing challenge (19.2%) driving SMBs to hire an agency",
          "Turning leads into paying customers was the top reason they hired an agency in the first place (19.2%).",
          ["Business"],
          [["vcita press release", U.vcitaPress]],
        ),
      ],
    },
    {
      headline: "They want to see what they paid for.",
      stats: [
        stat(
          "transparency",
          "Missed goals, lack of transparency and better competing offers were the top reasons SMBs walked away",
          "Missed goals, a lack of transparency and better offers elsewhere were the top reasons owners walked away.",
          ["Business"],
          [["vcita, via Editor & Publisher", U.ep]],
        ),
        stat(
          "reporting",
          "60–70% of SMBs rated regular reporting, an honest fit check and reasonable expectations as very or extremely important",
          "60 to 70% rated regular reporting, an honest fit check and reasonable expectations as very or extremely important (an older survey).",
          ["Business"],
          [["Search Engine Land", U.sel]],
        ),
      ],
    },
    {
      headline: "The owner makes the call, usually alone.",
      detail: "So we pitch the owner, not whoever picks up the phone.",
      stats: [
        stat(
          "owner",
          "98% of owners are responsible for marketing decisions, and 85% make them alone",
          "98% of owners are responsible for marketing decisions, and 85% make them alone.",
          ["Business"],
          [["BrightLocal SMB Marketing Report 2026", U.brightlocal]],
        ),
      ],
    },
    {
      headline: "Their customers would rather talk to a person.",
      detail: "AI isn't the selling point. Leads are. The AI only picks up the calls the team would have missed.",
      stats: [
        stat(
          "human",
          "4 in 5 consumers would pick a home-service business where a human answers over one using AI",
          "4 in 5 consumers would pick a home-service business where a person answers over one that uses AI.",
          ["Business"],
          [["ServiceForge survey, via CMM", U.cmm]],
        ),
        stat(
          "realPerson",
          "83% of 6,000 adults would rather speak to a real person than an AI when contacting a business",
          "83% of 6,000 adults would rather speak to a real person than an AI when they contact a business.",
          ["Business"],
          [["AnswerConnect/OnePoll, via Entrepreneur", U.entrepreneur]],
        ),
      ],
    },
    {
      headline: "So our pitch leads with leads.",
      detail:
        "We open with results the owner can count, show every lead behind every charge, keep the price clear, and talk to the owner directly.",
      stats: [],
    },
  ] satisfies Test4Step[],
  result: {
    verdict: "Supported.",
    note: "The research is clear on why owners leave agencies. Whether this pitch wins them over is something our first sales calls will show.",
  },
};

/** Four cards: agencies let owners down, transparency, the owner decides, people over AI. */
const S = FULL.steps;
export const TEST4 = {
  ...FULL,
  steps: [
    {
      headline: "Most of these owners have paid an agency, and many leave within a year.",
      detail: "They leave when they can't see results.",
      stats: [S[0].stats[0], ...S[1].stats, S[2].stats[0]],
    },
    S[3],
    S[4],
    {
      ...S[5],
      detail: `${S[5].detail} So our pitch leads with leads: results the owner can count, every lead behind every charge, and a clear price.`,
    },
  ] satisfies Test4Step[],
};

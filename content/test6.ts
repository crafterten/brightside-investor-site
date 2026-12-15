import type { SourceTag, Stat } from "./types";

const U = {
  fred1: "https://fred.stlouisfed.org/series/SBCSS10B0V0FRB",
  fred2: "https://fred.stlouisfed.org/series/SBCSS10B3V1FRB",
  fed: "https://www.fedsmallbusiness.org/2026-report-on-employer-firms",
  saashero: "https://saashero.net/strategy/lead-generation-agency-costs-2026/",
  housecall: "https://www.housecallpro.com/resources/marketing/home-service-lead-worth/",
  hook: "https://hookagency.com/?p=17867",
  clicksGeek: "https://clicksgeek.com/blog/pay-per-lead-services",
  calls99: "https://blog.99calls.com/2026/05/07/lsa-cost-per-lead-by-industry-for-service-contractors/amp/",
  leadSmart: "https://leadsmartinc.com/news/press-pay-per-call-benchmark-august-2026",
  marketerhire: "https://marketerhire.com/blog/marketing-agency-pricing-models",
  smarketers: "https://thesmarketers.com/?p=54640",
};

const stat = (
  id: string,
  docLine: string,
  investorLine: string,
  tags: SourceTag[],
  sources: [string, string][],
): Stat => ({ id, docLine, investorLine, tags, sources: sources.map(([name, url]) => ({ name, url })) });

/** Doc-only facts with no outside source: the offer, the lead rules, our cost. */
const own = (id: string, docLine: string, investorLine: string): Stat => ({
  id,
  docLine,
  investorLine,
  tags: [],
  sources: [],
});

export type PriceRow = {
  name: string;
  ours: [number, number];
  /** Google local ads average per lead */
  lsa: number | null;
  /** what other lead sellers charge: a range or a single median */
  market: { range: [number, number]; label: string } | null;
};

export type Test6Step = { headline: string; detail?: string; stats: Stat[] };

/** The full research, one card per point. The site shows the shortened TEST6 below. */
const FULL = {
  question: "Will owners pay for leads this way?",
  offer:
    "You pay $0 in setup fees, $0 in monthly retainers, and $0 upfront. We keep a card on file and bill you every Friday only for the exact number of qualified leads we delivered that week, up to a monthly cap you control.",
  /** call log examples, each from the doc's lead definition */
  leadLog: [
    { who: "Calls with a question and hangs up", billed: "Not a lead" },
    { who: "Books a visit for Saturday", billed: "Lead" },
    { who: "Books a free audit or mockup", billed: "Lead" },
    { who: "Same customer calls again", billed: "Not billed again" },
    { who: "Books, then cancels", billed: "Credited next Friday" },
  ],
  recovered: "Recovered missed call: 50% of the new-lead rate",
  costPerClient: 30,
  /** suggested price (section 3) against market prices (sections 3 and 5D) */
  prices: [
    { name: "HVAC", ours: [50, 90], lsa: 76.45, market: { range: [65, 325], label: "Service Direct, AC" } },
    { name: "Plumbing", ours: [40, 75], lsa: 56.9, market: { range: [60, 255], label: "Service Direct" } },
    { name: "Roofing", ours: [75, 150], lsa: 65.8, market: { range: [130, 130], label: "Appointment-set median" } },
    { name: "Pest control", ours: [30, 60], lsa: null, market: null },
    { name: "Restoration", ours: [100, 175], lsa: 194, market: { range: [201, 201], label: "Pay-per-call median, water" } },
    { name: "Electrical", ours: [40, 75], lsa: 35.7, market: { range: [55, 175], label: "Service Direct" } },
  ] satisfies PriceRow[],
  steps: [
    {
      headline: "Small businesses are short on cash.",
      detail: "So the offer asks for nothing upfront.",
      stats: [
        stat(
          "challenge",
          "94% of US employer firms reported at least one financial challenge in 2025 (same as 2024); rising costs of goods, services and wages were the most common",
          "94% of US employer firms reported at least one financial challenge in 2025, most often rising costs.",
          ["Gov"],
          [["Federal Reserve SBCS via FRED", U.fred1]],
        ),
        stat(
          "small",
          "95% of employer firms with under $1M in revenue reported a financial challenge in 2025",
          "For firms under $1M in revenue it was 95%.",
          ["Gov"],
          [["Federal Reserve SBCS via FRED", U.fred2]],
        ),
        stat(
          "opex",
          "Paying operating expenses (56%) was the top reason firms sought financing",
          "Paying operating expenses was the top reason firms looked for financing (56%).",
          ["Gov"],
          [["Fed 2026 Report on Employer Firms", U.fed]],
        ),
      ],
    },
    {
      headline: "In a bad month, the client owes nothing.",
      detail: "We carry the risk of a slow week, not the owner.",
      stats: [
        stat(
          "badMonth",
          "In a month with no results, a client owes $0 under pay-per-result, about $2,000 under a hybrid, and the full fee under a retainer",
          "In a month with no results, a client owes $0 under pay-per-result, about $2,000 under a hybrid, and the full fee under a retainer.",
          ["Business"],
          [["SaaSHero", U.saashero]],
        ),
      ],
    },
    {
      headline: "The offer.",
      stats: [
        own(
          "offer",
          "We keep a card on file and bill you every Friday only for the exact number of qualified leads we delivered that week, up to a monthly cap you control.",
          "$0 setup, $0 monthly retainer, $0 upfront. A card on file is billed every Friday, only for the qualified leads we delivered that week, up to a monthly cap the owner sets.",
        ),
      ],
    },
    {
      headline: "Owners already buy leads this way.",
      stats: [
        stat(
          "lsa",
          "Google Local Services Ads charge per lead, and lead marketplaces sell leads within a monthly budget, so your cap feels familiar",
          "Google's local ads already charge per lead, and lead marketplaces sell within a monthly budget, so the cap will feel familiar.",
          ["Business"],
          [
            ["Housecall Pro", U.housecall],
            ["Hook Agency", U.hook],
          ],
        ),
        stat(
          "serviceDirect",
          "Competitor Service Direct lets contractors set their own price per lead, with no term contract",
          "Competitor Service Direct lets contractors set their own price per lead, with no term contract.",
          ["Business"],
          [["Clicks Geek", U.clicksGeek]],
        ),
      ],
    },
    {
      headline: "Only real customers count as leads.",
      stats: [
        own(
          "leadDef",
          "a customer whose last contact with the business shows they were going to use the service, or already used it",
          "A lead is a customer whose last contact with the business shows they were going to use the service, or already used it. Each new person is one lead.",
        ),
        own(
          "credits",
          "Credits apply only to our service and are never refunded, so a client who stops using us loses any unused credit.",
          "If a billed customer cancels, the client gets a credit on the next Friday charge, and refunded credits only count toward our service.",
        ),
      ],
    },
    {
      headline: "Recovered missed calls cost half.",
      stats: [
        own(
          "recovered",
          "Recovered missed calls** are billed at 50% of the new-lead rate for now, since the client already paid to bring in those callers.",
          "A missed call we win back is billed at 50% of the new-lead rate, since the client already paid to bring that caller in.",
        ),
      ],
    },
    {
      headline: "Our prices sit at or below what other lead sellers charge.",
      detail:
        "We compare against agencies and lead sellers and generally not Google Ads, because it does not fit our niche as well.",
      stats: [
        stat(
          "sd",
          "Service Direct lists $60–$255 per plumbing lead and $65–$325 per air-conditioning lead",
          "Service Direct lists $60–$255 per plumbing lead and $65–$325 per air-conditioning lead.",
          ["Business"],
          [["Clicks Geek", U.clicksGeek]],
        ),
        stat(
          "roofMedian",
          "Roofing leads sold with a booked appointment pay a $130 median vs. $42 for a pay-per-call lead",
          "Roofing leads with a booked appointment sell for a $130 median, below our $150 top end.",
          ["Business"],
          [["Lead Smart Inc", U.leadSmart]],
        ),
        stat(
          "lsaPrices",
          "Google local ads average $35.70 per electrical lead, $56.90 plumbing, $65.80 roofing, $76.45 HVAC and $194 damage restoration",
          "Google local ads average $35.70 per electrical lead, $56.90 plumbing, $65.80 roofing, $76.45 HVAC and $194 damage restoration.",
          ["Other"],
          [["99calls", U.calls99]],
        ),
      ],
    },
    {
      headline: "One lead pays for a client.",
      stats: [
        own(
          "cost",
          "Our cost per client is under $30** for the website, AI receptionist and texting, so one new lead at any suggested price covers it.",
          "Our cost per client is under $30 for the website, AI receptionist and texting, so one new lead at any of our prices covers it.",
        ),
      ],
    },
    {
      headline: "Where this pricing could break.",
      detail:
        "Every Friday charge comes with call recordings and a lead log. The log settles disputes with the client, and with the bank if a charge is challenged.",
      stats: [
        stat(
          "attribution",
          "Broken attribution makes performance pricing cause more arguments than alignment",
          "When it's unclear where a lead came from, paying per result causes more arguments than it solves.",
          ["Business"],
          [["MarketerHire", U.marketerhire]],
        ),
        stat(
          "terms",
          "Neither pricing model guarantees lead quality; the contract terms do",
          "That's why we define leads in the terms, so we can refer back to them later if there is a dispute.",
          ["Business"],
          [["The Smarketers", U.smarketers]],
        ),
      ],
    },
  ] satisfies Test6Step[],
  result: {
    verdict: "Partly supported.",
    note: "We found no study showing pay-per-lead beats retainers for agency profit, and none comparing weekly with monthly billing. Those parts of the offer rest on reasoning, not data.",
  },
};

/** Five cards: nothing upfront, the offer, what counts as a lead, prices vs. lead sellers, disputes. */
const S = FULL.steps;
export const TEST6 = {
  ...FULL,
  steps: [
    {
      headline: "Small businesses are short on cash, so a bad month costs the client nothing.",
      detail: "The offer asks for nothing upfront, and we carry the risk of a slow week, not the owner.",
      stats: [S[0].stats[0], ...S[1].stats],
    },
    { ...S[2], stats: [...S[2].stats, ...S[3].stats] },
    {
      headline: "Only real customers count as leads, and recovered missed calls cost half.",
      stats: [...S[4].stats, ...S[5].stats],
    },
    {
      headline: "Our prices sit at or below other lead sellers, and one lead covers our cost.",
      detail: S[6].detail,
      stats: [...S[6].stats, ...S[7].stats],
    },
    S[8],
  ] satisfies Test6Step[],
};

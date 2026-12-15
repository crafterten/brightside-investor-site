import type { SourceTag, Stat } from "./types";

export type Industry = {
  rank: number;
  name: string;
  price: string;
  facts: Stat[];
  photo: { src: string | null; alt: string; credit?: string; creditUrl?: string };
};
/** criteria, or a group of ranked industries (the poor fits ride on the last group) */
export type Test3Step = { kind: "criteria" | "group"; industries?: number[]; caution?: boolean };

const U = {
  contractorMag:
    "https://www.contractormag.com/management/best-practices/article/55395612/mastering-lead-cost-benchmarks-for-plumbing-hvac-success",
  calls99: "https://blog.99calls.com/2026/05/07/lsa-cost-per-lead-by-industry-for-service-contractors/amp/",
  ibis: "https://www.ibisworld.com/us/industry/georgia/plumbers/13340/",
  pipelineon: "https://pipelineon.com/blog/home-service-marketing-benchmarks/",
  localiq: "https://localiq.com/blog/home-services-search-advertising-benchmarks/",
  cube: "https://cubecreative.design/pest-control-marketing-benchmarks-calculator",
  clicksGeek: "https://clicksgeek.com/blog/pay-per-lead-services",
  leadSmart: "https://leadsmartinc.com/news/press-pay-per-call-benchmark-august-2026",
  // owner profile (national figures, see content/extra/owner-sources.md)
  absAge:
    "https://www.ncses.nsf.gov/pubs/nsf25342/assets/relationships-between-business-owner-age-education-and-experience-and-product-innovation/tables/nsf25342-tab002.pdf",
  cpwrWomen: "https://stacks.cdc.gov/view/cdc/128163/cdc_128163_DS1.pdf",
  susb: "https://www2.census.gov/programs-surveys/susb/tables/2022/us_state_naics_detailedsizes_2022.txt",
  jobber: "https://getjobber.com/home-service-trends/",
  stRisk: "https://servicetitan.com/press/servicetitan-report-finds-74-of-residential-contractors-see-ai-as-key",
  hcpAi:
    "https://www.contractormag.com/technology/article/55294441/more-than-70-of-home-service-pros-use-ai-to-cut-admin-work-but-not-field-jobs",
};

const owner = (id: string, line: string, tags: SourceTag[], name: string, url: string): Stat => ({
  id,
  origin: "owner",
  docLine: line,
  investorLine: line,
  tags,
  sources: [{ name, url }],
});

const stat = (
  id: string,
  docLine: string,
  investorLine: string,
  tags: SourceTag[],
  sources: [string, string][],
): Stat => ({ id, docLine, investorLine, tags, sources: sources.map(([name, url]) => ({ name, url })) });

export const TEST3 = {
  question: "Which businesses would pay the most for this?",
  criteria: {
    headline: "Three things make a business worth targeting.",
    detail:
      "We look for urgent jobs worth thousands of dollars, owners who already pay for leads, and enough of these businesses to fill a client list.",
    stats: [
      stat("hvac-jobs", "jobs up to ~$12,000", "HVAC jobs reach about $12,000.", ["Business"], [["Contractor Mag", U.contractorMag]]),
      stat(
        "hvac-lsa",
        "Google local ads average $76.45 per lead",
        "HVAC owners already pay $76.45 per lead for Google local ads.",
        ["Other"],
        [["99calls", U.calls99]],
      ),
    ],
  },
  priceNote: "Suggested prices are our own estimates from these benchmarks, not published figures.",
  profile: {
    headline: "Our customer: the owner of a small trade business.",
    detail:
      "Hands-on and short on time, already paying for leads, wary of agencies after being burned, and open to tools that save hours.",
    demographic: [
      owner("owner-age", "About half of construction business owners who gave their age are 55 or older.", ["Gov"], "NSF and Census, Annual Business Survey", U.absAge),
      owner("owner-women", "About 1 in 5 construction business owners (20.6%) are women.", ["Academic"], "CPWR, Women in Construction", U.cpwrWomen),
      owner("owner-size", "About 8 in 10 plumbing, HVAC, electrical, roofing and pest control firms have fewer than 10 employees.", ["Gov"], "Census, Statistics of US Businesses 2022", U.susb),
      owner("owner-revenue", "Firms with fewer than 5 employees average about $400,000 a year in revenue, and firms with 5 to 9 average about $1.36 million.", ["Gov"], "Census, Statistics of US Businesses 2022", U.susb),
    ],
    psychographic: [
      owner("owner-ai", "About half (52%) of home-service owners already use AI, mostly for quotes and invoices.", ["Business"], "Jobber, 2026 Home Service Trends", U.jobber),
      owner("owner-risk", "60% of residential contractors call labor and overhead costs the biggest risks to their business.", ["Business"], "ServiceTitan, 2026", U.stRisk),
      owner("owner-time", "Contractors who use AI get back more than 4 hours a week of admin work.", ["Business"], "Housecall Pro, via Contractor Magazine", U.hcpAi),
    ],
  },
  industries: [
    {
      rank: 1,
      name: "HVAC",
      price: "$50–$90",
      photo: { src: "/industries/hvac.webp", alt: "HVAC technician servicing an outdoor air conditioning unit" },
      facts: [
        stat(
          "hvac-close",
          "leads run $30–$90 with 25–40% lead-to-job close rates and jobs up to ~$12,000",
          "Leads run $30 to $90, 25 to 40% become jobs, and jobs reach about $12,000.",
          ["Business"],
          [["Contractor Mag", U.contractorMag]],
        ),
        stat(
          "hvac-lsa",
          "Google local ads average $76.45 per lead",
          "Google local ads average $76.45 per lead.",
          ["Other"],
          [["99calls", U.calls99]],
        ),
      ],
    },
    {
      rank: 2,
      name: "Plumbing",
      price: "$40–$75",
      photo: { src: "/industries/plumbing.webp", alt: "Plumber repairing pipes under a sink" },
      facts: [
        stat(
          "plumb-emergency",
          "Emergency repairs are a major revenue source; leads run $25–$75 with 30–45% lead-to-job close rates",
          "Emergency repairs are a major revenue source. Leads run $25 to $75, and 30 to 45% become jobs.",
          ["Business"],
          [
            ["IBISWorld", U.ibis],
            ["Contractor Mag", U.contractorMag],
          ],
        ),
        stat(
          "plumb-lsa",
          "Google local ads average $56.90 per lead",
          "Google local ads average $56.90 per lead.",
          ["Other"],
          [["99calls", U.calls99]],
        ),
      ],
    },
    {
      rank: 3,
      name: "Roofing and storm restoration",
      price: "$75–$150",
      photo: { src: "/industries/roofing.webp", alt: "Roofing crew replacing shingles on a house" },
      facts: [
        stat(
          "roof-lead",
          "paid-search roofing leads cost $228.15; storms create call spikes small crews can't answer",
          "Paid-search roofing leads cost $228.15, and storms bring call spikes small crews can't answer.",
          ["Other"],
          [["Pipelineon (LocaliQ 2025)", U.pipelineon]],
        ),
      ],
    },
    {
      rank: 4,
      name: "Pest control and termites",
      price: "$30–$60",
      photo: { src: "/industries/pest.webp", alt: "Pest control technician treating the outside of a home" },
      facts: [
        stat(
          "pest-recurring",
          "74% of revenue is recurring, and a 3-year quarterly-plan customer is worth $1,620+ (NPMA 2025, secondhand)",
          "74% of revenue is recurring, and a 3-year quarterly-plan customer is worth $1,620 or more (secondhand).",
          ["Other"],
          [["Cube Creative", U.cube]],
        ),
        stat(
          "pest-cheap",
          "Pest and rodent control search ads averaged $45.60 per lead, among the cheapest home-services categories (2023)",
          "Pest control search ads averaged $45.60 per lead in 2023, among the cheapest home-services categories.",
          ["Business"],
          [["LocaliQ", U.localiq]],
        ),
      ],
    },
    {
      rank: 5,
      name: "Damage restoration",
      price: "$100–$175",
      photo: { src: "/industries/restoration.webp", alt: "Restoration crew drying out a water-damaged room" },
      facts: [
        stat(
          "resto-lsa",
          "Emergency work with big jobs; Google local ads average $194 per lead; pay-per-call buyers pay a $201 median for water-damage calls and $193 for fire damage",
          "Emergency work with big jobs. Google local ads average $194 per lead, and pay-per-call buyers pay a $201 median for water-damage calls and $193 for fire.",
          ["Other"],
          [["99calls", U.calls99]],
        ),
      ],
    },
    {
      rank: 6,
      name: "Electrical",
      price: "$40–$75",
      photo: { src: "/industries/electrical.webp", alt: "Electrician working on a breaker panel" },
      facts: [
        stat(
          "elec-lsa",
          "Google local ads average $35.70 per lead",
          "Google local ads average $35.70 per lead.",
          ["Other"],
          [["99calls", U.calls99]],
        ),
        stat(
          "elec-sd",
          "Service Direct lists electrician leads at $55–$175 each, priced by the contractor",
          "Service Direct lists electrician leads at $55 to $175 each.",
          ["Business"],
          [["Clicks Geek", U.clicksGeek]],
        ),
        stat(
          "elec-urgency",
          "calls are less urgent than HVAC or plumbing (our judgment)",
          "Calls are less urgent than HVAC or plumbing (our judgment).",
          ["Other"],
          [],
        ),
      ],
    },
  ] as Industry[],
  caution: {
    headline: "Some trades are a poor fit for pay-per-lead.",
    items: [
      {
        name: "Tree service",
        stat: stat(
          "tree",
          "Median pay-per-call payout is only $12.21",
          "The median pay-per-call payout is only $12.21.",
          ["Business"],
          [["Lead Smart Inc", U.leadSmart]],
        ),
      },
      {
        name: "Law firms",
        stat: stat(
          "law",
          "Bar rules on paying for referrals can make per-lead billing a problem",
          "Bar rules on paying for referrals can make per-lead billing a problem.",
          ["Unsourced"],
          [],
        ),
      },
      {
        name: "Dental and medical",
        stat: stat(
          "dental",
          "Patient-privacy rules add cost and risk to call handling",
          "Patient-privacy rules add cost and risk to call handling.",
          ["Unsourced"],
          [],
        ),
      },
    ],
  },
  steps: [
    { kind: "criteria" },
    { kind: "group", industries: [0, 1, 2] },
    { kind: "group", industries: [3, 4, 5], caution: true },
  ] as Test3Step[],
  result: {
    verdict: "Supported.",
    note: "Start with HVAC and plumbing for steady year-round clients, add roofing before spring hail season, and use pest control and restoration to round out the book.",
  },
};

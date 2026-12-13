import type { SourceTag, Stat } from "./types";

export type Industry = {
  rank: number;
  name: string;
  price: string;
  facts: Stat[];
  photo: { src: string | null; alt: string; credit?: string; creditUrl?: string };
};
export type Test3Step = { kind: "criteria" | "industry" | "caution"; industry?: number };

const U = {
  smbHvac: "https://smbdensity.sitesbytiff.workers.dev/industry/23822/georgia",
  smbElec: "https://smbdensity.sitesbytiff.workers.dev/industry/23821/georgia",
  contractorMag:
    "https://www.contractormag.com/management/best-practices/article/55395612/mastering-lead-cost-benchmarks-for-plumbing-hvac-success",
  calls99: "https://blog.99calls.com/2026/05/07/lsa-cost-per-lead-by-industry-for-service-contractors/amp/",
  ibis: "https://www.ibisworld.com/us/industry/georgia/plumbers/13340/",
  stateFarm: "https://athensceo.com/news/2026/05/hail-claims-costly-state-georgia/",
  liveIns: "https://www.liveinsurancenews.com/georgia-homeowners-deductible/8574483/",
  pipelineon: "https://pipelineon.com/blog/home-service-marketing-benchmarks/",
  terminix: "https://www.terminix.com/blog/whats-buzzing/worst-termite-states/",
  uga: "https://fieldreport.caes.uga.edu/news/preventing-termites-in-georgia-homes/",
  localiq: "https://localiq.com/blog/home-services-search-advertising-benchmarks/",
  cube: "https://cubecreative.design/pest-control-marketing-benchmarks-calculator",
  anf: "https://www.atlantanewsfirst.com/2026/06/25/one-lightning-strike-could-cost-homeowners-tens-thousands-dollars/?outputType=amp",
  clicksGeek: "https://clicksgeek.com/blog/pay-per-lead-services",
  storm: "https://stormdamage-three.vercel.app/roofing/georgia",
  leadSmart: "https://leadsmartinc.com/news/press-pay-per-call-benchmark-august-2026",
};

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
      "We look for urgent jobs worth thousands of dollars, owners who already pay for leads, and enough of these businesses in Georgia to fill a client list.",
    stats: [
      stat("hvac-jobs", "jobs up to ~$12,000", "HVAC jobs reach about $12,000.", ["Business"], [["Contractor Mag", U.contractorMag]]),
      stat(
        "hvac-lsa",
        "Google local ads average $76.45 per lead",
        "HVAC owners already pay $76.45 per lead for Google local ads.",
        ["Other"],
        [["99calls", U.calls99]],
      ),
      stat(
        "ga-rank",
        "Georgia ranks #8 of 52 states by plumbing, heating and AC establishments (Census, 2024)",
        "Georgia ranks #8 of 52 states by plumbing, heating and AC businesses.",
        ["Other"],
        [["SMB density (Census CBP)", U.smbHvac]],
      ),
    ],
  },
  priceNote: "Suggested prices are our own estimates from these benchmarks, not published figures.",
  industries: [
    {
      rank: 1,
      name: "HVAC",
      price: "$50–$90",
      photo: { src: "/industries/hvac.webp", alt: "HVAC technician servicing an outdoor air conditioning unit" },
      facts: [
        stat(
          "hvac-rank",
          "Georgia ranks #8 of 52 states by plumbing, heating and AC establishments (Census, 2024)",
          "Georgia ranks #8 of 52 states by plumbing, heating and AC businesses.",
          ["Other"],
          [["SMB density (Census CBP)", U.smbHvac]],
        ),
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
          "plumb-count",
          "Georgia has 3,657 plumbing, heating and AC establishments (2024, one Census category that includes HVAC)",
          "Georgia has 3,657 plumbing, heating and AC businesses, in one Census category that includes HVAC.",
          ["Other"],
          [["SMB density (Census CBP)", U.smbHvac]],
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
          "roof-hail",
          "State Farm paid ~$110M in Georgia hail claims in 2025; average Atlanta hail claim exceeds $8,200",
          "State Farm paid about $110M in Georgia hail claims in 2025, and the average Atlanta hail claim is over $8,200.",
          ["Business"],
          [
            ["State Farm via Athens CEO", U.stateFarm],
            ["Live Insurance News", U.liveIns],
          ],
        ),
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
          "pest-rank",
          'Terminix ranks Georgia #4 nationally for termite services; UGA places Georgia in the "termite belt"',
          "Terminix ranks Georgia #4 nationally for termite services, and UGA places Georgia in the termite belt.",
          ["Business", "Academic"],
          [
            ["Terminix", U.terminix],
            ["UGA Extension", U.uga],
          ],
        ),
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
        stat(
          "resto-lightning",
          "Georgia homeowners filed 4,000 lightning claims in 2025 (4th nationally), averaging over $22,000 each",
          "Georgia homeowners filed 4,000 lightning claims in 2025, 4th nationally, averaging over $22,000 each.",
          ["Business"],
          [["Atlanta News First (Insurance Information Institute)", U.anf]],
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
          "elec-count",
          "3,176 electrical contractor establishments in Georgia (Census, 2024)",
          "Georgia has 3,176 electrical contractors (Census, 2024).",
          ["Gov"],
          [["SMB density (Census CBP)", U.smbElec]],
        ),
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
      {
        name: "Roofing, vetted first",
        stat: stat(
          "roof-vet",
          "Georgia requires no state roofing license, bond or exam, so storm chasers can damage your reputation; check reviews first",
          "Georgia requires no state roofing license, bond or exam, so we check a roofer's reviews before signing them.",
          ["Other"],
          [["Storm damage guide", U.storm]],
        ),
      },
    ],
  },
  steps: [
    { kind: "criteria" },
    ...[0, 1, 2, 3, 4, 5].map((i) => ({ kind: "industry" as const, industry: i })),
    { kind: "caution" },
  ] as Test3Step[],
  result: {
    verdict: "Supported.",
    note: "Start with HVAC and plumbing for steady year-round clients, add roofing before Atlanta's spring hail season, and use pest control and restoration to round out the book.",
  },
};

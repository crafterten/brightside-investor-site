import type { Stat } from "./types";

export type ProblemVisual =
  "grid-missed" | "grid-callback" | "week" | "voicemail" | "online" | "lsa";

export type ProblemStep = {
  id: string;
  visual: ProblemVisual;
  headline: string;
  detail?: string;
  stats: Stat[];
};

const URL = {
  invocaBench:
    "https://www.invoca.com/reports/the-invoca-lead-conversion-benchmarks-report-2026",
  justcall: "https://justcall.io/blog/missed-call-statistics.html",
  quo: "https://www.quo.com/blog/small-business-callback-statistics/",
  stealth:
    "https://stealthagents.com/research/home-services-missed-call-revenue-statistics-2026",
  stCallTrends: "https://www.servicetitan.com/guides/call-trends-in-the-trades",
  stSuperior:
    "https://www.servicetitan.com/blog/bill-joplins-superior-plumbing-ai-virtual-agent",
  stWeekend:
    "https://www.servicetitan.com/blog/webinar-recap-mastering-24-7-customer-service-with-scheduling-pros-live-services",
  stLsa: "https://www.servicetitan.com/blog/google-lsa-billing-change",
  callingly: "https://callingly.com/blog/after-hours-home-services-leads",
  brightlocal: "https://www.brightlocal.com/resources/local-seo-statistics/",
  googleLsa: "https://support.google.com/localservices/answer/7195435?hl=en",
};

export type Test1Content = {
  question: string;
  steps: ProblemStep[];
  result: { verdict: string; note: string };
};

export const TEST1: Test1Content = {
  question:
    "Why do small home-service businesses lose leads, and what are they lacking?",
  steps: [
    {
      id: "missed",
      visual: "grid-missed",
      headline: "Home-service businesses miss 48% of their calls.",
      detail:
        "Across 70 million calls in 10 industries, 44% went unanswered with only telecom having more missed leads than home services, at 49%.",
      stats: [
        {
          id: "missed-48",
          docLine:
            "Home services miss 48% of calls, second only to telecom (49%)",
          investorLine: "Home-service businesses miss 48% of their calls.",
          tags: ["Business"],
          sources: [{ name: "Invoca 2026, via JustCall", url: URL.justcall }],
        },
        {
          id: "missed-44",
          docLine:
            "44% of business calls went unanswered across 70M calls in 10 industries",
          investorLine:
            "Across 70 million calls in 10 industries, 44% went unanswered.",
          tags: ["Business"],
          sources: [
            { name: "Invoca 2026 benchmarks", url: URL.invocaBench },
            { name: "JustCall summary", url: URL.justcall },
          ],
        },
      ],
    },
    {
      id: "callback",
      visual: "grid-callback",
      headline: "69% of missed business calls get no callback within 48 hours.",
      detail:
        "That figure covers more than 16 million calls; 66% of callers hang up when nobody answers, and 51% stop after contacting one provider.",
      stats: [
        {
          id: "callback-69",
          docLine:
            "69% of missed business calls get no callback within 48 hours (16M+ calls)",
          investorLine:
            "69% of missed business calls get no callback within 48 hours.",
          tags: ["Business"],
          sources: [{ name: "Quo", url: URL.quo }],
        },
        {
          id: "hangup-66",
          docLine:
            "51% of buyers stopped after contacting one provider; 66% hung up when nobody answered",
          investorLine:
            "66% hung up when nobody answered, and 51% stopped after contacting one provider.",
          tags: ["Business"],
          sources: [
            { name: "Invoca survey, via Stealth Agents", url: URL.stealth },
          ],
        },
      ],
    },
    {
      id: "week",
      visual: "week",
      headline: "18% of calls go unanswered on weekdays and 41% on weekends.",
      detail:
        "Nearly 1 in 8 trades calls (10.7% to 12.1%) happen after business hours or on weekends, and most contractors stop answering new calls after 5 p.m.",
      stats: [
        {
          id: "weekend-41",
          docLine:
            "18% of home-services calls go unanswered on weekdays vs. 41% on weekends",
          investorLine:
            "18% of calls go unanswered on weekdays. On weekends, 41% do.",
          tags: ["Business"],
          sources: [{ name: "ServiceTitan", url: URL.stWeekend }],
        },
        {
          id: "after-hours",
          docLine:
            "10.7%–12.1% of trades calls (nearly 1 in 8) arrive after hours or on weekends, in every season",
          investorLine:
            "Nearly 1 in 8 trades calls arrive after hours or on weekends, in every season.",
          tags: ["Business"],
          sources: [{ name: "ServiceTitan", url: URL.stCallTrends }],
        },
        {
          id: "after-5",
          docLine:
            "Most contracting businesses effectively stop answering new calls after 5 p.m.",
          investorLine:
            "Most contractors stop answering new calls after 5 p.m.",
          tags: ["Business"],
          sources: [{ name: "ServiceTitan", url: URL.stSuperior }],
        },
      ],
    },
    {
      id: "voicemail",
      visual: "voicemail",
      headline: "Fewer than 3% of callers leave a voicemail.",
      detail: "A missed call is unlikely to ever turn into a lead.",
      stats: [
        {
          id: "voicemail-3",
          docLine:
            "Fewer than 3% of callers leave a voicemail on a contractor's machine (Invoca data, secondhand)",
          investorLine: "Fewer than 3% of callers leave a voicemail.",
          tags: ["Other"],
          sources: [{ name: "Callingly", url: URL.callingly }],
        },
      ],
    },
    {
      id: "online",
      visual: "online",
      headline:
        "83% of small businesses have a website and 85% have a Google Business Profile, but only 41% and 35% actively keep them up.",
      detail:
        "Customers decide fast: 75% choose a local business in under 30 minutes, and 72% look at three or fewer businesses.",
      stats: [
        {
          id: "website-83",
          origin: "owner",
          docLine: "83% of small businesses now have a website",
          investorLine: "83% of small businesses have a website.",
          tags: ["Business"],
          sources: [
            {
              name: "Clutch, State of Small Business Websites 2025",
              url: "https://clutch.co/resources/state-of-small-business-websites-2025",
            },
          ],
        },
        {
          id: "gbp-35",
          docLine:
            "85% of small businesses have a Google Business Profile, but only 35% actively keep it up; only 41% have an active website",
          investorLine:
            "85% of small businesses have a Google Business Profile, but only 35% actively keep it up, and only 41% actively keep up their website.",
          tags: ["Business"],
          sources: [
            {
              name: "BrightLocal SMB Marketing Report 2026",
              url: URL.brightlocal,
            },
          ],
        },
        {
          id: "choose-30",
          docLine:
            "75% of consumers choose a local business in under 30 minutes; 72% look at three or fewer businesses",
          investorLine:
            "75% choose a local business in under 30 minutes, and 72% look at three or fewer.",
          tags: ["Business"],
          sources: [{ name: "BrightLocal", url: URL.brightlocal }],
        },
      ],
    },
    {
      id: "lsa",
      visual: "lsa",
      headline: "Missed calls now cost money directly.",
      detail:
        "Since October 1, 2026, Google bills Local Services Ads for business-hours calls nobody answers, including ones that go to voicemail, once the caller stays on the line past 20 seconds. In the 30 days before September 4, 2026, 65.9% of abandoned calls from these ads rang that long.",
      stats: [
        {
          id: "lsa-billing",
          docLine:
            "Since Oct 1, 2026, Google bills Local Services Ads for business-hours calls nobody answers if the caller waits over 20 seconds",
          investorLine:
            "Since October 1, 2026, Google bills Local Services Ads for business-hours calls nobody answers if the caller waits more than 20 seconds.",
          tags: ["Business"],
          sources: [
            { name: "Google LSA help", url: URL.googleLsa },
            {
              name: "Search Engine Land",
              url: "https://searchengineland.com/google-local-services-ads-will-charge-for-some-missed-calls-starting-oct-1-485798",
            },
          ],
        },
        {
          id: "lsa-65",
          docLine:
            "In the 30 days before Sept 4, 2026, 65.9% of abandoned calls from these ads rang 20+ seconds unanswered",
          investorLine:
            "In the 30 days before September 4, 2026, 65.9% of abandoned calls from these ads rang 20+ seconds unanswered.",
          tags: ["Business"],
          sources: [{ name: "ServiceTitan", url: URL.stLsa }],
        },
      ],
    },
  ],
  result: {
    verdict: "Supported.",
    note: "Businesses miss close to half their calls, most missed callers never hear back, and the gaps are widest after hours and online. Several of these sources sell tools for this problem, so we read the data as strong but not neutral.",
  },
};

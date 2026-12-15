import type { Stat } from "./types";

export type ServiceGroup = { label: string; short: [string, string]; service: string };

export type ServiceStep = {
  id: string;
  /** index into groups for evidence steps; undefined for attach steps and the speed step */
  group?: number;
  headline: string;
  detail?: string;
  service?: string;
  /** the merged services card: each customer group, the service for it, and its lead stat */
  picks?: { group: number; stat: Stat }[];
  stats: Stat[];
};

export type Test2Content = {
  question: string;
  groups: ServiceGroup[];
  steps: ServiceStep[];
  result: { verdict: string; note: string };
};

const BL_SEO = "https://www.brightlocal.com/insights/local-seo-statistics/";

/** The full research, one card per customer group. The site shows the shortened TEST2 below. */
const FULL: Test2Content = {
  question: "Does improving digital presence and accessibility to customers increase leads?",
  groups: [
    { label: "Customers asking AI", short: ["Asking", "AI"], service: "Website built for search and AI" },
    { label: "Customers looking for a website", short: ["Looking for", "a website"], service: "Website and online booking" },
    { label: "Customers hitting voicemail", short: ["Hitting", "voicemail"], service: "AI receptionist and text-back" },
    { label: "Customers who do not want to call", short: ["Don't want", "to call"], service: "Online booking and texts" },
    {
      label: "Customers who do not trust your business yet",
      short: ["Don't trust", "you yet"],
      service: "Google profile, reviews, free audits",
    },
  ],
  steps: [
    {
      id: "groups",
      headline: "Customers reach a business in more ways than a phone call.",
      detail:
        "Some ask an AI tool, some look for a website, some hit voicemail, some won't call at all, and some don't trust a business they haven't heard of.",
      stats: [],
    },
    {
      id: "dock",
      headline: "Brightside plugs into the business.",
      detail:
        "We review where each client loses leads and set up only what applies to them, then run it so the owner can be as involved as they choose.",
      stats: [],
    },
    {
      id: "ropes",
      headline: "Each service ties one group of customers back to the business.",
      stats: [],
    },
    {
      id: "ai",
      group: 0,
      service: "A website built so search engines and AI tools can read it.",
      headline: "When customers ask AI, it mostly sends them to business websites.",
      detail:
        "45% of consumers use ChatGPT or other AI tools for local business recommendations. ChatGPT Search pulls 58% of its local sources from business websites, and 39% of ChatGPT users click through to a business website.",
      stats: [
        {
          id: "ai-45",
          origin: "brightsite",
          docLine:
            "45% of consumers use ChatGPT or other generative AI tools for local business recommendations",
          investorLine: "45% of consumers use ChatGPT or other AI tools for local business recommendations.",
          tags: ["Business"],
          sources: [
            {
              name: "BrightLocal Local Consumer Review Survey 2026",
              url: "https://www.brightlocal.com/research/local-consumer-review-survey/",
            },
          ],
        },
        {
          id: "ai-58",
          origin: "brightsite",
          docLine: "ChatGPT Search shows business websites for 58% of its local search sources",
          investorLine: "ChatGPT Search pulls 58% of its local sources from business websites.",
          tags: ["Business"],
          sources: [
            {
              name: "BrightLocal, Uncovering ChatGPT Search Sources",
              url: "https://www.brightlocal.com/research/uncovering-chatgpt-search-sources/",
            },
          ],
        },
        {
          id: "ai-39",
          origin: "brightsite",
          docLine: "When looking for local businesses 39% of ChatGPT users click to visit a business website.",
          investorLine: "39% of ChatGPT users click through to a business website.",
          tags: ["Business"],
          sources: [{ name: "Sagapixel", url: "https://sagapixel.com/seo/chatgpt-local-services/" }],
        },
      ],
    },
    {
      id: "website",
      group: 1,
      service: "A fast local website with online booking.",
      headline: "84% of consumers searched for a local business in the past 3 months.",
      detail:
        "52% started on Google, and 71% used Google at some point. 96% of homeowners expect a user-friendly, professional website, and 80% factor online booking into choosing a pro.",
      stats: [
        {
          id: "search-84",
          docLine:
            "84% of consumers searched for a local business in the past 3 months; 52% started on Google, and 71% used Google at some point",
          investorLine: "84% of consumers searched for a local business in the past 3 months.",
          tags: ["Business"],
          sources: [{ name: "BrightLocal", url: BL_SEO }],
        },
        {
          id: "site-96",
          docLine:
            "80% of homeowners factor online booking into choosing a pro, and 96% expect a user-friendly, professional website",
          investorLine: "96% of homeowners expect a user-friendly, professional website.",
          tags: ["Business"],
          sources: [{ name: "Housecall Pro", url: "https://www.housecallpro.com/?p=71624" }],
        },
      ],
    },
    {
      id: "voicemail",
      group: 2,
      service: "An AI receptionist for overflow and after-hours calls that hands off to a person, plus an instant text on every missed call.",
      headline: "At Superior Plumbing in Atlanta, an AI agent on overflow and after-hours calls closed 67%.",
      detail:
        "That was 3 points behind human staff. 32.7% of missed callers replied to an automated text, three-quarters within 5 minutes. Callers still prefer people: 4 in 5 would pick a business where a human answers, which is why the AI only takes calls nobody else can.",
      stats: [
        {
          id: "superior-67",
          docLine:
            "At Superior Plumbing in Atlanta, an AI agent handling overflow and after-hours calls closed 67%, 3 points behind human staff",
          investorLine: "An AI agent on overflow and after-hours calls closed 67%, 3 points behind human staff.",
          tags: ["Business"],
          sources: [
            {
              name: "ServiceTitan",
              url: "https://www.servicetitan.com/blog/bill-joplins-superior-plumbing-ai-virtual-agent",
            },
          ],
        },
        {
          id: "textback-32",
          docLine:
            "32.7% of missed callers replied to an automated text, three-quarters within 5 minutes (14,354 texts, 192 home-service businesses)",
          investorLine: "32.7% of missed callers replied to an automated text, three-quarters within 5 minutes.",
          tags: ["Other"],
          sources: [
            { name: "99 Calls study, via WebTonic", url: "https://www.webtonic.io/blog/roofing-sms-marketing-statistics" },
          ],
        },
        {
          id: "human-4in5",
          docLine:
            "4 in 5 consumers would pick a home-service business where a human answers over one using AI",
          investorLine: "4 in 5 would pick a business where a human answers.",
          tags: ["Business"],
          sources: [
            {
              name: "ServiceForge survey, via CMM",
              url: "https://cmmonline.com/news/most-would-rather-speak-to-a-person-when-booking-a-home-service",
            },
          ],
        },
      ],
    },
    {
      id: "nocall",
      group: 3,
      service: "Online booking and text follow-ups, alongside the phone.",
      headline: "41% of home-services jobs booked online come in after hours.",
      detail:
        "Texts get answered: SMS gets an 11% reply rate within 24 hours, against 1 to 3% for email. Most homeowners still prefer the phone (58%), so we offer both.",
      stats: [
        {
          id: "online-41",
          docLine: "41% of home-services jobs booked online come in after hours",
          investorLine: "41% of home-services jobs booked online come in after hours.",
          tags: ["Business"],
          sources: [{ name: "CallRail", url: "https://callrail.com/blog/home-services-marketing-statistics" }],
        },
        {
          id: "sms-11",
          docLine: "SMS gets an 11% reply rate within 24 hours, vs. 1–3% for email",
          investorLine: "SMS gets an 11% reply rate within 24 hours, against 1 to 3% for email.",
          tags: ["Business"],
          sources: [
            { name: "Salesmessage 2026 benchmark", url: "https://salesmessage.com/sms-marketing-statistics-2026" },
          ],
        },
        {
          id: "phone-58",
          docLine: "58% of homeowners prefer to schedule by phone, nearly 3x as many as choose online",
          investorLine: "58% of homeowners prefer to schedule by phone.",
          tags: ["Business"],
          sources: [
            {
              name: "Tinuiti 2024 Home Services Study",
              url: "https://reports.tinuiti.com/tinuiti-home-services-marketing-study/page-4.html",
            },
          ],
        },
      ],
    },
    {
      id: "trust",
      group: 4,
      service: "A kept-up Google profile and reviews, plus free audits or mockups for people still deciding.",
      headline: "97% of consumers read online reviews.",
      detail:
        "41% always read them, up from 29% a year earlier. A complete Google Business Profile makes customers 2.7x more likely to see a business as reputable, and learning resources convert 27.4% of form viewers against 22.16% for all forms.",
      stats: [
        {
          id: "reviews-97",
          docLine: "97% of consumers read online reviews; 41% always read them, up from 29% a year earlier",
          investorLine: "97% of consumers read online reviews.",
          tags: ["Business"],
          sources: [
            {
              name: "BrightLocal Local Consumer Review Survey 2026",
              url: "https://www.brightlocal.com/learn/local-customer-review-survey/",
            },
          ],
        },
        {
          id: "gbp-2.7",
          docLine:
            "A complete Google Business Profile makes customers 2.7x more likely to see a business as reputable (Google data)",
          investorLine: "A complete Google Business Profile makes customers 2.7x more likely to see a business as reputable.",
          tags: ["Business"],
          sources: [{ name: "BrightLocal", url: BL_SEO }],
        },
        {
          id: "magnet-27",
          docLine:
            "Learning resources convert 27.4% and interactive tools 26.44% of form viewers, vs. 22.16% for all forms",
          investorLine: "Learning resources convert 27.4% of form viewers, against 22.16% for all forms.",
          tags: ["Business"],
          sources: [{ name: "MailerLite", url: "https://www.mailerlite.com/blog/best-lead-magnet-statistics" }],
        },
      ],
    },
    {
      id: "speed",
      headline: "Answering fast is what turns customers into leads.",
      detail:
        "Firms that tried to reach an online lead within an hour were nearly 7x as likely to qualify it as firms an hour slower, and 60x+ as likely as firms waiting 24+ hours.",
      stats: [
        {
          id: "hbr-7x",
          docLine:
            "Firms that tried to reach an online lead within an hour were nearly 7x as likely to qualify it as firms an hour slower, and 60x+ as likely as firms waiting 24+ hours",
          investorLine:
            "Firms that tried to reach an online lead within an hour were nearly 7x as likely to qualify it.",
          tags: ["Academic"],
          sources: [{ name: "HBR, Oldroyd et al. 2011 (BYU record)", url: "https://scholarsarchive.byu.edu/facpub/9711" }],
        },
      ],
    },
  ],
  result: {
    verdict: "Partly supported.",
    note: "The research on answering fast is strong, and some of it is academic. The rest shows how customers search, book, and how they find who to trust. It doesn't yet show a business getting more leads after adding these services. Our first clients will give us that number.",
  },
};

/** Four cards: the groups, Brightside plugs in, every service on one card, answering fast. */
const [groups, dock, ropes, ...rest] = FULL.steps;
const perGroup = rest.slice(0, 5);
const picks = perGroup.map((s) => ({ group: s.group!, stat: s.stats[0] }));

export const TEST2: Test2Content = {
  ...FULL,
  steps: [
    groups,
    dock,
    { ...ropes, headline: "One service for each way customers reach a business.", picks, stats: picks.map((p) => p.stat) },
    rest[5],
  ],
};

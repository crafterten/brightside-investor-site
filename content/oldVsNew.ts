import type { Stat } from "./types";
import { TEST1 } from "./test1";
import { TEST4 } from "./test4";
import { TEST6 } from "./test6";

const ALL = [...TEST1.steps, ...TEST4.steps, ...TEST6.steps].flatMap((s) => s.stats);
/** Competitor figures reuse the sourced stats from the hypothesis sections. */
const byId = (id: string): Stat => {
  const st = ALL.find((s) => s.id === id);
  if (!st) throw new Error(`missing stat ${id}`);
  return st;
};

export const OLD_VS_NEW = {
  eyebrow: "Why now",
  title: "Competitive analysis and positioning",
  lead: "Most local service businesses, especially contractors, still market the way they did twenty years ago. They use the same channels as every competitor in town and leave technology and AI on the table.",
  old: {
    heading: "The old way: paying for exposure",
    body: "Word of mouth, flyers, yard signs, directory listings and cold calls. The owner pays up front with no idea how many jobs it will bring in, so growth rides on reputation, referrals and the season.",
  },
  modern: {
    heading: "The modern way: paying for results",
    body: "Targeted ads put the business in front of homeowners who need the service right now. Landing pages capture the lead, AI answers and qualifies it in seconds, and every step is tracked so spend goes where it works.",
  },
  tableHead: ["Traditional marketing", "Modern lead generation"],
  rows: [
    ["Flyers, signs and directories", "Meta and Google ads"],
    ["Paying for exposure", "Paying for measurable opportunities"],
    ["Slow, manual follow-up", "Instant AI and SMS follow-up"],
    ["Missed calls go to voicemail", "Every lead answered, day or night"],
    ["No way to track what works", "Real-time performance tracking"],
    ["Feast or famine job flow", "Steady, predictable lead flow"],
  ] as [string, string][],
  competitorsTitle: "Who else owners can buy from",
  competitorsHead: ["Option", "How they charge", "Where it falls short"],
  competitors: [
    {
      name: "Marketing agencies",
      charge: "A monthly retainer, often up to $3,000, results or not.",
      gap: "60% of owners who dropped an agency said it was for no real results.",
      stats: [byId("outsource"), byId("roi")],
    },
    {
      name: "Google Local Services Ads",
      charge: "Per lead, about $57 for plumbing and $76 for HVAC.",
      gap: "The owner still has to answer, and Google now bills for some missed calls.",
      stats: [byId("lsaPrices"), byId("lsa-billing")],
    },
    {
      name: "Lead sellers like Service Direct",
      charge: "Per lead, $60 to $255 for plumbing.",
      gap: "They hand over a name. Answering, follow-up and booking are still on the owner.",
      stats: [byId("sd")],
    },
    {
      name: "AI receptionist and texting apps",
      charge: "A monthly software subscription.",
      gap: "The owner sets it up and runs it, and it doesn't find new customers.",
      stats: [],
    },
    {
      name: "Brightside",
      charge: "$0 upfront, billed weekly only for qualified leads, up to a cap the owner sets.",
      gap: "We find, recover and deliver leads, and the owner is as involved as they choose.",
      stats: [byId("offer")],
      ours: true,
    },
  ],
  positioning:
    "For small home-service businesses that can't afford to waste a dollar or a call, Brightside does the work for them and charges only when a lead is delivered. Agencies do the work but charge either way, and per-lead sellers leave the work to the owner.",
  /** positioning map: x 0 = owner pays regardless, 1 = owner pays only for leads; y 0 = owner does the work, 1 = done for them */
  map: {
    x: ["Owner pays either way", "Owner pays only for leads"],
    y: ["Owner does the work", "Done for the owner"],
    points: [
      { name: "Agencies", x: 0.2, y: 0.78 },
      { name: "AI apps", x: 0.15, y: 0.2 },
      { name: "Google ads", x: 0.72, y: 0.3 },
      { name: "Lead sellers", x: 0.85, y: 0.15 },
      { name: "Brightside", x: 0.82, y: 0.85, ours: true },
    ],
  },
  flowTitle: "How Brightside helps local businesses scale",
  flow: [
    { title: "Targeted ads", body: "Reach homeowners nearby who need the service" },
    { title: "Landing page", body: "Turn clicks into contact details" },
    { title: "AI qualification", body: "Respond in seconds and sort serious buyers" },
    { title: "Booked estimate", body: "Put the appointment on the calendar" },
    { title: "Closed job", body: "Turn qualified leads into paying customers" },
  ],
};

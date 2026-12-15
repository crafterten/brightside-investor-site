/** Customer relationship plan and sales tactics. Each item points back to the finding it answers. */
export const RELATIONSHIPS = {
  eyebrow: "Keeping and winning clients",
  title: "Customer relationships and sales tactics",
  relationshipsHead: "How we build the relationship",
  relationships: [
    {
      name: "Proof every week",
      body: "Every Friday charge comes with call recordings and a lead log, so the owner sees exactly what they paid for.",
      because: "Owners drop agencies over missing results and a lack of transparency (hypothesis 4).",
    },
    {
      name: "No contract, owner sets the cap",
      body: "Clients can leave any week, so we have to earn the next one. The owner sets a monthly cap and can change it.",
      because: "Owners' own advice to each other is not to sign a long-term contract (hypothesis 4).",
    },
    {
      name: "As involved as they want",
      body: "Owners talk to us directly and choose how hands-on to be, from a weekly check-in to leaving it all to us.",
      because: "Owners make marketing decisions themselves, usually alone (hypothesis 4).",
    },
    {
      name: "A referral loop",
      body: "Every signed client is asked for referrals once they have seen results.",
      because: "Referrals are the top source of customers for small-business owners (hypothesis 8).",
    },
  ],
  tacticsHead: "Sales tactics, built on Cialdini's principles",
  tactics: [
    {
      principle: "Reciprocity",
      tactic: "We give before we ask: a free missed-call audit or a website mockup before any pitch.",
    },
    {
      principle: "Authority",
      tactic: "We open with Google's own billing change, a fact the owner can check, not our opinion.",
    },
    {
      principle: "Commitment and consistency",
      tactic: "We ask for a small yes first: one week, $0 upfront, with a cap the owner sets. Each week after that is the owner choosing to stay.",
    },
    {
      principle: "Social proof",
      tactic: "Once we have clients, we show results from owners in the same trade, and referred owners hear it from a peer.",
    },
  ],
};

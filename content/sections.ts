export type SectionKind = "story" | "intro" | "test";

export type SectionMeta = {
  id: string;
  kind: SectionKind;
  number?: number;
  title: string;
};

/** Page order. Titles match the grading rubric. Ids stay the same so old #links still work. */
export const SECTIONS: SectionMeta[] = [
  { id: "mission", kind: "story", title: "Mission, vision and value proposition" },
  { id: "old-vs-new", kind: "story", title: "Competitive analysis and positioning" },
  { id: "intro", kind: "intro", title: "Market research plan" },
  { id: "problem", kind: "test", number: 1, title: "Value proposition: the problem" },
  { id: "service", kind: "test", number: 2, title: "Value proposition: our service" },
  { id: "target-customer", kind: "test", number: 3, title: "Target customer profile" },
  { id: "customer-preferences", kind: "test", number: 4, title: "Consumer behavior and customer preferences" },
  { id: "mvp", kind: "test", number: 5, title: "MVP and product-market fit" },
  { id: "pricing", kind: "test", number: 6, title: "Pricing strategy" },
  { id: "brand-identity", kind: "test", number: 7, title: "Brand identity" },
  { id: "marketing-campaign", kind: "test", number: 8, title: "Marketing channels and campaign" },
  { id: "relationships", kind: "story", title: "Customer relationships and sales tactics" },
];

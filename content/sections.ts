export type SectionKind = "intro" | "test" | "closing";

export type SectionMeta = {
  id: string;
  kind: SectionKind;
  number?: number;
  title: string;
};

export const SECTIONS: SectionMeta[] = [
  { id: "intro", kind: "intro", title: "Our hypothesis tests" },
  { id: "problem", kind: "test", number: 1, title: "Problem" },
  { id: "service", kind: "test", number: 2, title: "Service" },
  { id: "target-customer", kind: "test", number: 3, title: "Target customer" },
  { id: "customer-preferences", kind: "test", number: 4, title: "Customer preferences" },
  { id: "mvp", kind: "test", number: 5, title: "MVP" },
  { id: "pricing", kind: "test", number: 6, title: "Pricing" },
  { id: "brand-identity", kind: "test", number: 7, title: "Brand identity" },
  { id: "marketing-campaign", kind: "test", number: 8, title: "Marketing campaign" },
  { id: "closing", kind: "closing", title: "What launch data will prove" },
];

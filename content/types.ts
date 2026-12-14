export type SourceTag = "Gov" | "Academic" | "Business" | "Other" | "Unsourced";

export type Source = { name: string; url: string };

/** One statistic. docLine is the doc's wording, kept for fact-checking; investorLine is what renders. */
export type Stat = {
  id: string;
  docLine: string;
  investorLine: string;
  tags: SourceTag[];
  sources: Source[];
  /** Where docLine is quoted from: the investor doc (default) or the BrightSite research file. */
  origin?: "doc" | "brightsite" | "owner";
};

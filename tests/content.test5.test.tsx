import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TEST5 } from "@/content/test5";
import { MvpSection } from "@/components/sections/MvpSection";

describe("test 5 MVP", () => {
  it("uses the owner's own description, word for word", () => {
    expect(TEST5.site).toBe(
      "A website we direct our interested customers to so they can see everything we offer, our pricing, and some example automations.",
    );
    expect(TEST5.plan).toBe(
      "Our minimum service would be grabbing leads that a business missed, once we make steady cash flow from pulling in missed leads or get referred to other businesses, then we can scale",
    );
  });
  it("shows a placeholder until the site link exists", () => {
    expect(TEST5.url).toBeNull();
    const { getByText } = render(<MvpSection />);
    expect(getByText(/link coming soon/i)).toBeTruthy();
  });
  it("draws the path from missed leads to scale", () => {
    expect(TEST5.path).toHaveLength(3);
    const { container } = render(<MvpSection />);
    expect(container.querySelectorAll("[data-mvp-stage]")).toHaveLength(3);
  });
});

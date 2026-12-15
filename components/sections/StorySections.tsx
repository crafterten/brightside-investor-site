import { SECTIONS } from "@/content/sections";
import { IntroSection } from "./IntroSection";
import { OldVsNewSection } from "./OldVsNewSection";
import { MissionSection } from "./MissionSection";
import { RelationshipsSection } from "./RelationshipsSection";
import { ProblemSection } from "./ProblemSection";
import { ServiceSection } from "./ServiceSection";
import { TargetSection } from "./TargetSection";
import { PreferencesSection } from "./PreferencesSection";
import { MvpSection } from "./MvpSection";
import { PricingSection } from "./PricingSection";
import { BrandSection } from "./BrandSection";
import { MarketingSection } from "./MarketingSection";
import { SectionShell } from "./SectionShell";
import styles from "./SectionShell.module.css";

export function StorySections() {
  return (
    <>
      {SECTIONS.map((s) => {
        if (s.id === "mission") return <MissionSection key={s.id} />;
        if (s.id === "old-vs-new") return <OldVsNewSection key={s.id} />;
        if (s.id === "relationships") return <RelationshipsSection key={s.id} />;
        if (s.id === "intro") return <IntroSection key={s.id} />;
        if (s.id === "problem") return <ProblemSection key={s.id} />;
        if (s.id === "service") return <ServiceSection key={s.id} />;
        if (s.id === "target-customer") return <TargetSection key={s.id} />;
        if (s.id === "customer-preferences") return <PreferencesSection key={s.id} />;
        if (s.id === "mvp") return <MvpSection key={s.id} />;
        if (s.id === "pricing") return <PricingSection key={s.id} />;
        if (s.id === "brand-identity") return <BrandSection key={s.id} />;
        if (s.id === "marketing-campaign") return <MarketingSection key={s.id} />;
        return (
          <SectionShell key={s.id} id={s.id} title={s.title} number={s.number}>
            <p className={styles.placeholder}>Coming next.</p>
          </SectionShell>
        );
      })}
    </>
  );
}

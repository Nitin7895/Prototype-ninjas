import { Hero } from "@/components/home/Hero";
import { LogoShowcase } from "@/components/home/LogoShowcase";
import { ProductExplorer } from "@/components/home/ProductExplorer";
import { CatalogueBand, FinalCta, HowItWorks, TrustRow, WhyUs } from "@/components/home/Sections";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustRow />
      <ProductExplorer />
      <LogoShowcase />
      <HowItWorks />
      <WhyUs />
      <CatalogueBand />
      <FinalCta />
    </>
  );
}

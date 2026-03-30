"use client";

import { useState } from "react";
import Header from "@/components/Header";
import TabNavigation from "@/components/TabNavigation";
import TamSamSom from "@/components/tabs/TamSamSom";
import UnitEconomics from "@/components/tabs/UnitEconomics";
import ProductDevCosts from "@/components/tabs/ProductDevCosts";
import GoToMarket from "@/components/tabs/GoToMarket";
import TeamAndAsk from "@/components/tabs/TeamAndAsk";
import ExecutiveSummary from "@/components/tabs/ExecutiveSummary";
import TheNeed from "@/components/tabs/TheNeed";
import TheSolution from "@/components/tabs/TheSolution";
import CompetitiveLandscape from "@/components/tabs/CompetitiveLandscape";
import FeatureComparison from "@/components/tabs/FeatureComparison";

// Set to true to also show the original strategy report tabs
const SHOW_LEGACY_TABS = false;

const newTabs = [
  { id: "tam-sam-som", label: "TAM-SAM-SOM" },
  { id: "unit-economics", label: "Unit Economics" },
  { id: "dev-costs", label: "Development Costs" },
  { id: "gtm", label: "Go-to-Market" },
  { id: "team-ask", label: "Team & Ask" },
];

const legacyTabs = [
  { id: "executive-summary", label: "Executive Summary" },
  { id: "the-need", label: "The Need" },
  { id: "the-solution", label: "The Solution" },
  { id: "competitive-landscape", label: "Competitive Landscape" },
  { id: "feature-comparison", label: "Feature Comparison Matrix" },
];

const tabComponents: Record<string, React.ReactNode> = {
  "tam-sam-som": <TamSamSom />,
  "unit-economics": <UnitEconomics />,
  "dev-costs": <ProductDevCosts />,
  gtm: <GoToMarket />,
  "team-ask": <TeamAndAsk />,
  "executive-summary": <ExecutiveSummary />,
  "the-need": <TheNeed />,
  "the-solution": <TheSolution />,
  "competitive-landscape": <CompetitiveLandscape />,
  "feature-comparison": <FeatureComparison />,
};

export default function Home() {
  const tabs = SHOW_LEGACY_TABS ? [...newTabs, ...legacyTabs] : newTabs;
  const [activeTab, setActiveTab] = useState(tabs[0].id);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Rainbow left accent */}
      <div className="rainbow-border" />

      <div className="ml-[6px]">
        <Header />
        <TabNavigation
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
        <main className="flex-1 bg-white">{tabComponents[activeTab]}</main>
      </div>
    </div>
  );
}

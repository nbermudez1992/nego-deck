import MetricCard from "../MetricCard";
import ContentCard from "../ContentCard";
import DataTable from "../DataTable";

export default function UnitEconomics() {
  return (
    <div className="px-8 py-6 max-w-5xl">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        Unit Economics
      </h2>
      <p className="text-gray-600 mb-6">
        Detailed cost breakdown per negotiation session, pricing model, and path
        to healthy SaaS margins. All costs based on current API pricing from
        Deepgram, Hume AI, and OpenAI.
      </p>

      {/* Cost per Session */}
      <ContentCard
        title="Cost per Session (45-min negotiation)"
        titleColor="text-red-700"
        borderColor="border-red-400"
        bgColor="bg-red-50"
      >
        <DataTable
          headers={["Component", "Cost / min", "45-min Session"]}
          rows={[
            ["Deepgram Nova-3 STT (streaming)", "$0.0077", "$0.35"],
            ["Hume AI Emotion (audio)", "$0.064", "$2.88"],
            ["LLM Inference (GPT-4o mini)", "~$0.002", "~$0.09"],
            ["RAG / Vector DB (Pinecone)", "~$0.001", "~$0.05"],
            ["Web Search API (fact-check)", "~$0.005", "~$0.23"],
            ["Cloud infra (compute/storage)", "~$0.003", "~$0.14"],
            [
              <strong key="total">Total COGS per session</strong>,
              "",
              <strong key="total-val" className="text-red-700">
                ~$3.74
              </strong>,
            ],
          ]}
          highlightFirstCol
        />
        <p className="mt-3 text-xs text-gray-500">
          At 20 sessions/month per user → Monthly COGS per user: ~$75
        </p>
      </ContentCard>

      {/* Revenue Model */}
      <ContentCard
        title="Revenue Model — Pricing Tiers"
        titleColor="text-green-700"
        borderColor="border-green-400"
        bgColor="bg-green-50"
      >
        <DataTable
          headers={["Tier", "Includes", "Price / user / mo", "Gross Margin"]}
          rows={[
            [
              "Starter",
              "STT + coaching only (no emotion)",
              "$99",
              "~75%",
            ],
            ["Professional", "Full stack (all 4 streams)", "$179", "~58%"],
            [
              "Enterprise",
              "Custom + dedicated onboarding",
              "$249+",
              "~65%+",
            ],
          ]}
          highlightFirstCol
        />
        <p className="mt-3 text-xs text-gray-500">
          Starter tier excludes Hume AI emotion layer, reducing COGS to ~$25/mo
          per user. Enterprise benefits from volume API discounts.
        </p>
      </ContentCard>

      {/* SaaS Metrics */}
      <h3 className="text-lg font-bold text-gray-900 mt-8 mb-4">
        Target SaaS Metrics
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
        <MetricCard
          label="Blended Gross Margin"
          value="65–70%"
          sublabel="Improving with scale"
          color="text-green-700"
        />
        <MetricCard
          label="CAC (Enterprise)"
          value="$15–25K"
          sublabel="Founder-led sales initially"
          color="text-orange-600"
        />
        <MetricCard
          label="LTV (Enterprise, 3yr)"
          value="$150K+"
          sublabel="35 seats × $179 × 36 mo"
          color="text-indigo-700"
        />
        <MetricCard
          label="LTV : CAC Ratio"
          value="6:1 – 10:1"
          sublabel="Target > 3:1"
          color="text-blue-700"
        />
        <MetricCard
          label="CAC Payback"
          value="< 18 mo"
          sublabel="Enterprise benchmark"
          color="text-purple-700"
        />
        <MetricCard
          label="Net Revenue Retention"
          value="> 120%"
          sublabel="Seat expansion + upsell"
          color="text-teal-700"
        />
      </div>

      {/* Margin Improvement */}
      <ContentCard
        title="Margin Improvement Levers"
        titleColor="text-indigo-700"
        borderColor="border-indigo-400"
        bgColor="bg-indigo-50"
      >
        <ul className="list-disc list-inside space-y-1 mt-2">
          <li>
            Self-hosted STT models (Whisper) reduce STT cost by ~70%
          </li>
          <li>
            Fine-tuned smaller LLMs replace GPT-4o for real-time prompts
          </li>
          <li>Emotion layer becomes optional premium add-on</li>
          <li>Volume pricing from Deepgram/Hume at scale (&gt;1M min/mo)</li>
          <li>
            At scale (1,000+ users): blended COGS drops to ~$40/user/mo →
            margins exceed 75%
          </li>
        </ul>
      </ContentCard>
    </div>
  );
}

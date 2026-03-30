import MetricCard from "../MetricCard";
import ContentCard from "../ContentCard";
import DataTable from "../DataTable";

export default function TamSamSom() {
  return (
    <div className="px-8 py-6 max-w-5xl">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        Market Opportunity
      </h2>
      <p className="text-gray-600 mb-6">
        The convergence of real-time AI, procurement digitization, and the
        negotiation training boom creates a massive addressable market for a
        live AI negotiation copilot.
      </p>

      {/* TAM / SAM / SOM Visual */}
      <div className="flex flex-col items-center mb-8">
        <div className="relative flex items-center justify-center">
          {/* TAM circle */}
          <div className="w-72 h-72 rounded-full bg-indigo-50 border-2 border-indigo-200 flex items-center justify-center">
            {/* SAM circle */}
            <div className="w-48 h-48 rounded-full bg-indigo-100 border-2 border-indigo-300 flex items-center justify-center">
              {/* SOM circle */}
              <div className="w-24 h-24 rounded-full bg-indigo-600 border-2 border-indigo-700 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-white font-bold text-sm">SOM</p>
                  <p className="text-white text-xs">$15–50M</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex gap-8 mt-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-indigo-50 border border-indigo-200" />
            <span className="text-gray-600">TAM $23B</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-indigo-100 border border-indigo-300" />
            <span className="text-gray-600">SAM $3.2B</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-indigo-600" />
            <span className="text-gray-600">SOM $15–50M</span>
          </div>
        </div>
      </div>

      {/* TAM */}
      <ContentCard
        title="TAM — $23B+ (Conversation Intelligence + Negotiation Training)"
        titleColor="text-indigo-800"
        borderColor="border-indigo-400"
        bgColor="bg-indigo-50"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3">
          <MetricCard
            label="Conversation Intelligence"
            value="~$23B"
            sublabel="2024, → $50B by 2032 (CAGR ~10%)"
            color="text-indigo-700"
          />
          <MetricCard
            label="Negotiation Training"
            value="~$2.5B"
            sublabel="2024, → $4.5B by 2033 (CAGR ~7%)"
            color="text-purple-700"
          />
          <MetricCard
            label="Procurement Software"
            value="~$8B"
            sublabel="2024, → $18B by 2032 (CAGR ~10%)"
            color="text-blue-700"
          />
        </div>
      </ContentCard>

      {/* SAM */}
      <ContentCard
        title="SAM — $3.2B (Real-Time Coaching for Procurement & Sales)"
        titleColor="text-purple-800"
        borderColor="border-purple-400"
        bgColor="bg-purple-50"
      >
        <ul className="list-disc list-inside space-y-1 mt-2">
          <li>
            Focused segment: real-time AI coaching tools for procurement and
            strategic sourcing teams
          </li>
          <li>
            ~500K+ procurement professionals globally in mid-to-large
            enterprises
          </li>
          <li>
            At $150/user/month = ~$900M addressable for procurement alone
          </li>
          <li>Adding sales negotiation teams expands to ~$3.2B</li>
        </ul>
      </ContentCard>

      {/* SOM */}
      <ContentCard
        title="SOM — $15–50M (Year 1–3 Realistic Capture)"
        titleColor="text-blue-800"
        borderColor="border-blue-400"
        bgColor="bg-blue-50"
      >
        <DataTable
          headers={["Year", "Accounts", "Avg Seats", "Price/seat/mo", "ARR"]}
          rows={[
            ["Year 1", "50", "20", "$150", "$1.8M"],
            ["Year 2", "200", "30", "$150", "$10.8M"],
            ["Year 3", "500", "35", "$150", "$31.5M"],
          ]}
          highlightFirstCol
        />
        <p className="mt-3 text-xs text-gray-500">
          Conservative trajectory. For reference, Gong reached ~$300M ARR in ~8
          years from founding.
        </p>
      </ContentCard>

      {/* Market Comps */}
      <ContentCard
        title="Comparable Market Players"
        titleColor="text-gray-800"
        borderColor="border-gray-300"
        bgColor="bg-gray-50"
      >
        <DataTable
          headers={["Company", "Category", "ARR / Funding", "Valuation"]}
          rows={[
            [
              "Gong",
              "Post-call Analytics",
              "~$300M ARR",
              "$7.2B (peak) → ~$4.5B (2024)",
            ],
            ["Spiky", "Real-time Coaching", "$5.9M raised", "Series A"],
            [
              "Revenue.io",
              "Real-time Call Coaching",
              "~$95/user/mo",
              "Growth stage",
            ],
            [
              "Pactum",
              "Autonomous Negotiation",
              "$100M+ raised (Series C $54M)",
              "Enterprise custom",
            ],
          ]}
          highlightFirstCol
        />
      </ContentCard>
    </div>
  );
}

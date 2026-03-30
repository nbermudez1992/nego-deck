import ContentCard from "../ContentCard";
import MetricCard from "../MetricCard";
import DataTable from "../DataTable";

export default function ProductDevCosts() {
  return (
    <div className="px-8 py-6 max-w-5xl">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        Product Development Costs
      </h2>
      <p className="text-gray-600 mb-6">
        A lean, AI-first development approach. One founder with heavy AI tooling
        can build the MVP, scaling the team only as revenue justifies it.
        Bootstrapping is viable.
      </p>

      {/* Phase 0 */}
      <ContentCard
        title="Phase 0: Bootstrap MVP (Months 1–4) — ~$15K total"
        titleColor="text-orange-700"
        borderColor="border-orange-400"
        bgColor="bg-orange-50"
      >
        <p className="mb-3">
          <strong>Team:</strong> 1 founder / full-stack dev + AI tools (Cursor,
          Claude, Copilot)
        </p>
        <p className="mb-3">
          <strong>AI-assisted development:</strong> ~80% code generation
        </p>
        <DataTable
          headers={["Item", "Cost"]}
          rows={[
            ["API costs for dev/testing", "$2,000"],
            ["Cloud hosting (Vercel, Railway)", "$500"],
            ["AI dev tools (Cursor Pro, Claude Pro)", "$500"],
            ["Design (AI-generated + Figma)", "$200"],
            ["Domain, misc", "$300"],
            ["Founder time (opportunity cost)", "~$12,000"],
            [
              <strong key="t">Total</strong>,
              <strong key="tv">~$15,500</strong>,
            ],
          ]}
          highlightFirstCol
        />
      </ContentCard>

      {/* Phase 1 */}
      <ContentCard
        title="Phase 1: Closed Beta (Months 5–8) — ~$8K/month"
        titleColor="text-blue-700"
        borderColor="border-blue-400"
        bgColor="bg-blue-50"
      >
        <p className="mb-3">
          <strong>Team:</strong> 1 founder + 1 part-time contractor
        </p>
        <DataTable
          headers={["Item", "Monthly Cost"]}
          rows={[
            ["Founder salary", "$0 (equity only)"],
            ["Contractor (ML/audio specialist)", "$4,000"],
            ["API & infrastructure (10 beta users)", "$2,000"],
            ["AI tools & services", "$500"],
            ["Legal, accounting, misc", "$1,500"],
            [
              <strong key="t">Total</strong>,
              <strong key="tv">~$8,000/mo</strong>,
            ],
          ]}
          highlightFirstCol
        />
      </ContentCard>

      {/* Phase 2 */}
      <ContentCard
        title="Phase 2: Launch (Months 9–12) — ~$25K/month"
        titleColor="text-green-700"
        borderColor="border-green-400"
        bgColor="bg-green-50"
      >
        <p className="mb-3">
          <strong>Team:</strong> 2 founders + 1 contractor + 1 part-time sales
        </p>
        <DataTable
          headers={["Item", "Monthly Cost"]}
          rows={[
            ["Founders (2 × $3K minimal salary)", "$6,000"],
            ["Contractor (full-time)", "$5,000"],
            ["Part-time sales + commission", "$4,000"],
            ["API & infrastructure (50 users)", "$5,000"],
            ["Marketing & content", "$2,000"],
            ["Misc (legal, tools, office)", "$3,000"],
            [
              <strong key="t">Total</strong>,
              <strong key="tv">~$25,000/mo</strong>,
            ],
          ]}
          highlightFirstCol
        />
      </ContentCard>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-8">
        <MetricCard
          label="Total Year 1 Burn"
          value="$150–200K"
          sublabel="Bootstrappable"
          color="text-red-600"
        />
        <MetricCard
          label="Break-even Target"
          value="~100 users"
          sublabel="@ $179/mo = $17.9K MRR"
          color="text-green-600"
        />
        <MetricCard
          label="Funding Needed"
          value="$100–200K"
          sublabel="Angel check or savings"
          color="text-indigo-600"
        />
      </div>

      {/* AI Leverage */}
      <ContentCard
        title="AI Leverage Points in Development"
        titleColor="text-purple-700"
        borderColor="border-purple-400"
        bgColor="bg-purple-50"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
          {[
            ["Code generation", "80% of frontend/backend via Cursor + Claude"],
            ["Testing", "AI-generated test suites & edge cases"],
            ["Documentation", "Auto-generated API docs & user guides"],
            ["Design", "AI mockups → production components"],
            ["Marketing copy", "AI-drafted blog posts, landing pages, emails"],
            ["Customer support", "AI chatbot from day 1"],
          ].map(([title, desc]) => (
            <div
              key={title}
              className="bg-white border border-purple-100 rounded p-3"
            >
              <p className="font-semibold text-sm text-purple-700">{title}</p>
              <p className="text-xs text-gray-600">{desc}</p>
            </div>
          ))}
        </div>
      </ContentCard>
    </div>
  );
}

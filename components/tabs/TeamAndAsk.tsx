import ContentCard from "../ContentCard";
import MetricCard from "../MetricCard";
import DataTable from "../DataTable";

export default function TeamAndAsk() {
  return (
    <div className="px-8 py-6 max-w-5xl">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Team & Ask</h2>
      <p className="text-gray-600 mb-6">
        A lean founding team with deep domain expertise, supported by AI-first
        development practices. Two funding paths: pre-seed raise or bootstrap.
      </p>

      {/* Founding Team */}
      <ContentCard
        title="Founding Team"
        titleColor="text-indigo-700"
        borderColor="border-indigo-400"
        bgColor="bg-indigo-50"
      >
        <div className="space-y-4 mt-2">
          <div className="bg-white border border-indigo-100 rounded-lg p-4">
            <p className="font-semibold text-indigo-800">
              CEO / Product — [Founder Name]
            </p>
            <p className="text-sm text-gray-600 mt-1">
              Procurement & negotiation domain expertise. Understands the
              buyer&apos;s table, vendor dynamics, and what coaching matters in the
              moment.
            </p>
          </div>
          <div className="bg-white border border-indigo-100 rounded-lg p-4">
            <p className="font-semibold text-indigo-800">
              CTO — [Founder Name]
            </p>
            <p className="text-sm text-gray-600 mt-1">
              ML / audio / real-time systems. Experience with streaming
              pipelines, LLM orchestration, and low-latency inference.
            </p>
          </div>
          <div className="bg-white border border-indigo-100 rounded-lg p-4">
            <p className="font-semibold text-gray-700">Advisors</p>
            <p className="text-sm text-gray-600 mt-1">
              Procurement industry veterans, AI researchers, enterprise SaaS
              operators.
            </p>
          </div>
        </div>
      </ContentCard>

      {/* The Ask */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg p-6 my-8">
        <h3 className="text-xl font-bold mb-2">The Ask: $500K Pre-Seed</h3>
        <p className="text-indigo-100 text-sm">
          12-month runway to reach product-market fit, 50+ paying customers, and
          $100K+ MRR.
        </p>
      </div>

      {/* Use of Funds */}
      <ContentCard
        title="Use of Funds (12-month runway)"
        titleColor="text-green-700"
        borderColor="border-green-400"
        bgColor="bg-green-50"
      >
        <DataTable
          headers={["Category", "Amount", "%"]}
          rows={[
            ["Product Development", "$200,000", "40%"],
            ["API & Infrastructure", "$100,000", "20%"],
            ["Sales & Marketing", "$100,000", "20%"],
            ["Operations & Legal", "$50,000", "10%"],
            ["Reserve", "$50,000", "10%"],
            [
              <strong key="t">Total</strong>,
              <strong key="tv">$500,000</strong>,
              <strong key="tp">100%</strong>,
            ],
          ]}
          highlightFirstCol
        />
      </ContentCard>

      {/* Milestones */}
      <ContentCard
        title="Milestones for Series A"
        titleColor="text-purple-700"
        borderColor="border-purple-400"
        bgColor="bg-purple-50"
      >
        <ul className="list-disc list-inside space-y-1 mt-2">
          <li>50+ paying enterprise customers</li>
          <li>$100K+ MRR</li>
          <li>&lt;2s latency in production</li>
          <li>3+ published case studies with measured ROI</li>
          <li>
            <strong>Series A target:</strong> $3–5M at $20–30M valuation
          </li>
        </ul>
      </ContentCard>

      {/* Bootstrap Alternative */}
      <ContentCard
        title="Alternative: Bootstrap Path"
        titleColor="text-orange-700"
        borderColor="border-orange-400"
        bgColor="bg-orange-50"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3">
          <MetricCard
            label="Capital Required"
            value="$150–200K"
            sublabel="Savings or small angel"
            color="text-orange-600"
          />
          <MetricCard
            label="Break-even"
            value="~100 users"
            sublabel="$17.9K MRR"
            color="text-green-600"
          />
          <MetricCard
            label="Trade-off"
            value="Full Ownership"
            sublabel="Slower growth, no dilution"
            color="text-indigo-600"
          />
        </div>
        <p className="mt-3 text-sm text-gray-700">
          With Year 1 burn of $150–200K, this is achievable through personal
          savings or a small angel check. Slower growth trajectory but full
          founder ownership retained.
        </p>
      </ContentCard>
    </div>
  );
}

import ContentCard from "../ContentCard";
import DataTable from "../DataTable";

export default function GoToMarket() {
  return (
    <div className="px-8 py-6 max-w-5xl">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        Go-to-Market Strategy
      </h2>
      <p className="text-gray-600 mb-6">
        A phased GTM approach starting with founder-led sales to design
        partners, scaling through content and community, then building a
        repeatable sales engine.
      </p>

      {/* Phase 1 */}
      <ContentCard
        title="Phase 1: Founder-Led Sales (Months 1–6)"
        titleColor="text-orange-700"
        borderColor="border-orange-400"
        bgColor="bg-orange-50"
      >
        <ul className="list-disc list-inside space-y-1 mt-2">
          <li>
            <strong>Target:</strong> 10–20 design partners (mid-market
            procurement teams)
          </li>
          <li>
            <strong>Channel:</strong> LinkedIn outreach, procurement community
            events, direct network
          </li>
          <li>
            <strong>Offer:</strong> Free beta → discounted annual contract
          </li>
          <li>
            <strong>Focus personas:</strong> CPOs, VPs of Procurement, Category
            Managers
          </li>
          <li>
            <strong>Goal:</strong> Validate product-market fit, collect
            testimonials, iterate on UX
          </li>
        </ul>
      </ContentCard>

      {/* Phase 2 */}
      <ContentCard
        title="Phase 2: Content + Community (Months 6–12)"
        titleColor="text-blue-700"
        borderColor="border-blue-400"
        bgColor="bg-blue-50"
      >
        <ul className="list-disc list-inside space-y-1 mt-2">
          <li>
            Procurement-focused content marketing (negotiation tactics blog,
            benchmarks, industry reports)
          </li>
          <li>Partnership with procurement training firms (CIPS, ISM)</li>
          <li>
            Webinar series: &quot;AI in Procurement&quot; thought leadership
          </li>
          <li>Case studies from beta customers with measured ROI</li>
          <li>SEO play: rank for &quot;negotiation coaching software&quot;, &quot;procurement AI&quot;</li>
        </ul>
      </ContentCard>

      {/* Phase 3 */}
      <ContentCard
        title="Phase 3: Scale (Year 2+)"
        titleColor="text-green-700"
        borderColor="border-green-400"
        bgColor="bg-green-50"
      >
        <ul className="list-disc list-inside space-y-1 mt-2">
          <li>Inside sales team (2–3 AEs)</li>
          <li>
            Channel partnerships: procurement consultancies, Salesforce/SAP
            ecosystem
          </li>
          <li>
            Product-led growth: free tier for individual users → team upgrade
          </li>
          <li>
            Conference presence: Procurecon, ISM World, DPW
          </li>
          <li>International expansion (EU procurement teams)</li>
        </ul>
      </ContentCard>

      {/* ICP */}
      <h3 className="text-lg font-bold text-gray-900 mt-8 mb-4">
        Ideal Customer Profile
      </h3>
      <DataTable
        headers={["Criteria", "Target"]}
        rows={[
          ["Company Size", "500+ employees (mid-market to enterprise)"],
          ["Annual Procurement Spend", "$50M+"],
          ["Procurement Team Size", "5+ professionals"],
          ["Deal Value", ">$100K per vendor negotiation"],
          ["Pain Point", "Inconsistent negotiation outcomes, no real-time support"],
          ["Tech Readiness", "Uses Zoom/Teams, open to AI tools"],
        ]}
        highlightFirstCol
      />

      {/* Pricing Strategy */}
      <h3 className="text-lg font-bold text-gray-900 mt-8 mb-4">
        Land & Expand Pricing Strategy
      </h3>
      <ContentCard
        title="Land → Expand → Enterprise"
        titleColor="text-indigo-700"
        borderColor="border-indigo-400"
        bgColor="bg-indigo-50"
      >
        <div className="space-y-3 mt-2">
          <div className="flex gap-3 items-start">
            <span className="bg-indigo-600 text-white text-xs font-bold px-2 py-1 rounded shrink-0">
              LAND
            </span>
            <p>
              5–10 seats at Professional tier ($179/user/mo). Pilot with one
              procurement team.
            </p>
          </div>
          <div className="flex gap-3 items-start">
            <span className="bg-purple-600 text-white text-xs font-bold px-2 py-1 rounded shrink-0">
              EXPAND
            </span>
            <p>
              Department-wide rollout (20–50 seats). Proven ROI from pilot
              drives internal champion advocacy.
            </p>
          </div>
          <div className="flex gap-3 items-start">
            <span className="bg-green-600 text-white text-xs font-bold px-2 py-1 rounded shrink-0">
              ENTERPRISE
            </span>
            <p>
              Custom pricing with dedicated onboarding, SSO, compliance
              features, and white-glove support.
            </p>
          </div>
        </div>
      </ContentCard>
    </div>
  );
}

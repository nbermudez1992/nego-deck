import ContentCard from "../ContentCard";
import MetricCard from "../MetricCard";
import DataTable from "../DataTable";

export default function TeamAndAsk() {
  return (
    <div className="px-8 py-6 max-w-5xl">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Team & Ask</h2>
      <p className="text-gray-600 mb-6">
        A lean founding team combining strategy consulting, product management,
        and software engineering — all graduates of top institutions with
        hands-on AI experience.
      </p>

      {/* Founding Team */}
      <ContentCard
        title="Founding Team"
        titleColor="text-indigo-700"
        borderColor="border-indigo-400"
        bgColor="bg-indigo-50"
      >
        <div className="space-y-4 mt-2">
          {/* CEO */}
          <div className="bg-white border border-indigo-100 rounded-lg p-4">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-semibold text-indigo-800 text-lg">
                  Nicolas Bermudez
                </p>
                <p className="text-sm text-indigo-600 font-medium">
                  CEO & Strategy
                </p>
              </div>
              <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-2 py-1 rounded">
                CEO
              </span>
            </div>
            <p className="text-sm text-gray-600 mt-2">
              Strategy Manager at Accenture with 8+ years advising large
              corporates in corporate strategy, product design, and operating
              models. MBA from London Business School. Harvard Business School
              Certificate of Specialization in Strategy. Former Chief of Staff
              at Procure AI, where he led finance and go-to-market strategy for
              an AI-powered procurement platform. TEDx speaker. Deep domain
              expertise in procurement, financial services, and technology
              strategy.
            </p>
            <div className="flex flex-wrap gap-2 mt-3">
              {[
                "Accenture",
                "Procure AI",
                "LBS MBA",
                "HBS Strategy",
                "TEDx Speaker",
              ].map((tag) => (
                <span
                  key={tag}
                  className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* COO/CPO */}
          <div className="bg-white border border-indigo-100 rounded-lg p-4">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-semibold text-indigo-800 text-lg">
                  Diego Sarasua
                </p>
                <p className="text-sm text-indigo-600 font-medium">
                  COO & Product
                </p>
              </div>
              <span className="bg-purple-100 text-purple-700 text-xs font-bold px-2 py-1 rounded">
                COO / CPO
              </span>
            </div>
            <p className="text-sm text-gray-600 mt-2">
              MBA from London Business School, Dean&apos;s List (top 10%).
              Concentrations in Tech &amp; Analytics and Entrepreneurship, with
              exchange at Kellogg (Northwestern). Industrial Civil Engineer from
              Pontificia Universidad Cat&oacute;lica de Chile. Former Product
              Manager at Tutenlabs, where he led cross-functional agile squads
              building SaaS products for LATAM assistance companies. Founded the
              BI division at Tutenlabs. MBA Internal Consultant at ForeAI (AI
              startup), driving a critical company pivot and generating
              significant new business. Built Oppli, a career management tool,
              using AI-first development.
            </p>
            <div className="flex flex-wrap gap-2 mt-3">
              {[
                "LBS MBA (Dean's List)",
                "Kellogg Exchange",
                "Product Management",
                "AI/RAG",
                "SaaS",
                "ForeAI",
              ].map((tag) => (
                <span
                  key={tag}
                  className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* CTO */}
          <div className="bg-white border border-indigo-100 rounded-lg p-4">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-semibold text-indigo-800 text-lg">
                  Manuel Silva Cavieres
                </p>
                <p className="text-sm text-indigo-600 font-medium">
                  CTO & Engineering
                </p>
              </div>
              <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded">
                CTO
              </span>
            </div>
            <p className="text-sm text-gray-600 mt-2">
              Lead Software Engineer at Light &amp; Wonder, managing a team of 8
              engineers. Previously Lead Software Engineer at Justo and Software
              Engineer at Ripley Chile and Copec. Industrial Engineering &amp;
              Computer Science from Pontificia Universidad Cat&oacute;lica de
              Chile. Deep technical expertise in full-stack development, team
              leadership, and building scalable production systems. Experience
              across Flutter, Python, AWS, and modern web frameworks.
            </p>
            <div className="flex flex-wrap gap-2 mt-3">
              {[
                "Light & Wonder",
                "Team Lead (8 eng)",
                "Full-Stack",
                "Python/AWS",
                "PUC Chile",
              ].map((tag) => (
                <span
                  key={tag}
                  className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </ContentCard>

      {/* Team Strengths */}
      <ContentCard
        title="Why This Team"
        titleColor="text-teal-700"
        borderColor="border-teal-400"
        bgColor="bg-teal-50"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-2">
          <div className="bg-white border border-teal-100 rounded p-3 text-center">
            <p className="font-semibold text-sm text-teal-700">
              Domain Expertise
            </p>
            <p className="text-xs text-gray-600 mt-1">
              Direct procurement AI experience (Procure AI) + strategy
              consulting
            </p>
          </div>
          <div className="bg-white border border-teal-100 rounded p-3 text-center">
            <p className="font-semibold text-sm text-teal-700">
              Product + Engineering
            </p>
            <p className="text-xs text-gray-600 mt-1">
              SaaS product management + production-grade software engineering
            </p>
          </div>
          <div className="bg-white border border-teal-100 rounded p-3 text-center">
            <p className="font-semibold text-sm text-teal-700">
              AI-Native Builders
            </p>
            <p className="text-xs text-gray-600 mt-1">
              Hands-on RAG, LLM, and AI-first development experience across
              the team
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

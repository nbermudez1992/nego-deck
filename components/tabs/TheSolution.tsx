import NumberedCard from "../NumberedCard";

export default function TheSolution() {
  return (
    <div className="px-8 py-6 max-w-5xl">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">
        A Live Copilot for High-Stakes Deals
      </h2>
      <p className="text-gray-700 mb-6 leading-relaxed">
        We provide a silent, real-time negotiation partner that sits alongside
        your team during live commercial conversations. It listens, analyzes,
        and delivers tactical coaching prompts exactly when they matter
        most—enforcing your strategic playbook.
      </p>

      <NumberedCard
        number={1}
        title="Real-Time Tactical Guidance"
        titleColor="text-blue-700"
        numberBg="bg-blue-600"
        borderColor="border-blue-100"
      >
        Identifies counterparty tactics instantly (like anchoring or
        manufactured urgency) and prompts your team with the precise
        counter-response to maintain leverage.
      </NumberedCard>

      <NumberedCard
        number={2}
        title="Instant Fact-Checking"
        titleColor="text-green-700"
        numberBg="bg-green-600"
        borderColor="border-green-100"
      >
        When a vendor makes a claim, the system instantly verifies it against
        market data and your internal contract history, preventing unwarranted
        concessions.
      </NumberedCard>

      <NumberedCard
        number={3}
        title="Executive Visibility"
        titleColor="text-orange-700"
        numberBg="bg-orange-500"
        borderColor="border-orange-100"
      >
        Turns opaque phone calls into measurable data. Leadership gains clear
        visibility into vendor behavior and team execution.
      </NumberedCard>

      {/* Result Banner */}
      <div className="border border-teal-200 bg-teal-50 rounded-lg p-5 mt-6 text-center">
        <h3 className="text-lg font-bold text-teal-700">
          The Result: Protected Margins & Increased EBITDA
        </h3>
      </div>
    </div>
  );
}

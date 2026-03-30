import ContentCard from "../ContentCard";

export default function TheNeed() {
  return (
    <div className="px-8 py-6 max-w-5xl">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">
        The Procurement Skills Gap
      </h2>
      <p className="text-gray-700 mb-6 leading-relaxed">
        Procurement professionals are often tasked with managing millions in
        supplier spend, yet many lack formal training in structured negotiation.
        They frequently lack the proven frameworks and technical knowledge
        required to prepare for, and execute, high-stakes negotiations to
        extract maximum value.
      </p>

      <ContentCard
        title="Direct Impact on EBITDA"
        titleColor="text-orange-700"
        borderColor="border-orange-400"
        bgColor="bg-orange-50"
      >
        <p>
          When procurement teams fail to optimize agreements due to a lack of
          tactical execution, the consequences flow directly to the bottom line.
          Suboptimal deals compound across vendor categories, leaving business
          owners with a significantly lower EBITDA and compounding margin
          compression.
        </p>
      </ContentCard>

      <ContentCard
        title="Loss of Executive Control"
        titleColor="text-orange-700"
        borderColor="border-orange-400"
        bgColor="bg-orange-50"
      >
        <p>
          Business owners currently have little control or visibility over the
          actual performance of their employees when talking to key strategic
          vendors. Without real-time insight and active coaching, leadership is
          flying blind during the critical moments when value is claimed or
          surrendered.
        </p>
      </ContentCard>

      <ContentCard
        title="The Solution: Structured Guardrails"
        titleColor="text-red-700"
        borderColor="border-red-400"
        bgColor="bg-red-50"
      >
        <p>
          By placing a real-time negotiation copilot alongside professionals,
          organizations instantly bridge the skills gap. The system provides the
          missing technical structure, enforces rigorous preparation, and
          ensures that every interaction is optimized for maximum value
          extraction.
        </p>
      </ContentCard>
    </div>
  );
}

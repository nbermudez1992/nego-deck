import ContentCard from "../ContentCard";

export default function ExecutiveSummary() {
  return (
    <div className="px-8 py-6 max-w-5xl">
      <h2 className="text-2xl font-bold text-purple-900 mb-4">
        Product Vision
      </h2>
      <p className="text-gray-700 mb-6 leading-relaxed">
        A real-time AI copilot that sits alongside a negotiator during live
        conversations and delivers tactical coaching prompts — not after the
        meeting, but during it. The system fuses four intelligence streams into
        a single contextual feed:
      </p>

      <ContentCard
        title="Stream 1 — Data Sources (RAG)"
        titleColor="text-blue-800"
        borderColor="border-blue-300"
        bgColor="bg-blue-50"
      >
        <p>
          Retrieval-augmented generation over contracts, emails, CRM history,
          deal precedents. Surfaces relevant clauses and prior commitments the
          moment they become relevant.
        </p>
      </ContentCard>

      <ContentCard
        title="Stream 2 — Preparation Session"
        titleColor="text-blue-800"
        borderColor="border-blue-300"
        bgColor="bg-blue-50"
      >
        <p>
          Structured pre-negotiation coaching to map BATNA, ZOPA, key
          interests, concession strategy, red lines, and ideal outcomes. Becomes
          the live playbook.
        </p>
      </ContentCard>

      <ContentCard
        title="Stream 3 — Emotion Layer (Hume AI)"
        titleColor="text-blue-800"
        borderColor="border-blue-300"
        bgColor="bg-blue-50"
      >
        <p>
          48 dimensions of emotional expression from speech prosody — detecting
          stress, confidence, frustration, bluffing signals, and hesitation in
          both parties.
        </p>
      </ContentCard>

      <ContentCard
        title="Stream 4 — Browsing Agent"
        titleColor="text-blue-800"
        borderColor="border-blue-300"
        bgColor="bg-blue-50"
      >
        <p>
          Real-time web search to verify or refute counterparty factual claims
          (market rates, cost increases, competitor pricing) within seconds.
        </p>
      </ContentCard>

      {/* Core Thesis */}
      <ContentCard
        title="Core Thesis"
        titleColor="text-orange-700"
        borderColor="border-orange-400"
        bgColor="bg-orange-50"
      >
        <p>
          No existing product combines all four intelligence streams in real
          time. The market has post-call analytics (Gong), real-time coaching
          without emotion or context (Spiky, Revenue.io), autonomous
          negotiation agents (Pactum, Nibble), and training simulators
          (LavenirAI, Hyperbound). This product is the first to deliver live,
          contextual, emotion-aware, fact-checked coaching during an actual
          human-to-human negotiation.
        </p>
      </ContentCard>

      {/* Why Now */}
      <ContentCard
        title="Why Now"
        titleColor="text-purple-700"
        borderColor="border-purple-400"
        bgColor="bg-purple-50"
      >
        <p>
          Three cost curves have converged: real-time STT latency below 300ms
          (Deepgram Nova-3), emotion analysis at $0.064/min (Hume AI), and LLM
          inference costs down ~10x in two years. The negotiation training
          market hit ~$2B in 2025, projected to $3.5–5B by 2033. Gartner
          forecasts 50% of organizations will support supplier negotiations
          with AI by 2027.
        </p>
      </ContentCard>
    </div>
  );
}

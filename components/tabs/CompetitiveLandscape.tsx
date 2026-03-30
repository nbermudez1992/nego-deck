import DataTable from "../DataTable";

export default function CompetitiveLandscape() {
  return (
    <div className="px-8 py-6 max-w-5xl">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">
        Competitive Landscape
      </h2>
      <p className="text-gray-700 mb-6 leading-relaxed">
        The landscape segments into four buckets: real-time CI/coaching,
        negotiation-specific prep, autonomous negotiation agents, and training
        simulators. Our product sits in the &quot;real-time, human-led&quot; quadrant
        with the deepest feature stack.
      </p>

      <DataTable
        headers={[
          "Competitor",
          "Category",
          "Stage",
          "Pricing",
          "Key Gap vs. Us",
        ]}
        rows={[
          [
            "Gong",
            "Post-call Analytics",
            "~$7.2B valuation",
            "$5K platform + $1,200–1,600/user/yr",
            "No real-time coaching. All insights post-call. No emotion, no doc grounding, no fact-checking.",
          ],
          [
            "Spiky",
            "Real-time Coaching",
            "Series A",
            "$18–49/user/mo",
            "No emotion intelligence (basic sentiment only), no document grounding, no live web search.",
          ],
          [
            "Avoma",
            "Meeting AI + CI",
            "Growth",
            "$19–39/recorder + $29/seat CI",
            "No emotion layer, no negotiation-specific prep (BATNA/ZOPA), no web validation.",
          ],
          [
            "Revenue.io",
            "Real-time Call Coaching",
            "Growth",
            "~$100–200/user/mo",
            "No emotion analysis, no document RAG, no browsing. Salesforce-only.",
          ],
          [
            "Pactum",
            "Autonomous Negotiation",
            "$54M Series C",
            "Enterprise custom",
            "No human in loop. Bot negotiates autonomously. Works for tail spend, not strategic deals.",
          ],
          [
            "Nibble",
            "Autonomous (e-commerce)",
            "Growth",
            "Custom",
            "Narrow e-commerce price negotiation. No coaching, no human augmentation.",
          ],
          [
            "Negotiations.AI",
            "Negotiation Prep/Sim",
            "Growth",
            "$99–199/mo",
            "Focused on prep (BATNA, anchors, ZOPA, simulation). Not live coaching during calls.",
          ],
          [
            "LavenirAI",
            "Training Simulation",
            "Early",
            "Annual subscription",
            "Avatar-based training only. Does not operate during live negotiations.",
          ],
          [
            "Hyperbound",
            "Training Simulation",
            "Series A",
            "Custom",
            "Practice environment only. Creates AI buyer personas from recordings.",
          ],
          [
            "DealRoom (OSS)",
            "Real-time Prototype",
            "Hackathon MVP",
            "Open source",
            "No emotion layer, no document RAG, no fact-checking, no prep. Proof-of-concept.",
          ],
        ]}
        highlightFirstCol
      />
    </div>
  );
}

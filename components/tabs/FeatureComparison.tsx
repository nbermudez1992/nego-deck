export default function FeatureComparison() {
  const features = [
    "Real-time STT",
    "Live tactical coaching",
    "Emotion/prosody (Hume AI)",
    "Pre-negotiation prep (BATNA/ZOPA)",
    "Document RAG (contracts/emails)",
    "Live web search / fact-check",
    "Negotiation tactic detection",
    "Post-session debrief",
    "CRM integration",
    "Multi-party support",
    "Custom playbook upload",
    "Mobile (in-person)",
    "Counterparty simulation",
  ];

  const companies = [
    "Ours",
    "Gong",
    "Spiky",
    "Revenue.io",
    "Pactum",
    "Neg.AI",
    "DealRoom",
  ];

  // Matrix: true = ✅, "partial" = ⚠️, false = —
  type CellValue = boolean | "partial";
  const matrix: CellValue[][] = [
    [true, true, true, true, false, false, true], // Real-time STT
    [true, false, true, true, false, false, true], // Live tactical coaching
    [true, false, "partial", false, false, false, false], // Emotion
    [true, false, false, false, "partial", true, false], // Pre-negotiation prep
    [true, "partial", false, false, true, false, false], // Document RAG
    [true, false, false, false, false, false, false], // Live web search
    [true, "partial", "partial", false, true, false, false], // Negotiation tactic
    [true, true, "partial", false, false, false, true], // Post-session debrief
    [true, true, true, true, false, false, false], // CRM integration
    [true, true, false, false, false, false, false], // Multi-party
    [true, "partial", false, false, true, false, "partial"], // Custom playbook
    [true, false, false, false, false, false, false], // Mobile
    [true, false, false, false, true, false, false], // Counterparty sim
  ];

  const renderCell = (value: CellValue) => {
    if (value === true) return <span className="text-green-600 text-lg">&#x2705;</span>;
    if (value === "partial")
      return <span className="text-orange-500 text-lg">&#x26A0;&#xFE0F;</span>;
    return <span className="text-gray-400">—</span>;
  };

  return (
    <div className="px-8 py-6 max-w-6xl">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Feature Comparison Matrix
      </h2>

      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-indigo-50">
              <th className="px-4 py-3 text-left font-semibold text-gray-700">
                Feature
              </th>
              {companies.map((c) => (
                <th
                  key={c}
                  className={`px-3 py-3 text-center font-semibold ${
                    c === "Ours" ? "text-indigo-700" : "text-gray-700"
                  }`}
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {features.map((feature, i) => (
              <tr
                key={feature}
                className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}
              >
                <td className="px-4 py-3 font-medium text-gray-800 border-t border-gray-100">
                  {feature}
                </td>
                {matrix[i].map((val, j) => (
                  <td
                    key={j}
                    className={`px-3 py-3 text-center border-t border-gray-100 ${
                      j === 0 ? "bg-indigo-50/50" : ""
                    }`}
                  >
                    {renderCell(val)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

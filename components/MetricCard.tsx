interface MetricCardProps {
  label: string;
  value: string;
  sublabel?: string;
  color?: string;
}

export default function MetricCard({
  label,
  value,
  sublabel,
  color = "text-indigo-700",
}: MetricCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-5 text-center">
      <p className="text-xs uppercase tracking-wide text-gray-500 mb-1">
        {label}
      </p>
      <p className={`text-2xl font-bold ${color}`}>{value}</p>
      {sublabel && (
        <p className="text-xs text-gray-400 mt-1">{sublabel}</p>
      )}
    </div>
  );
}

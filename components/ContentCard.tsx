interface ContentCardProps {
  title: string;
  titleColor?: string;
  borderColor?: string;
  bgColor?: string;
  children: React.ReactNode;
}

export default function ContentCard({
  title,
  titleColor = "text-gray-800",
  borderColor = "border-gray-200",
  bgColor = "bg-gray-50",
  children,
}: ContentCardProps) {
  return (
    <div
      className={`border-l-4 ${borderColor} ${bgColor} rounded-r-lg p-5 mb-4`}
    >
      <h3 className={`font-semibold text-base mb-2 ${titleColor}`}>{title}</h3>
      <div className="text-sm text-gray-700 leading-relaxed">{children}</div>
    </div>
  );
}

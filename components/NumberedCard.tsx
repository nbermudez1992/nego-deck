interface NumberedCardProps {
  number: number;
  title: string;
  titleColor?: string;
  numberBg?: string;
  borderColor?: string;
  children: React.ReactNode;
}

export default function NumberedCard({
  number,
  title,
  titleColor = "text-blue-700",
  numberBg = "bg-blue-600",
  borderColor = "border-blue-100",
  children,
}: NumberedCardProps) {
  return (
    <div
      className={`border ${borderColor} bg-white rounded-lg p-5 mb-4 flex gap-4`}
    >
      <div
        className={`${numberBg} text-white w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0`}
      >
        {number}
      </div>
      <div>
        <h3 className={`font-semibold text-base mb-2 ${titleColor}`}>
          {title}
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed">{children}</p>
      </div>
    </div>
  );
}

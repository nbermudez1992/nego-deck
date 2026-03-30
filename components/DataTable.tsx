interface DataTableProps {
  headers: string[];
  rows: (string | React.ReactNode)[][];
  highlightFirstCol?: boolean;
  headerBg?: string;
}

export default function DataTable({
  headers,
  rows,
  highlightFirstCol = false,
  headerBg = "bg-indigo-50",
}: DataTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <table className="w-full text-sm">
        <thead>
          <tr className={headerBg}>
            {headers.map((h, i) => (
              <th
                key={i}
                className="px-4 py-3 text-left font-semibold text-indigo-900"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={i}
              className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}
            >
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={`px-4 py-3 border-t border-gray-100 ${
                    j === 0 && highlightFirstCol ? "font-semibold" : ""
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

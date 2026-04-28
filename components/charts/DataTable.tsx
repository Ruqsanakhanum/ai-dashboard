"use client";

import { useDataStore } from "../../store/useDataStore";

export default function DataTable() {
  const { data, columns } = useDataStore();

  if (!data.length) {
    return <p className="text-gray-500">No data uploaded</p>;
  }

  return (
    <div className="overflow-auto max-h-[250px]">
      <table className="min-w-full border">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col} className="border px-2 py-1 bg-gray-100">
                {col}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.slice(0, 10).map((row, i) => (
            <tr key={i}>
              {columns.map((col) => (
                <td key={col} className="border px-2 py-1">
                  {row[col]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
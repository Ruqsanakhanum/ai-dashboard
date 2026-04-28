"use client";

import Papa from "papaparse";
import { useDataStore } from "../../store/useDataStore";

export default function CSVUpload() {
  const setData = useDataStore((state) => state.setData);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log("File input changed"); // ✅ DEBUG

    const file = e.target.files?.[0];
    if (!file) return;

    console.log("Selected file:", file.name); // ✅ DEBUG

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        console.log("Parsed Data:", results.data); // ✅ MUST SHOW

        const data = results.data as any[];
        const columns = Object.keys(data[0] || {});

        setData(data, columns); // ✅ IMPORTANT
      },
    });
  };

  return (
    <input type="file" accept=".csv" onChange={handleFileUpload} />
  );
}
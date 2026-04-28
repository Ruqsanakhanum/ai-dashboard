import { create } from "zustand";

interface DataState {
  data: any[];
  columns: string[];

  // 🔥 NEW
  chartConfig: {
    chartType: string;
    x: string;
    y: string;
  } | null;

  setData: (data: any[], columns: string[]) => void;

  // 🔥 NEW
  setChartConfig: (config: any) => void;
}

export const useDataStore = create<DataState>((set) => ({
  data: [],
  columns: [],
  chartConfig: null,

  setData: (data, columns) => set({ data, columns }),

  setChartConfig: (config) => set({ chartConfig: config }),
}));
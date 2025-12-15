import type { Priority } from "@/types/task";

export const PRIORITY_COLORS: Record<Priority, string> = {
  high: "text-[#dc2626]",
  medium: "text-[#ca8a04]",
  low: "text-[#16a34a]",
};

export const PRIORITY_CONFIG: Record<Priority, { label: string; className: string }> = {
  high: {
    label: "High",
    className: "bg-red-100 text-red-700 border-red-200 hover:bg-red-100",
  },
  medium: {
    label: "Medium",
    className: "bg-amber-100 text-amber-700 border-amber-200 hover:bg-amber-100",
  },
  low: {
    label: "Low",
    className: "bg-emerald-100 text-emerald-700 border-emerald-200 hover:bg-emerald-100",
  },
};

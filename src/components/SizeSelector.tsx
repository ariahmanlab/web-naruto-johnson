"use client";

import { useState } from "react";
import { SIZE_CHART } from "@/lib/utils";

interface SizeSelectorProps {
  color: string;
}

export default function SizeSelector({ color }: SizeSelectorProps) {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-semibold text-text-secondary uppercase tracking-wider">
          Size
        </span>
        {selected && (
          <span className="text-xs text-text-muted">
            {SIZE_CHART.find((s) => s.size === selected)?.cm} cm
          </span>
        )}
      </div>
      <div className="grid grid-cols-5 gap-2">
        {SIZE_CHART.map(({ size }) => (
          <button
            key={size}
            onClick={() => setSelected(size)}
            className="h-10 rounded text-sm font-medium transition-all duration-200 border"
            style={{
              backgroundColor: selected === size ? color : "transparent",
              borderColor: selected === size ? color : "#333",
              color: selected === size ? "#000" : "#555",
            }}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
}

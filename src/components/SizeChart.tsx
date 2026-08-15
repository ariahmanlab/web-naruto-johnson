import { SIZE_CHART_SNEAKER, SIZE_CHART_SANDAL } from "@/lib/utils";

interface SizeChartProps {
  type?: "sneaker" | "sandal" | "both";
}

export default function SizeChart({ type = "both" }: SizeChartProps) {
  const showSneaker = type === "sneaker" || type === "both";
  const showSandal = type === "sandal" || type === "both";

  return (
    <div className="space-y-6">
      {showSneaker && (
        <div>
          <p className="text-xs font-bold text-text-muted uppercase tracking-wider mb-3">
            Size Chart — Sneakers
          </p>
          <div className="grid grid-cols-5 gap-2">
            {SIZE_CHART_SNEAKER.map(({ size, cm }) => (
              <div
                key={size}
                className="bg-bg-elevated border border-border rounded-lg py-2 px-1 text-center"
              >
                <p className="text-sm font-bold text-text-primary">{size}</p>
                <p className="text-[10px] text-text-muted mt-0.5">{cm} cm</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {showSandal && (
        <div>
          <p className="text-xs font-bold text-text-muted uppercase tracking-wider mb-3">
            Size Chart — Sandal
          </p>
          <div className="grid grid-cols-4 gap-2">
            {SIZE_CHART_SANDAL.map(({ size, cm }) => (
              <div
                key={size}
                className="bg-bg-elevated border border-border rounded-lg py-2 px-1 text-center"
              >
                <p className="text-sm font-bold text-text-primary">{size}</p>
                <p className="text-[10px] text-text-muted mt-0.5">{cm} cm</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

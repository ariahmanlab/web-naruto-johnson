import { Shield, RefreshCw, Truck, BadgeCheck, RotateCcw } from "lucide-react";

const badges = [
  { icon: RefreshCw, label: "Free Size Exchange", sub: "1x, 7 hari" },
  { icon: Shield, label: "Garansi Sol", sub: "6 bulan" },
  { icon: Truck, label: "COD", sub: "Cek Dulu" },
  { icon: BadgeCheck, label: "100% Original", sub: "5x lipat" },
  { icon: RotateCcw, label: "15 Hari", sub: "Pengembalian" },
];

export default function GuaranteeBadges() {
  return (
    <div className="flex flex-wrap gap-3 justify-center md:justify-start">
      {badges.map((badge) => (
        <div
          key={badge.label}
          className="flex items-center gap-2 bg-bg-elevated px-3 py-2 rounded border border-border"
        >
          <badge.icon size={14} className="text-accent-red shrink-0" />
          <div>
            <p className="text-xs font-medium text-text-primary leading-tight">
              {badge.label}
            </p>
            <p className="text-[10px] text-text-muted">{badge.sub}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

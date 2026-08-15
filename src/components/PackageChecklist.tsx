import { Check } from "lucide-react";

const items = [
  "Sepatu Official Licensed",
  "Hard Box Premium",
  "Acrylic Hang Tag",
  "Sticker Pack Eksklusif",
  "Dust Bag Premium",
];

export default function PackageChecklist() {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-3">
          <div className="w-5 h-5 rounded-full bg-accent-red/20 flex items-center justify-center shrink-0">
            <Check size={12} className="text-accent-red" />
          </div>
          <span className="text-base text-text-secondary">{item}</span>
        </li>
      ))}
    </ul>
  );
}

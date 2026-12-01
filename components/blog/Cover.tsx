import { RefreshCw, Sparkles } from "lucide-react";
import { LogoMark } from "../Logo";
import type { Category } from "@/content/blog/types";

// Decorative article covers drawn with brand tokens (no stock images, nothing to license).
const tone: Record<Category, string> = {
  ai: "from-violet-brand to-navy-800",
  digital: "from-sky-brand to-navy-800",
  ecosystem: "from-flame-500 to-sun-brand",
};

export default function Cover({ category, label, className = "" }: { category: Category; label: string; className?: string }) {
  return (
    <div aria-hidden className={`relative overflow-hidden bg-gradient-to-br ${tone[category]} ${className}`}>
      <div className="absolute -right-10 -bottom-16 h-52 w-52 rounded-full border-[28px] border-white/15" />
      <div className="absolute top-6 right-24 h-14 w-14 rotate-12 rounded-chip bg-white/15" />
      <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-navy-900">{label}</span>
      <span className="absolute bottom-4 left-4 text-white/85">
        {category === "ai" ? <Sparkles size={34} /> : category === "digital" ? <RefreshCw size={34} /> : <LogoMark dark className="h-10 w-10" />}
      </span>
    </div>
  );
}

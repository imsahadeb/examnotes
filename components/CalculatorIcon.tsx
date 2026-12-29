import {
  Briefcase,
  Calculator,
  Clock,
  Coins,
  Landmark,
  Shield,
  TrendingUp,
  ArrowUpRight,
  Layers,
} from "lucide-react";
import type { CalculatorGuide } from "@/lib/calculators";

export function CalculatorIcon({
  name,
  className = "h-4 w-4",
}: {
  name: CalculatorGuide["icon"];
  className?: string;
}) {
  switch (name) {
    case "shield":
      return <Shield className={className} />;
    case "briefcase":
      return <Briefcase className={className} />;
    case "clock":
      return <Clock className={className} />;
    case "trending":
      return <TrendingUp className={className} />;
    case "stairs":
      return <Layers className={className} />;
    case "coins":
      return <Coins className={className} />;
    case "withdraw":
      return <ArrowUpRight className={className} />;
    case "landmark":
      return <Landmark className={className} />;
    case "calculator":
    default:
      return <Calculator className={className} />;
  }
}

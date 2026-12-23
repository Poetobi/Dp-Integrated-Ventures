import {
  Briefcase,
  CheckCircle2,
  ClipboardList,
  Clock,
  FileCheck2,
  Flame,
  HardHat,
  PhoneCall,
  ScanSearch,
  ShieldCheck,
  Ship,
  Users,
} from "lucide-react";

export type ServiceIconName =
  | "flame"
  | "ship"
  | "search"
  | "users"
  | "shield"
  | "briefcase"
  | "clipboard"
  | "scan"
  | "check"
  | "hardhat"
  | "clock"
  | "phone"
  | "quote";

const ICON_MAP = {
  flame: Flame,
  ship: Ship,
  search: ScanSearch,
  scan: ScanSearch,
  users: Users,
  shield: ShieldCheck,
  briefcase: Briefcase,
  clipboard: ClipboardList,
  check: CheckCircle2,
  hardhat: HardHat,
  clock: Clock,
  phone: PhoneCall,
  quote: FileCheck2,
} as const;

export function ServiceIcon({
  name,
  className = "w-5 h-5",
}: {
  name: ServiceIconName;
  className?: string;
}) {
  const Icon = ICON_MAP[name];
  return <Icon className={className} aria-hidden="true" />;
}

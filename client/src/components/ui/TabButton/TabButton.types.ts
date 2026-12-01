import { LucideIcon } from "lucide-react";

export interface TabButtonProps {
  label: string;
  icon: LucideIcon;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export interface PartialTabButtonProps {
  label: string;
  icon: LucideIcon;
}

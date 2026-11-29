import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

export type TabButtonProps = {
  label: string;
  icon: LucideIcon;
  activeTab: string;
  setActiveTab: (tab: string) => void;
};

const TabButton = ({
  label,
  icon: Icon,
  activeTab,
  setActiveTab,
}: TabButtonProps) => {
  const isActive = activeTab === label;

  return (
    <button
      className={cn(
        "relative flex items-center gap-2 px-1 py-2 text-gray-500 after:absolute after:-bottom-[9px] after:left-0 after:h-[1px] after:w-full hover:text-blue-600 dark:text-neutral-500 dark:hover:text-white sm:px-2 lg:px-4",
        isActive && "text-blue-600 after:bg-blue-600 dark:text-white",
      )}
      onClick={() => setActiveTab(label)}
    >
      {<Icon className={cn("h-5 w-5", isActive && "text-blue-600")} />}
      <span className={cn(isActive && "text-blue-600")}>{label}</span>
    </button>
  );
};

export default TabButton;

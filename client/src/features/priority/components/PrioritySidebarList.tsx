import type { SidebarItemProps } from "@/components/layout/Sidebar";
import { ROUTES } from "@/constants/routes";
import {
  AlertCircle,
  AlertOctagon,
  AlertTriangle,
  Layers3,
  ShieldAlert,
} from "lucide-react";
import { SidebarItem } from "@/components/layout/Sidebar";
import React from "react";

const menuItems: SidebarItemProps[] = [
  { label: "Urgent", href: ROUTES.PRIORITY_URGENT, icon: AlertCircle },
  { label: "High", href: ROUTES.PRIORITY_HIGH, icon: ShieldAlert },
  { label: "Medium", href: ROUTES.PRIORITY_MEDIUM, icon: AlertTriangle },
  { label: "Low", href: ROUTES.PRIORITY_LOW, icon: AlertOctagon },
  { label: "Backlog", href: ROUTES.PRIORITY_BACKLOG, icon: Layers3 },
];

const PrioritySidebarList = () => {
  return (
    <nav className="z-10 w-full">
      {menuItems.map((item) => (
        <SidebarItem key={item.href} {...item} />
      ))}
    </nav>
  );
};

export default PrioritySidebarList;

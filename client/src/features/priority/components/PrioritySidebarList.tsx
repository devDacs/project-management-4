import type { SidebarItemProps } from "@/components/layout/Sidebar";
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
  { label: "Urgent", href: "/priority/urgent", icon: AlertCircle },
  { label: "High", href: "/priority/high", icon: ShieldAlert },
  { label: "Medium", href: "/priority/medium", icon: AlertTriangle },
  { label: "Low", href: "/priority/low", icon: AlertOctagon },
  { label: "Backlog", href: "/priority/backlog", icon: Layers3 },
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

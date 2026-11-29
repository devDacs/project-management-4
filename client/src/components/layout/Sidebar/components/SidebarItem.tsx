import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

export type SidebarItemProps = {
  label: string;
  icon: LucideIcon;
  href: string;
};

const SidebarItem = ({ label, icon: Icon, href }: SidebarItemProps) => {
  const pathname = usePathname();
  const isActive =
    pathname === href ||
    (pathname === ROUTES.DASHBOARD && href === ROUTES.HOME);

  return (
    <Link href={href} className="w-full">
      <div
        className={cn(
          "relative flex cursor-pointer items-center justify-start gap-3 px-8 py-3 transition-colors hover:bg-gray-100 dark:bg-black dark:hover:bg-gray-700",
          isActive && "bg-gray-100 text-white dark:bg-gray-600",
        )}
      >
        {isActive && (
          <div className="absolute left-0 top-0 h-full w-[5px] bg-blue-200" />
        )}

        <Icon className="h-6 w-6 text-gray-800 dark:text-gray-100" />
        <span className="font-medium text-gray-800 dark:text-gray-100">
          {label}
        </span>
      </div>
    </Link>
  );
};

export default SidebarItem;

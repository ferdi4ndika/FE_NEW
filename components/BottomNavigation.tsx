"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Database,
  Settings,
  User,
} from "lucide-react";

interface MenuItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  children?: MenuItem[];
}

const menu: MenuItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: <LayoutDashboard size={15} />,
  },
    {
      label: "My Detail",
      // description: "Ringkasan ",
      href: "/data-user-detail",
      icon: <User size={18} />,
    },
  {
    label: "Master",
    href: "/master-data",
    icon: <Database size={15} />,
    children: [
      {
        label: "Karyawan",
        href: "/management/karayawans",
        icon: <User size={13} />,
      },
    ],
  },
  {
    label: "Settings",
    href: "/master-data/setting",
    icon: <Settings size={15} />,
  },
];

const BottomNavigation: React.FC = () => {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 md:hidden z-50">
      <ul className="flex justify-around items-center h-[42px]">
        {menu.map((item) => {
          const active =
            pathname === item.href ||
            item.children?.some((c) => pathname === c.href);

          return (
            <li key={item.href} className="flex-1">
              <Link
                href={
                  item.children?.length
                    ? item.children[0].href
                    : item.href
                }
                className={`flex flex-col items-center justify-center h-full ${
                  active ? "text-blue-600" : "text-gray-400"
                }`}
              >
                {/* Icon */}
                <div className="leading-none">
                  {item.icon}
                </div>

                {/* Label (super kecil) */}
                <span className="text-[8px] leading-none mt-[1px]">
                  {item.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default BottomNavigation;
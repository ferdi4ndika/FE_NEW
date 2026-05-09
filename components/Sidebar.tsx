"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Database,
  Settings,
  ChevronDown,
  ChevronUp,
  User,
} from "lucide-react";

interface MenuItem {
  label: string;
  description?: string;
  href: string;
  icon: React.ReactNode;
  children?: MenuItem[];
}

interface SidebarProps {
  open: boolean;
  toggleSidebar: () => void;
}

const menu: MenuItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: <LayoutDashboard size={18} />,
  },
  {
    label: "My Detail",
    href: "/data-user-detail",
    icon: <User size={18} />,
  },
  {
    label: "Master Data",
    href: "/master-data",
    icon: <Database size={18} />,
    children: [
      {
        label: "Karyawan",
        href: "/management/karayawans",
        icon: <User size={16} />,
      },
    ],
  },
  // {
  //   label: "Settings",
  //   href: "/master-data/setting",
  //   icon: <Settings size={18} />,
  // },
];

const Sidebar: React.FC<SidebarProps> = ({ open, toggleSidebar }) => {
  const pathname = usePathname();
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({});

  // 🔐 ambil role dari storage
  const role =
    typeof window !== "undefined" ? localStorage.getItem("role") : null;
    console.log(localStorage.getItem("role"))

  const isAdmin = role === "ADMIN";
  const isSuperAdmin = role === "SUPER ADMIN";
  const filteredMenu = menu.filter((item) => {
    if (item.label === "Master Data") {
      return isAdmin || isSuperAdmin;
    }
    return true;
  });

  const toggleSubMenu = (label: string) => {
    setOpenMenus((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  return (
    <>
      {/* Overlay mobile */}
      {open && (
        <div
          className="fixed inset-0 bg-black/30 z-40 md:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          bg-white border-r border-gray-200 h-screen transition-all duration-300 overflow-hidden shadow-sm 
          md:relative 
          ${open ? "md:w-64" : "md:w-0"}
          fixed top-0 left-0 w-64 z-50
          ${open ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between bg-white border-b border-gray-200 h-16 px-4 shadow-sm">
          <div className="flex items-center gap-2">
            <Image
              src="/logo.jpeg"
              alt="Logo"
              width={40}
              height={40}
              className="object-contain"
              priority
            />
            <span className="font-bold text-lg text-black">DNR MKR</span>
          </div>
        </div>

        {/* Menu */}
        <nav className="flex flex-col py-4 px-2">
          {filteredMenu.map((item) => {
            const active = pathname === item.href;
            const hasChildren = item.children && item.children.length > 0;
            const isOpen = openMenus[item.label] || false;

            return (
              <div key={item.href} className="mb-1">
                {hasChildren ? (
                  <button
                    onClick={() => toggleSubMenu(item.label)}
                    className={`
                      w-full flex justify-between items-center px-4 py-3 rounded text-sm font-medium transition
                      ${
                        active
                          ? "bg-blue-100 text-blue-600"
                          : "text-gray-600 hover:bg-gray-100"
                      }
                    `}
                  >
                    <div className="flex items-center gap-3">
                      {item.icon}
                      <span>{item.label}</span>
                    </div>
                    {isOpen ? (
                      <ChevronUp size={16} />
                    ) : (
                      <ChevronDown size={16} />
                    )}
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className={`
                      flex justify-start items-center px-4 py-3 rounded text-sm font-medium transition
                      ${
                        active
                          ? "bg-blue-100 text-blue-600"
                          : "text-gray-600 hover:bg-gray-100"
                      }
                    `}
                  >
                    <span className="flex items-center gap-3">
                      {item.icon}
                      {item.label}
                    </span>
                  </Link>
                )}

                {/* Sub-menu */}
                {hasChildren && isOpen && (
                  <div className="ml-6 border-l border-gray-200 mt-1">
                    {item.children!.map((sub) => {
                      const subActive = pathname === sub.href;
                      return (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className={`
                            flex items-center gap-2 px-4 py-2 rounded text-sm transition
                            ${
                              subActive
                                ? "bg-blue-50 text-blue-600"
                                : "text-gray-500 hover:bg-gray-100"
                            }
                          `}
                        >
                          {sub.icon}
                          <span>{sub.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;   
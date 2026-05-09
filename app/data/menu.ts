import { LucideIcon, LayoutDashboard, Database, Settings, User } from "lucide-react";

export interface MenuItem {
  label: string;
  href: string;
  icon: LucideIcon; // pakai type komponen bukan ReactNode
  description?: string;
  children?: MenuItem[];
}

// menu tanpa JSX langsung
export const menu: MenuItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    description: "Ringkasan dashboard",
  },
  {
    label: "Master Data",
    href: "/master-data",
    icon: Database,
    description: "Kelola data utama aplikasi",
    children: [
      {
        label: "Karyawan",
        href: "/master-data/karyawan",
        icon: User,
        description: "Kelola data karyawan",
      },
      {
        label: "Produk",
        href: "/master-data/produk",
        icon: Database,
        description: "Kelola data produk",
      },
    ],
  },
  {
    label: "Settings",
    href: "/settings",
    icon: Settings,
    description: "Pengaturan sistem",
  },
];
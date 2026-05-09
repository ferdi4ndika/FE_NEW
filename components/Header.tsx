// "use client";

// import React from "react";
// import { Menu, LogOut } from "lucide-react";

// interface HeaderProps {
//   toggleSidebar: () => void;
// }

// const Header: React.FC<HeaderProps> = ({ toggleSidebar }) => {
//   return (
//     <header className="ml-1 mr-1 mt-1 flex items-center justify-between  bg-white border-b border-gray-200 h-14 px-4 shadow-sm rounded-sm">
//        {/* Kiri: tombol toggle + judul */}
//       <div className="flex items-center gap-4 h-full">
//         <button
//           className="p-2 rounded bg-gray-100 hover:bg-gray-200"
//           onClick={toggleSidebar}
//         >
//           <Menu size={24} />
//         </button>
//         <span className="text-xl font-bold"> PT DINAR MAKMUR</span>
//       </div>

//       {/* Kanan: logout */}
//       <div className="flex items-center gap-2 h-full">
//       <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-400 text-white hover:bg-red-500 transition-colors shadow-sm">
//   <LogOut size={8} />
//   Logout
// </button>
//       </div>
//     </header>
//   );
// };

// export default Header;\

"use client";

import React from "react";
import { Menu, LogOut } from "lucide-react";
import Image from "next/image";

interface HeaderProps {
  toggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar }) => {
  return (
    <header className="ml-1 mr-1 mt-1 flex items-center justify-between  bg-white border-b border-gray-200 h-14 px-4 shadow-sm rounded-sm">
      {/* Left section */}
      <div className="flex items-center gap-2">
        {/* Tombol menu hanya untuk desktop */}
        <button
          className="hidden md:flex p-1 rounded bg-gray-100 hover:bg-gray-200"
          onClick={toggleSidebar}
        >
          <Menu size={24} />
        </button>

        {/* Logo hanya untuk mobile */}
        <div className="w-10 h-10 relative md:hidden">
          <Image
            src="/logo.jpeg"
            alt="Logo"
            fill
            className="object-contain"
            priority
          />
        </div>

        {/* Nama perusahaan selalu tampil */}
        <span className="text-lg font-bold">PT DINAR MAKMUR</span>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-4">
        <button className="flex items-center gap-1 p-2 rounded hover:bg-gray-100">
          <LogOut size={20} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
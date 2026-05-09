// "use client";

// import React, { ReactNode, useState } from "react";
// import Header from "@/components/Header";
// import Footer from "@/components/Footer";
// import Sidebar from "@/components/Sidebar";

// interface DefaultLayoutProps {
//   children: ReactNode;
// }

// const DefaultLayout: React.FC<DefaultLayoutProps> = ({ children }) => {
//   const [sidebarOpen, setSidebarOpen] = useState(true);

//   return (
//    <div className="flex h-screen overflow-hidden bg-gray-100">
//   <Sidebar
//     open={sidebarOpen}
//     toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
//   />

//   <div className="flex flex-col flex-1">
//     <Header toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

//     {/* <main className="flex-1 p-4 overflow-auto">
//       {children}
//     </main> */}
//    <main className=" ml-1 mr-1 mb-1 mt-4 flex-1 p-2 sm:p-4 bg-white rounded-lg shadow-sm overflow-auto">
//   <div className="w-full ">
//     {children} {/* pastikan children, misal tabel, min-w dihapus */}
//   </div>
// </main>

//     {/* <Footer /> */}
//   </div>
// </div>
//   );
// };

// export default DefaultLayout;// app/layouts/DefaultLayout.tsx
"use client";

import React, { ReactNode, useState, useEffect } from "react";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import BottomNavigation from "@/components/BottomNavigation";
import ProtectedRoute from "@/components/ProtectedRoute";

interface DefaultLayoutProps {
  children: ReactNode;
}

const DefaultLayout: React.FC<DefaultLayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true); // default desktop
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setSidebarOpen(false); // mobile awal: sidebar tertutup
        setIsMobile(true);
      } else {
        setSidebarOpen(true); // desktop awal: sidebar terbuka
        setIsMobile(false);
      }
    };

    handleResize(); // jalankan saat mount
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
  <ProtectedRoute>
    <div className="flex h-screen overflow-hidden bg-gray-100">
      {/* Sidebar */}
      <Sidebar
        open={sidebarOpen}
        toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
      />

      {/* Konten utama */}
      <div className="flex flex-col flex-1">
        <Header toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

        {/* Main content */}
        <div className="flex min-h-[85vh] pb-[env(safe-area-inset-bottom)]">
          <main className="mx-2 my-2 flex-1 p-2 sm:p-4 bg-white rounded-lg shadow-sm overflow-auto">
            {children}
          </main>
        </div>

        {/* Bottom navigation hanya muncul di mobile */}
        {isMobile && (
          <div className="md:hidden">
            <BottomNavigation />
          </div>
        )}
      </div>
    </div>
  </ProtectedRoute>
);
};

export default DefaultLayout;
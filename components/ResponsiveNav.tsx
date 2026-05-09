// 'use client';

// import React, { useState } from 'react';
// import Sidebar from './Sidebar'; // pastikan Sidebar menerima mobileOpen & desktopOpen
// import { menu } from '@/app/data/menu';

// interface ResponsiveLayoutProps {
//   children: React.ReactNode;
// }

// const ResponsiveLayout: React.FC<ResponsiveLayoutProps> = ({ children }) => {
//   // Mobile sidebar default tertutup
//   const [mobileOpen, setMobileOpen] = useState(false);

//   // Desktop sidebar default terbuka
//   const [desktopOpen, setDesktopOpen] = useState(true);

//   const toggleMobile = () => setMobileOpen(!mobileOpen);
//   const toggleDesktop = () => setDesktopOpen(!desktopOpen);

//   return (
//     <div className="flex h-screen overflow-hidden bg-gray-50">
//       {/* Sidebar */}
//       <Sidebar
//         mobileOpen={mobileOpen}
//         desktopOpen={desktopOpen}
//         toggleMobile={toggleMobile}
//         toggleDesktop={toggleDesktop}
//       />

//       {/* Main Content */}
//       <div className="flex-1 flex flex-col">
//         {/* Header */}
//         <header className="bg-white shadow-sm h-16 flex items-center px-4 md:hidden">
//           <button
//             onClick={toggleMobile}
//             className="p-2 rounded-md hover:bg-gray-100 transition"
//           >
//             {/* Icon hamburger */}
//             <svg
//               className="w-6 h-6 text-gray-700"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M4 6h16M4 12h16M4 18h16"
//               />
//             </svg>
//           </button>
//           <span className="ml-4 font-semibold text-lg">DNR MKR</span>
//         </header>

//         {/* Page content */}
//         <main className="flex-1 p-4 overflow-auto">{children}</main>
//       </div>
//     </div>
//   );
// };

// export default ResponsiveLayout;
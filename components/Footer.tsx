"use client";

import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="p-4 text-center text-gray-00 text-sm flex-shrink-0">
      &copy; {new Date().getFullYear()} My Company. All rights reserved.
    </footer>
  );
};

export default Footer;
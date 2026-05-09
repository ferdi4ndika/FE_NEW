"use client";

import DefaultLayout from "@/layouts/DefaultLayout";
import React, { useEffect, useState } from "react";
import { getApi, getApiNik } from "@/services/get.api.service";
import { FaUserCircle } from "react-icons/fa";

interface DetailProps {
  label: string;
  value: string;
}
export interface Users {
  id?: string;
  nik: string;
  name: string;
  image :string
  jabatan: string;
  devision: string;
  password:string;
}
export default function AboutPage() {
  const [employee, setEmployee] = useState<Users | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const nik = localStorage.getItem("nik");

        const result = await getApiNik<Users>(
          "http://localhost:5000/api/Users",
          {
            pageNumber: 1,
            pageSize: 1,
          }
        );

        setEmployee(result.data?.[0] || null);
      } catch (error) {
        console.error("Failed to fetch user:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  if (loading) {
    return (
      <DefaultLayout>
        <div className="p-6 text-center">Loading...</div>
      </DefaultLayout>
    );
  }

  if (!employee) {
    return (
      <DefaultLayout>
        <div className="p-6 text-center text-red-500">
          Data user tidak ditemukan
        </div>
      </DefaultLayout>
    );
  }

  return (
    <DefaultLayout>
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl p-5 sm:p-8">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-4 sm:gap-6 text-center md:text-left">

          {/* Avatar */}
<div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center overflow-hidden shadow-md">
  {employee.image ? (
    <img
      src={employee.image}
      alt={employee.name}
      className="w-full h-full object-cover"
    />
  ) : (
    <FaUserCircle className="text-white text-5xl sm:text-6xl opacity-90" />
  )}
</div>

          {/* Info */}
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-800">
              {employee.name}
            </h1>

            <p className="text-blue-600 text-base sm:text-lg font-semibold">
              {employee.jabatan}
            </p>

            <p className="text-gray-500 text-sm sm:text-base">
              {employee.devision}
            </p>
          </div>
        </div>

        {/* DETAIL */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5 border-t pt-5">

          <Detail label="NIK" value={employee.nik} />
          <Detail label="Nama" value={employee.name} />
          <Detail label="Jabatan" value={employee.jabatan} />
          <Detail label="Divisi" value={employee.devision} />

        </div>
      </div>
    </DefaultLayout>
  );
}

/* DETAIL COMPONENT */
const Detail: React.FC<DetailProps> = ({ label, value }) => {
  return (
    <div className="bg-gray-50 rounded-lg p-3 sm:p-4 shadow-sm">
      <h3 className="text-xs sm:text-sm font-semibold text-gray-500">
        {label}
      </h3>
      <p className="text-sm sm:text-base text-gray-800 font-medium break-words">
        {value}
      </p>
    </div>
  );
};
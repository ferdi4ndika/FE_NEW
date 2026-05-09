"use client";

import DefaultLayout from "@/layouts/DefaultLayout";
import UserTable from "./UserTable";
import { Card } from "antd"; // ✅ import Card

export default function AboutPage() {
  return (
    <DefaultLayout>
      {/* Judul dengan border */}
      <div className="border border-gray-300 rounded-lg p-4 mb-4 bg-white shadow-sm">
        <h1 className="text-3xl font-bold text-gray-800">Master Data</h1>
      </div>

      {/* Table dalam Card */}
      <Card title="Absensi Karyawan" className="shadow-md rounded-lg">
        <UserTable /> {/* Jika UserTable fetch data sendiri, tidak perlu props */}
      </Card>
    </DefaultLayout>
  );
}
// import DefaultLayout from "@/layouts/DefaultLayout";
// import SettingTable from "./SettingTable";
// import { Card } from "antd"; // ✅ import Card


// export default function AboutPage() {
//   return (
//     <DefaultLayout>
//       {/* Dashboard Title */}
//       <div className="border border-gray-300 rounded-lg p-4 mb-4 bg-white shadow-sm">
//       <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-600 tracking-tight">
//         Dashboard
//       </h1>
//     </div>
//      <Card title="Absensi Karyawan" className="shadow-md rounded-lg w-full">
//       <SettingTable />
//      </Card>
//       {/* Statistic Cards */}
     

//     </DefaultLayout>
  
//   );
// }

"use client";

import React from "react";
import DefaultLayout from "@/layouts/DefaultLayout";
import { Import } from "lucide-react";
import ResponsiveTable from "@/components/ResponsiveTable";
import { Column } from "@/components/ResponsiveTable";
import { Card } from "antd";


interface Employee {
  id: number;
  name: string;
  division: string;
  checkIn: string;
  checkOut: string;
}

const dummyData: Employee[] = [
  { id: 1, name: "Alice", division: "HR", checkIn: "08:00", checkOut: "17:00" },
  { id: 2, name: "Bob", division: "IT", checkIn: "09:00", checkOut: "18:00" },
  { id: 3, name: "Charlie", division: "Finance", checkIn: "08:30", checkOut: "17:30" },
  { id: 3, name: "Charlie", division: "Finance", checkIn: "08:30", checkOut: "17:30" },
  { id: 3, name: "Charlie", division: "Finance", checkIn: "08:30", checkOut: "17:30" },
  { id: 3, name: "Charlie", division: "Finance", checkIn: "08:30", checkOut: "17:30" },
  { id: 3, name: "Charlie", division: "Finance", checkIn: "08:30", checkOut: "17:30" },
  { id: 3, name: "Charlie", division: "Finance", checkIn: "08:30", checkOut: "17:30" },
  { id: 3, name: "Charlie", division: "Finance", checkIn: "08:30", checkOut: "17:30" },
  { id: 3, name: "Charlie", division: "Finance", checkIn: "08:30", checkOut: "17:30" },
  { id: 3, name: "Charlie", division: "Finance", checkIn: "08:30", checkOut: "17:30" },
  { id: 3, name: "Charlie", division: "Finance", checkIn: "08:30", checkOut: "17:30" },
  { id: 3, name: "Charlie", division: "Finance", checkIn: "08:30", checkOut: "17:30" },
  { id: 3, name: "Charlie", division: "Finance", checkIn: "08:30", checkOut: "17:30" },
  { id: 3, name: "Charlie", division: "Finance", checkIn: "08:30", checkOut: "17:30" },
  { id: 3, name: "Charlie", division: "Finance", checkIn: "08:30", checkOut: "17:30" },
  { id: 3, name: "Charlie", division: "Finance", checkIn: "08:30", checkOut: "17:30" },
  { id: 3, name: "Charlie", division: "Finance", checkIn: "08:30", checkOut: "17:30" },
    { id: 1, name: "Alice", division: "HR", checkIn: "08:00", checkOut: "17:00" },
  { id: 2, name: "Bob", division: "IT", checkIn: "09:00", checkOut: "18:00" },
    { id: 1, name: "Alice", division: "HR", checkIn: "08:00", checkOut: "17:00" },
  { id: 2, name: "Bob", division: "IT", checkIn: "09:00", checkOut: "18:00" },
  // bisa ditambahkan banyak data untuk test scroll horizontal
];

const columns: Column<Employee>[] = [
  // { key: "id", label: "ID" },
  { key: "name", label: "Name" },
  { key: "division", label: "Division" },
  { key: "checkIn", label: "Check In" },
  { key: "checkOut", label: "Check Out" },
];

export default function AboutPage() {
  return (



     


    <DefaultLayout>

       <div className="border border-gray-300 rounded-lg p-4 mb-2 bg-white shadow-sm sticky top-0 bg-white z-20 ">
      <h1 className="text-2l sm:text-3l md:text-4xl font-semibold text-gray-600 tracking-tight">
         Dashboard
       </h1>
     </div>

      {/* <Card title="Absensi Karyawan" className="shadow-md rounded-lg w-full"> */}
      
         <div className="border border-gray-300 rounded-lg p-4 mb-2 bg-white shadow-sm sticky top-0 bg-white z-20">
          {/* div className="border border-gray-300 rounded-lg p-4 mb-2 bg-white shadow-sm sticky top-0 z-20 min-h-[200px]"> */}
      <ResponsiveTable<Employee>
        columns={columns}
        data={dummyData}
        pageSize={5}
        showAdd={true}
        onAdd={() => alert("Add new employee")}
        actions={(row) => (
          <button
            className="bg-red-500 text-white px-2 py-1 rounded"
            onClick={() => alert(`Delete ${row.name}`)}
          >
            Delete
          </button>
        )}
      />
      </div>
       {/* </Card> */}
    </DefaultLayout>
  );
}
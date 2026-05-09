"use client";

import { useEffect, useState } from "react";
import ResponsiveTable, { Column } from "@/components/ResponsiveTable";
import ModalAdd from "@/components/ModalAdd";
import { getApi } from "@/services/get.api.service";
import {
  deleteApi,
  postApi,
  putApi,
} from "@/services/post.api.service";

// ================== TYPE ==================
export interface Users {
  id?: string;
  nik: string;
  name: string;
  jabatan: string;
  devision: string;
  password:string;
}

// ================== VALIDATION ==================
const isValidUser = (data: Partial<Users>): data is Users => {
  return (
    !!data.nik &&
    !!data.name &&
    !!data.jabatan &&
    !!data.devision
  );
};

// ================== COMPONENT ==================
export default function UsersTable() {
  const [data, setData] = useState<Users[]>([]);
  const [loading, setLoading] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editData, setEditData] = useState<Users | null>(null);

  // ================== COLUMNS ==================
  const columns: Column<Users>[] = [
    { key: "nik", label: "NIK" },
    { key: "name", label: "Name" },
    { key: "jabatan", label: "Jabatan" },
    { key: "devision", label: "Devision" },
  ];

  // ================== FETCH ==================
  const fetchUsers = async () => {
    setLoading(true);

    try {
      const res = await getApi<Users>(
        "http://localhost:5000/api/Users"
      );

      let finalData: Users[] = [];

      if (Array.isArray(res?.data)) {
        // 🔥 handle nested array (biar gak kena [][])
        finalData = Array.isArray(res.data[0])
          ? res.data.flat()
          : res.data;
      }

      setData(finalData);
    } catch (err) {
      console.error(err);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ================== DELETE ==================
  const handleDelete = async (row: Users) => {
    if (!row.id) return;

    const confirm = window.confirm(
      `Delete "${row.name}"?`
    );
    if (!confirm) return;

    const res = await deleteApi(
      `http://localhost:5000/api/Users/${row.id}`
    );

    if (res.success) {
      alert("Deleted!");
      fetchUsers();
    } else {
      alert("Delete failed");
    }
  };

  // ================== SUBMIT ==================
  const handleSubmit = async (form: Partial<Users>) => {
    // 🔥 VALIDASI biar aman dari Partial
    if (!isValidUser(form)) {
      alert("Data belum lengkap!");
      return;
    }

    try {
      if (editData?.id) {
        await putApi(
          `http://localhost:5000/api/Users/${editData.id}`,
          form
        );
        alert("Updated!");
      } else {
        await postApi(
          "http://localhost:5000/api/Users",
          form
        );
        alert("Created!");
      }

      fetchUsers();
    } catch (err: any) {
      alert("Error: " + err.message);
    } finally {
      setModalOpen(false);
      setEditData(null);
    }
  };

  // ================== RENDER ==================
  return (
         <div className="border border-gray-300 rounded-lg p-3 mb-2 bg-white shadow-sm sticky top-0 bg-white z-20">
    
      <ResponsiveTable<Users>
        columns={columns}
        data={data}
        // loading={loading}
        pageSize={5}
        showAdd
        onAdd={() => {
          setEditData(null);
          setModalOpen(true);
        }}
        actions={(row) => (
          <div className="flex gap-2">
            <button
              className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
              onClick={() => {
                setEditData(row);
                setModalOpen(true);
              }}
            >
              Edit
            </button>

            <button
              className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
              onClick={() => handleDelete(row)}
            >
              Delete
            </button>
          </div>
        )}
      />

      {/* ================== MODAL ================== */}
      <ModalAdd<Users>
  title={editData ? "Edit User" : "Add User"}
  isOpen={modalOpen}
  onClose={() => {
    setModalOpen(false);
    setEditData(null);
  }}
  fields={
    editData
      ? [
          { key: "nik", label: "NIK", type: "text" },
          { key: "name", label: "Name", type: "text" },
          { key: "jabatan", label: "Jabatan", type: "text" },
          { key: "devision", label: "Devision", type: "text" },
        ]
      : [
          { key: "nik", label: "NIK", type: "text" },
          { key: "name", label: "Name", type: "text" },
          { key: "jabatan", label: "Jabatan", type: "text" },
          { key: "devision", label: "Devision", type: "text" },
          { key: "password", label: "Password", type: "text" },
        ]
  }
  initialData={editData ?? undefined}
  onSubmit={handleSubmit}
/>
    
    </div>
  );
}
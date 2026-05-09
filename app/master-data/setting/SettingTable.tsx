"use client";

import React, { useState } from "react";
import Table from "@/components/Table";
import ModalAdd from "@/components/ModalAdd";
import { getApi } from "@/services/get.api.service";
import { PaginatedResponse } from "@/services/pagination.service";
import { ApiResponse, postApi, putApi, deleteApi } from "@/services/post.api.service";

export interface Setting {
  id?: string;
  name: string;
  coler: string;
  start_range: number;
  end_range: number;
  datetime: string;
}

export default function SettingPage() {
  // state modal + edit
  const [modalOpen, setModalOpen] = useState(false);
  const [editData, setEditData] = useState<Setting | null>(null);
  const [reloadKey, setReloadKey] = useState(0); // untuk reload table

  return (
    <>
      <Table<Setting>
        pageSize={10}
        showAdd={true}
        onAdd={() => {
          setEditData(null);
          setModalOpen(true);
        }}
        columns={[
          { key: "name", label: "Name" },
          { key: "coler", label: "Color" },
          { key: "start_range", label: "Start" },
          { key: "end_range", label: "End" },
          { key: "datetime", label: "Date/Time" },
        ]}
        fetchData={async (
          page: number,
          pageSize: number,
          search: string
        ): Promise<PaginatedResponse<Setting>> => {
          return await getApi<Setting>(
            "http://localhost:3000/api/Setting",
            page,
            pageSize,
            search
          );
        }}
        actions={(row: Setting) => (
          <div className="flex gap-2">
            <button
              className="px-2 py-1 bg-blue-500 text-white rounded"
              onClick={() => {
                setEditData(row);
                setModalOpen(true);
              }}
            >
              Edit
            </button>
            <button
              className="px-2 py-1 bg-red-500 text-white rounded"
              onClick={async () => {
                if (!row.id) return;
                if (!window.confirm(`Delete ${row.name}?`)) return;

                const res: ApiResponse<any> = await deleteApi(
                  `http://localhost:3000/api/Setting/${row.id}`
                );
                if (res.success) setReloadKey((k) => k + 1);
                else alert("Delete failed: " + res.message);
              }}
            >
              Delete
            </button>
          </div>
        )}
      />

      {/* Modal Add / Edit */}
      <ModalAdd<Setting>
        title={editData ? "Edit Setting" : "Add Setting"}
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditData(null);
        }}
        fields={[
          { key: "name", label: "Name", type: "text" },
          { key: "coler", label: "Color", type: "text" },
          { key: "start_range", label: "Start", type: "number" },
          { key: "end_range", label: "End", type: "number" },
        ]}
        initialData={editData ?? undefined}
        onSubmit={async (formData) => {
          try {
            if (editData?.id) {
              const res = await putApi<Setting>(
                `http://localhost:3000/api/Setting/${editData.id}`,
                formData
              );
              if (res.success) setReloadKey((k) => k + 1);
            } else {
              const res = await postApi<Setting>(
                "http://localhost:3000/api/Setting",
                formData
              );
              if (res.success) setReloadKey((k) => k + 1);
            }
          } finally {
            setModalOpen(false);
            setEditData(null);
          }
        }}
      />
    </>
  );
}
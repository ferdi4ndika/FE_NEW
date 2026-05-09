"use client";

import React, { ReactNode, useEffect, useState } from "react";

// interface ModalProps<T> {
//   title: string;
//   fields: { key: keyof T; label: string; type?: string }[];
//   isOpen: boolean;
//   onClose: () => void;
//   onSubmit: (data: Partial<T>) => void;
// }

// interface ModalProps<T> {
//   title: string;
//   fields: { key: keyof T; label: string; type?: string }[];
//   isOpen: boolean;
//   onClose: () => void;
//   onSubmit: (data: Partial<T>) => void;
//   initialData?: Partial<T>; // <-- ini untuk edit
// }
interface ModalProps<T> {
  title: string;
  fields: { key: keyof T; label: string; type?: string }[];
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Partial<T>) => void;
  initialData?: Partial<T>; // opsional, untuk edit
}
export default function ModalAdd<T>({
  title,
  fields,
  isOpen,
  onClose,
  onSubmit,
  initialData,
}: ModalProps<T>) {
  const [formData, setFormData] = useState<Partial<T>>(initialData || {});

  // Reset form saat modal dibuka atau data awal berubah
  useEffect(() => {
    setFormData(initialData || {});
  }, [initialData, isOpen]);

  const handleChange = (key: keyof T, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = () => {
    onSubmit(formData);
    setFormData({}); // reset form
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-40">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6">
        <h2 className="text-lg font-semibold mb-4">{title}</h2>

        <div className="flex flex-col gap-2">
          {fields.map((field) => (
            <div key={String(field.key)}>
              <label className="block text-sm font-medium mb-1">{field.label}</label>
              <input
                type={field.type || "text"}
                value={
                  formData[field.key] !== undefined && formData[field.key] !== null
                    ? String(formData[field.key])
                    : ""
                }
                onChange={(e) => {
                  const value =
                    field.type === "number"
                      ? Number(e.target.value)
                      : e.target.value;
                  handleChange(field.key, value as any);
                }}
                className="w-full border rounded p-2"
              />
            </div>
          ))}
        </div>

        <div className="flex justify-end gap-2 mt-4">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
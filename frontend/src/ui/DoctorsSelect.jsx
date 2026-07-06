import AsyncSelect from "react-select/async";
import { useState } from "react";

const token =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5Y2U1MjAxYzk2OThmMTAxNDdiNzM2YiIsImlhdCI6MTc3NjkzMDI2NiwiZXhwIjoxNzg0NzA2MjY2fQ.fU0lLGhJwkL8UeTr_sQgU6vq-Akwe10Z1YhOPtgsHkQ";

async function loadDoctors(inputValue) {
  const res = await fetch(
    `/api/v1/users?role=doctor&search=${inputValue}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  if (!res.ok) {
    console.error("Failed to load doctors");
    return [];
  }

  const data = await res.json();

  return data.data.map((doc) => ({
    value: doc._id,
    label: `${doc.name} - ${doc.specialization || ""}`,
  }));
}

export default function DoctorsSelect({ onChange, setSelected, clinicToEdit }) {
  const handleChange = (value) => {
    setSelected(value || []);
    onChange?.(value || []);
  };

  return (
    <AsyncSelect
      isMulti
      cacheOptions
      defaultOptions
      loadOptions={loadDoctors}
      onChange={handleChange}
      placeholder="ابحث عن الطبيب..."
      noOptionsMessage={() => "لا يوجد نتائج"}
      loadingMessage={() => "جاري البحث..."}
    />
  );
}

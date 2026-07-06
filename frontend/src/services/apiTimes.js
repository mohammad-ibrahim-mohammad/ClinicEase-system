import { getClinicId } from "../helpers/getClinicId";

const API_URL = "/api/v1";

export async function getTimeslots() {
  const clinicId = await getClinicId();

  const res = await fetch(`${API_URL}/clinics/${clinicId}/timeslots`, {
    credentials: "include",
  });

  if (!res.ok) {
    throw new Error("Could not fetch times");
  }

  const { data, total, results } = await res.json();

  return { data, total, results };
}

export async function createTimeslot(newTimeslot) {
  const clinicId = await getClinicId();

  const res = await fetch(`${API_URL}/clinics/${clinicId}/timeslots`, {
    method: "POST",
    body: JSON.stringify(newTimeslot),
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Could not create time");
  }

  return data;
}

export async function deleteTimeslot(id) {
  const clinicId = await getClinicId();

  const res = await fetch(`${API_URL}/clinics/${clinicId}/timeslots/${id}`, {
    method: "DELETE",
    credentials: "include",
  });

  if (!res.ok) {
    throw new Error("Could not delete time");
  }

  return null;
}

export async function editTimeslot(id, updatedData) {
  const res = await fetch(`${API_URL}/timeslots/${id}`, {
    method: "PATCH",
    body: JSON.stringify(updatedData),
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Could not edit time");
  }

  return data;
}

export async function getTimeslot(id) {
  const res = await fetch(`${API_URL}/timeslots/${id}`, {
    credentials: "include",
  });

  if (!res.ok) {
    throw new Error("Could not get time");
  }

  const { data } = await res.json();

  return data;
}

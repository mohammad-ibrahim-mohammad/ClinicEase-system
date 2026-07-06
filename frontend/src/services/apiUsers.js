const API_URL = "/api/v1";

export async function adminGetAllUsers({ page = 1, limit = 10, role, search } = {}) {
  const params = new URLSearchParams();
  params.append("page", page);
  params.append("limit", limit);
  if (role && role !== "all") params.append("role", role);
  if (search) params.append("search", search);

  const res = await fetch(`${API_URL}/users/admin-all?${params.toString()}`, {
    credentials: "include",
  });

  if (!res.ok) throw new Error("Could not fetch users");

  const { data, total, results } = await res.json();
  return { data, total, results };
}

export async function getUsers(role) {
  const params = new URLSearchParams();
  if (role) params.append("role", role);
  params.append("limit", "10");
  params.append("page", "1");

  const res = await fetch(`${API_URL}/users?${params.toString()}`, {
    credentials: "include",
  });
  if (!res.ok) throw new Error("Could not fetch users");

  const { data, total, results } = await res.json();
  return { data, total, results };
}

export async function deleteUser(id) {
  const res = await fetch(`${API_URL}/users/${id}`, {
    method: "DELETE",
    credentials: "include",
  });

  if (!res.ok) throw new Error("Could not delete user");
  return null;
}

export async function updateUser(id, updatedData) {
  const res = await fetch(`${API_URL}/users/${id}`, {
    method: "PATCH",
    body: JSON.stringify(updatedData),
    credentials: "include",
    headers: { "Content-Type": "application/json" },
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Could not update user");
  return data;
}

export async function blockUser(id) {
  return updateUser(id, { active: false });
}

export async function unblockUser(id) {
  return updateUser(id, { active: true });
}

export async function getUser(id) {
  const res = await fetch(`${API_URL}/users/${id}`, {
    credentials: "include",
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Could not get user data");
  return data;
}

export async function updateCurrentUser({ name, avatar }) {
  const formData = new FormData();

  if (name) formData.append("name", name);
  if (avatar) formData.append("photo", avatar);

  const res = await fetch(`${API_URL}/users/updateMe`, {
    method: "PATCH",
    body: formData,
    credentials: "include",
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Could not update your data");
  return data;
}

export async function updateCurrentUserPassword({
  passwordCurrent,
  password,
  passwordConfirm,
}) {
  const res = await fetch(`${API_URL}/users/updateMyPassword`, {
    method: "PATCH",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ passwordCurrent, password, passwordConfirm }),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Could not update password");
  return data;
}

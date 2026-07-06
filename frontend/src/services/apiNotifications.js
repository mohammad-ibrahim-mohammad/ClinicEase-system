const BASE = "/api/v1/notifications";

export async function getMyNotifications({ page = 1, limit = 20 } = {}) {
  const res = await fetch(`${BASE}/my-notifications?page=${page}&limit=${limit}`, {
    credentials: "include",
  });
  if (!res.ok) throw new Error("Could not load notifications");
  const { data, total, unread, results } = await res.json();
  return { data, total, unread, results };
}

export async function getUnreadCount() {
  const res = await fetch(`${BASE}/unread-count`, { credentials: "include" });
  if (!res.ok) throw new Error("Could not get unread count");
  const { data } = await res.json();
  return data.count;
}

export async function markAsRead(id) {
  const res = await fetch(`${BASE}/${id}/read`, { method: "PATCH", credentials: "include" });
  if (!res.ok) throw new Error("Could not mark as read");
}

export async function markAllAsRead() {
  const res = await fetch(`${BASE}/mark-all-read`, { method: "PATCH", credentials: "include" });
  if (!res.ok) throw new Error("Could not mark all as read");
}

export async function deleteNotification(id) {
  const res = await fetch(`${BASE}/${id}`, { method: "DELETE", credentials: "include" });
  if (!res.ok) throw new Error("Could not delete notification");
}

export async function clearAllNotifications() {
  const res = await fetch(`${BASE}/clear-all`, { method: "DELETE", credentials: "include" });
  if (!res.ok) throw new Error("Could not clear notifications");
}

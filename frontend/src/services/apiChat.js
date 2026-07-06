export async function getConversations() {
  const res = await fetch("/api/v1/chats/conversations", { credentials: "include" });
  if (!res.ok) throw new Error("Could not load conversations");
  const { data } = await res.json();
  return data.conversations;
}

export async function startConversation({ doctorId, appointmentId }) {
  const res = await fetch("/api/v1/chats/conversations/start", {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ doctorId, appointmentId: appointmentId || null }),
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || "Could not start conversation");
  }
  const { data } = await res.json();
  return data.conversation;
}

export async function getMessages({ conversationId, page = 1, limit = 50 }) {
  const res = await fetch(
    `/api/v1/chats/conversations/${conversationId}/messages?page=${page}&limit=${limit}`,
    { credentials: "include" }
  );
  if (!res.ok) throw new Error("Could not load messages");
  const body = await res.json();
  return {
    messages: body.data.messages,
    total: body.total,
    hasMore: body.hasMore,
    page: body.page,
  };
}

export async function getUnreadCount() {
  const res = await fetch("/api/v1/chats/unread-count", { credentials: "include" });
  if (!res.ok) return { count: 0 };
  const { data } = await res.json();
  return data;
}

export async function editMessage({ messageId, content }) {
  const res = await fetch(`/api/v1/chats/messages/${messageId}`, {
    method: "PATCH",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content }),
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || "Could not edit message");
  }
  const { data } = await res.json();
  return data.message;
}

export async function deleteMessage(messageId) {
  const res = await fetch(`/api/v1/chats/messages/${messageId}`, {
    method: "DELETE",
    credentials: "include",
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || "Could not delete message");
  }
}

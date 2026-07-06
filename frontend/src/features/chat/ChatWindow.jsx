import { useEffect, useRef, useState, useCallback } from "react";
import styled, { keyframes } from "styled-components";
import { useQueryClient } from "@tanstack/react-query";
import {
  HiOutlinePaperAirplane,
  HiOutlineChatBubbleLeftRight,
  HiOutlinePencil,
  HiOutlineTrash,
  HiOutlineCheck,
  HiOutlineXMark,
  HiArrowPathRoundedSquare,
} from "react-icons/hi2";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import { useMessages } from "./useMessages";
import { useSocket } from "../../context/SocketContext";
import {
  getMessages,
  editMessage,
  deleteMessage,
} from "../../services/apiChat";
import Spinner from "../../ui/Spinner";

/* ── Animations ── */
const bounce = keyframes`
  0%, 80%, 100% { transform: scale(0); }
  40%           { transform: scale(1); }
`;

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(4px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const spin = keyframes`
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
`;

/* ── Styled components ── */
const Wrap = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--color-grey-50);
`;

const TopBar = styled.div`
  display: flex;
  align-items: center;
  gap: 1.4rem;
  padding: 1.6rem 2.4rem;
  background: var(--color-grey-0);
  border-bottom: 1px solid var(--color-grey-100);
  flex-shrink: 0;
`;

const Avatar = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: var(--color-brand-100);
  color: var(--color-brand-600);
  font-size: 1.6rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const TopInfo = styled.div`
  flex: 1;
  h3 {
    font-size: 1.6rem;
    font-weight: 700;
    color: var(--color-grey-800);
  }
  p {
    font-size: 1.2rem;
    color: var(--color-grey-400);
    margin-top: 1px;
  }
`;

const Messages = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 2rem 2.4rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  /* Keep physical LTR so flex-end always = RIGHT regardless of app locale */
  direction: ltr;

  &::-webkit-scrollbar {
    width: 4px;
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  &::-webkit-scrollbar-thumb {
    background: var(--color-grey-200);
    border-radius: 4px;
  }
`;

const LoadMoreBtn = styled.button`
  align-self: center;
  margin: 0.4rem auto 1.2rem;
  padding: 0.6rem 1.8rem;
  border-radius: 20px;
  border: 1.5px solid var(--color-grey-200);
  background: var(--color-grey-0);
  color: var(--color-grey-600);
  font-size: 1.3rem;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  transition: all 0.2s;

  &:hover:not(:disabled) {
    background: var(--color-brand-50);
    border-color: var(--color-brand-200);
    color: var(--color-brand-700);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  svg {
    width: 1.5rem;
    height: 1.5rem;
  }
`;

const SpinIcon = styled.span`
  display: inline-flex;
  animation: ${spin} 1s linear infinite;
  svg {
    width: 1.5rem;
    height: 1.5rem;
  }
`;

const DateDivider = styled.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;
  margin: 1.2rem 0;
  color: var(--color-grey-400);
  font-size: 1.2rem;
  font-weight: 500;

  &::before,
  &::after {
    content: "";
    flex: 1;
    height: 1px;
    background: var(--color-grey-200);
  }
`;

const BubbleWrap = styled.div`
  display: flex;
  flex-direction: column;
  align-items: ${(p) => (p.$mine ? "flex-end" : "flex-start")};
  max-width: 72%;
  align-self: ${(p) => (p.$mine ? "flex-end" : "flex-start")};
  position: relative;
`;

const Bubble = styled.div`
  padding: 1rem 1.6rem;
  border-radius: ${(p) =>
    p.$mine ? "16px 4px 16px 16px" : "4px 16px 16px 16px"};
  font-size: 1.5rem;
  line-height: 1.5;
  word-break: break-word;
  max-width: 100%;
  unicode-bidi: plaintext;
  text-align: start;
  background: ${(p) =>
    p.$mine ? "var(--color-brand-600)" : "var(--color-grey-100)"};
  color: ${(p) => (p.$mine ? "#fff" : "var(--color-grey-800)")};
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
  animation: ${fadeIn} 0.2s ease;
`;

const EditedTag = styled.span`
  font-size: 1.05rem;
  color: ${(p) =>
    p.$mine ? "rgba(255,255,255,0.65)" : "var(--color-grey-400)"};
  font-style: italic;
  margin-inline-start: 0.4rem;
`;

const MessageActions = styled.div`
  position: absolute;
  top: -3.2rem;
  ${(p) => (p.$mine ? "right: 0;" : "left: 0;")}
  display: flex;
  gap: 0.3rem;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.15s;
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-200);
  border-radius: 10px;
  padding: 0.3rem 0.4rem;
  box-shadow: var(--shadow-sm);
  z-index: 10;
`;

const ActionBtn = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.3rem 0.5rem;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.15s;

  svg {
    width: 1.5rem;
    height: 1.5rem;
    color: ${(p) =>
      p.$danger ? "var(--color-red-500)" : "var(--color-grey-500)"};
  }

  &:hover {
    background: ${(p) =>
      p.$danger ? "var(--color-red-100)" : "var(--color-grey-100)"};
    svg {
      color: ${(p) =>
        p.$danger ? "var(--color-red-700)" : "var(--color-grey-700)"};
    }
  }
`;

const EditArea = styled.textarea`
  width: 100%;
  min-height: 60px;
  max-height: 180px;
  padding: 0.8rem 1.2rem;
  border-radius: 12px;
  border: 2px solid var(--color-brand-400);
  background: var(--color-grey-0);
  font-size: 1.5rem;
  font-family: inherit;
  color: var(--color-grey-800);
  resize: none;
  line-height: 1.5;
  outline: none;
`;

const EditActions = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-top: 0.4rem;
  justify-content: flex-end;
`;

const EditActionBtn = styled.button`
  padding: 0.4rem 1rem;
  border-radius: 8px;
  border: none;
  font-size: 1.3rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  transition: 0.15s;

  svg {
    width: 1.4rem;
    height: 1.4rem;
  }

  background: ${(p) =>
    p.$primary ? "var(--color-brand-600)" : "var(--color-grey-100)"};
  color: ${(p) => (p.$primary ? "#fff" : "var(--color-grey-700)")};

  &:hover {
    background: ${(p) =>
      p.$primary ? "var(--color-brand-700)" : "var(--color-grey-200)"};
  }
`;

const BubbleMeta = styled.div`
  font-size: 1.1rem;
  color: var(--color-grey-400);
  margin-top: 0.3rem;
  display: flex;
  align-items: center;
  gap: 0.4rem;
`;

const ReceiptTick = styled.span`
  font-size: 1.15rem;
  font-weight: 700;
  letter-spacing: -0.25em;
  line-height: 1;
  color: ${(p) =>
    p.$read ? "var(--color-brand-400)" : "var(--color-grey-400)"};
`;

const TypingWrap = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.8rem 1.4rem;
  background: var(--color-grey-100);
  border-radius: 4px 16px 16px 16px;
  width: fit-content;
  align-self: flex-start;
`;

const Dot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-grey-400);
  animation: ${bounce} 1.2s infinite ease-in-out;
  animation-delay: ${(p) => p.$i * 0.16}s;
`;

const TypingLabel = styled.p`
  font-size: 1.2rem;
  color: var(--color-grey-400);
  padding: 0 0.4rem 0.4rem;
`;

const InputRow = styled.form`
  display: flex;
  align-items: flex-end;
  gap: 1rem;
  padding: 1.6rem 2rem;
  background: var(--color-grey-0);
  border-top: 1px solid var(--color-grey-100);
  flex-shrink: 0;
`;

const TextArea = styled.textarea`
  flex: 1;
  min-height: 44px;
  max-height: 140px;
  padding: 1rem 1.4rem;
  border-radius: 16px;
  border: 1.5px solid var(--color-grey-200);
  background: var(--color-grey-50);
  font-size: 1.5rem;
  font-family: inherit;
  color: var(--color-grey-800);
  resize: none;
  line-height: 1.5;
  transition: border-color 0.2s;
  direction: rtl;

  &::placeholder {
    color: var(--color-grey-300);
  }
  &:focus {
    outline: none;
    border-color: var(--color-brand-400);
    background: var(--color-grey-0);
  }
`;

const SendBtn = styled.button`
  width: 44px;
  height: 44px;
  border-radius: 14px;
  border: none;
  background: ${(p) =>
    p.disabled ? "var(--color-grey-200)" : "var(--color-brand-600)"};
  color: ${(p) => (p.disabled ? "var(--color-grey-400)" : "#fff")};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: ${(p) => (p.disabled ? "not-allowed" : "pointer")};
  transition: 0.2s;
  flex-shrink: 0;
  font-size: 2rem;

  &:hover:not(:disabled) {
    background: var(--color-brand-700);
    transform: scale(1.05);
  }
`;

const Placeholder = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.6rem;
  color: var(--color-grey-400);
  text-align: center;
  padding: 3rem;

  svg {
    font-size: 5rem;
    color: var(--color-grey-200);
  }
  h3 {
    font-size: 1.8rem;
    font-weight: 600;
    color: var(--color-grey-500);
  }
  p {
    font-size: 1.4rem;
  }
`;

/* ── Helpers ── */
function formatTime(date) {
  return format(new Date(date), "hh:mm a");
}

function formatDate(date) {
  return format(new Date(date), "d MMMM yyyy", { locale: ar });
}

function isSameDay(a, b) {
  const da = new Date(a);
  const db = new Date(b);
  return (
    da.getFullYear() === db.getFullYear() &&
    da.getMonth() === db.getMonth() &&
    da.getDate() === db.getDate()
  );
}

function getInitials(name = "") {
  return name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

/**
 * Normalize a sender field to a plain string ID.
 * Handles:
 *  1. Plain string (from socket payloads)
 *  2. Populated Mongoose object { _id, name, photo }
 *  3. Raw ObjectId-like object
 */
function normalizeSenderId(sender) {
  if (!sender) return "";
  if (typeof sender === "string") return sender;
  if (typeof sender === "object") {
    return String(sender._id ?? sender.id ?? "");
  }
  return String(sender);
}

/* ── Component ── */
export default function ChatWindow({
  conversation,
  currentUserId,
  currentUserRole,
}) {
  const {
    messages: httpMessages,
    hasMore: initialHasMore,
    isLoading,
  } = useMessages(conversation?._id);
  const { socket } = useSocket();
  const queryClient = useQueryClient();
  const messagesContainerRef = useRef(null);
  const bottomRef = useRef(null);
  const typingTimerRef = useRef(null);
  const editAreaRef = useRef(null);

  /* ── Local state ── */
  const [liveMessages, setLiveMessages] = useState([]);
  const [olderMessages, setOlderMessages] = useState([]); // prepended on load-more
  const [hasMore, setHasMore] = useState(false);
  const [loadMorePage, setLoadMorePage] = useState(2);
  const [loadingMore, setLoadingMore] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(null);
  const [otherPartyReadAt, setOtherPartyReadAt] = useState(null);

  /* Edit state */
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [savingEdit, setSavingEdit] = useState(false);

  /* Hover state for action buttons — JS-driven so mouse can travel from bubble → toolbar */
  const [hoveredMsgId, setHoveredMsgId] = useState(null);
  const hoverTimerRef = useRef(null);

  const handleBubbleEnter = (id) => {
    clearTimeout(hoverTimerRef.current);
    setHoveredMsgId(id);
  };
  const handleBubbleLeave = () => {
    hoverTimerRef.current = setTimeout(() => setHoveredMsgId(null), 350);
  };
  const handleActionsEnter = () => clearTimeout(hoverTimerRef.current);
  const handleActionsLeave = () => {
    hoverTimerRef.current = setTimeout(() => setHoveredMsgId(null), 350);
  };

  /* Normalize currentUserId once */
  const myId = normalizeSenderId(currentUserId);

  /* ── Reset on conversation change ── */
  useEffect(() => {
    setLiveMessages([]);
    setOlderMessages([]);
    setHasMore(false);
    setLoadMorePage(2);
    setInput("");
    setTyping(null);
    setOtherPartyReadAt(null);
    setEditingId(null);
    setEditText("");
  }, [conversation?._id]);

  /* ── Sync hasMore from initial query ── */
  useEffect(() => {
    setHasMore(initialHasMore);
  }, [initialHasMore, conversation?._id]);

  /* ── Load more older messages ── */
  const handleLoadMore = useCallback(async () => {
    if (loadingMore || !hasMore || !conversation?._id) return;
    setLoadingMore(true);

    const container = messagesContainerRef.current;
    const prevScrollHeight = container?.scrollHeight || 0;

    try {
      const result = await getMessages({
        conversationId: conversation._id,
        page: loadMorePage,
        limit: 50,
      });

      /* Server returns newest-first; reverse to get oldest-first for prepend */
      const reversed = [...result.messages].reverse();
      setOlderMessages((prev) => [...reversed, ...prev]);
      setHasMore(result.hasMore);
      setLoadMorePage((p) => p + 1);

      /* Restore scroll position so new messages appear above, not jump to top */
      requestAnimationFrame(() => {
        if (container) {
          container.scrollTop = container.scrollHeight - prevScrollHeight;
        }
      });
    } catch (_) {
      /* silently ignore */
    } finally {
      setLoadingMore(false);
    }
  }, [loadingMore, hasMore, conversation?._id, loadMorePage]);

  /* ── Socket event handlers ── */
  useEffect(() => {
    if (!socket || !conversation?._id) return;

    socket.emit("mark_read", { conversationId: conversation._id });

    const onMessageSent = (msg) => {
      if (msg.conversation !== conversation._id) return;
      setLiveMessages((prev) => {
        if (prev.find((m) => m._id === msg._id)) return prev;
        return [...prev, msg];
      });
      queryClient.invalidateQueries({ queryKey: ["conversations"] });
    };

    const onNewMessage = (msg) => {
      if (msg.conversation !== conversation._id) return;
      setLiveMessages((prev) => {
        if (prev.find((m) => m._id === msg._id)) return prev;
        return [...prev, msg];
      });
      socket.emit("mark_read", { conversationId: conversation._id });
      queryClient.invalidateQueries({ queryKey: ["conversations"] });
      queryClient.invalidateQueries({ queryKey: ["chat-unread"] });
    };

    const onTyping = ({ userId, userName, isTyping: active }) => {
      if (userId === myId) return;
      setTyping(active ? userName : null);
    };

    const onMessagesRead = ({ conversationId: cId }) => {
      if (cId !== conversation._id) return;
      setOtherPartyReadAt(new Date());
      setLiveMessages((prev) =>
        prev.map((m) => {
          const sid = normalizeSenderId(m.sender);
          if (sid === myId) return { ...m, isRead: true };
          return m;
        }),
      );
      queryClient.invalidateQueries({
        queryKey: ["messages", conversation._id],
      });
    };

    /* ── message_edited: receiver side ── */
    const onMessageEdited = ({
      messageId,
      conversationId: cId,
      content,
      isEdited,
      editedAt,
    }) => {
      if (cId !== conversation._id) return;
      const applyEdit = (arr) =>
        arr.map((m) =>
          m._id === messageId ? { ...m, content, isEdited, editedAt } : m,
        );
      setOlderMessages((prev) => applyEdit(prev));
      setLiveMessages((prev) => applyEdit(prev));
      queryClient.setQueryData(["messages", conversation._id], (old) => {
        if (!old) return old;
        return {
          ...old,
          data: { messages: applyEdit(old.data?.messages ?? []) },
        };
      });
    };

    /* ── message_deleted: receiver side ── */
    const onMessageDeleted = ({ messageId, conversationId: cId }) => {
      if (cId !== conversation._id) return;
      const removeMsg = (arr) => arr.filter((m) => m._id !== messageId);
      setOlderMessages((prev) => removeMsg(prev));
      setLiveMessages((prev) => removeMsg(prev));
      queryClient.setQueryData(["messages", conversation._id], (old) => {
        if (!old) return old;
        return {
          ...old,
          data: { messages: removeMsg(old.data?.messages ?? []) },
        };
      });
    };

    socket.on("message_sent", onMessageSent);
    socket.on("new_message", onNewMessage);
    socket.on("typing", onTyping);
    socket.on("messages_read", onMessagesRead);
    socket.on("message_edited", onMessageEdited);
    socket.on("message_deleted", onMessageDeleted);

    return () => {
      socket.off("message_sent", onMessageSent);
      socket.off("new_message", onNewMessage);
      socket.off("typing", onTyping);
      socket.off("messages_read", onMessagesRead);
      socket.off("message_edited", onMessageEdited);
      socket.off("message_deleted", onMessageDeleted);
    };
  }, [socket, conversation?._id, myId, queryClient]);

  /* ── Auto-scroll to bottom on new messages / typing ── */
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [liveMessages.length, typing]);

  /* ── Scroll to bottom on initial load ── */
  useEffect(() => {
    if (httpMessages.length > 0) {
      bottomRef.current?.scrollIntoView({ behavior: "instant" });
    }
  }, [conversation?._id, httpMessages.length]);

  /* ── Focus edit textarea on open ── */
  useEffect(() => {
    if (editingId && editAreaRef.current) {
      editAreaRef.current.focus();
      editAreaRef.current.setSelectionRange(
        editAreaRef.current.value.length,
        editAreaRef.current.value.length,
      );
    }
  }, [editingId]);

  /* ── Merge all messages; server returns newest-first, reverse for display ── */
  const httpMessagesSorted = [...httpMessages].reverse();

  const allMessages = [
    ...olderMessages,
    ...httpMessagesSorted,
    ...liveMessages,
  ].filter((m, i, arr) => arr.findIndex((x) => x._id === m._id) === i);

  /* ── Input handlers ── */
  const handleInput = useCallback(
    (e) => {
      setInput(e.target.value);
      if (!socket || !conversation?._id) return;
      socket.emit("typing", {
        conversationId: conversation._id,
        isTyping: true,
      });
      clearTimeout(typingTimerRef.current);
      typingTimerRef.current = setTimeout(() => {
        socket.emit("typing", {
          conversationId: conversation._id,
          isTyping: false,
        });
      }, 1500);
    },
    [socket, conversation?._id],
  );

  const handleSend = useCallback(
    (e) => {
      e.preventDefault();
      const content = input.trim();
      if (!content || !socket || !conversation?._id) return;
      socket.emit("send_message", {
        conversationId: conversation._id,
        content,
      });
      setInput("");
      clearTimeout(typingTimerRef.current);
      socket.emit("typing", {
        conversationId: conversation._id,
        isTyping: false,
      });
    },
    [input, socket, conversation?._id],
  );

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend(e);
    }
  };

  /* ── Edit handlers ── */
  const startEdit = (msg) => {
    setEditingId(msg._id);
    setEditText(msg.content);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText("");
  };

  const saveEdit = async (messageId) => {
    if (!editText.trim() || savingEdit) return;
    setSavingEdit(true);
    try {
      await editMessage({ messageId, content: editText.trim() });
      /* Update local state immediately for sender */
      const applyEdit = (arr) =>
        arr.map((m) =>
          m._id === messageId
            ? {
                ...m,
                content: editText.trim(),
                isEdited: true,
                editedAt: new Date().toISOString(),
              }
            : m,
        );
      setOlderMessages((prev) => applyEdit(prev));
      setLiveMessages((prev) => applyEdit(prev));
      queryClient.setQueryData(["messages", conversation._id], (old) => {
        if (!old) return old;
        return {
          ...old,
          data: { messages: applyEdit(old.data?.messages ?? []) },
        };
      });
      setEditingId(null);
      setEditText("");
    } catch (_) {
      /* ignore */
    } finally {
      setSavingEdit(false);
    }
  };

  const handleEditKeyDown = (e, messageId) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      saveEdit(messageId);
    }
    if (e.key === "Escape") {
      cancelEdit();
    }
  };

  /* ── Delete handler ── */
  const handleDelete = async (msg) => {
    try {
      await deleteMessage(msg._id);
      /* Remove from local state immediately for sender */
      const removeMsg = (arr) => arr.filter((m) => m._id !== msg._id);
      setOlderMessages((prev) => removeMsg(prev));
      setLiveMessages((prev) => removeMsg(prev));
      queryClient.setQueryData(["messages", conversation._id], (old) => {
        if (!old) return old;
        return {
          ...old,
          data: { messages: removeMsg(old.data?.messages ?? []) },
        };
      });
      queryClient.invalidateQueries({ queryKey: ["conversations"] });
    } catch (_) {
      /* ignore */
    }
  };

  /* ── No conversation selected ── */
  if (!conversation) {
    return (
      <Placeholder>
        <HiOutlineChatBubbleLeftRight />
        <h3>اختر محادثة</h3>
        <p>اختر محادثة من القائمة أو ابدأ محادثة جديدة من صفحة الطبيب</p>
      </Placeholder>
    );
  }

  /* Resolve the other party for the header */
  const otherParty =
    currentUserRole === "user" ? conversation.doctor : conversation.patient;
  const displayName =
    currentUserRole === "user"
      ? conversation.doctor?.name || "الطبيب"
      : conversation.patient?.name || "المريض";
  const subtitle = currentUserRole === "user" ? "طبيب" : "مريض";
  const avatarSrc =
    otherParty?.photo && otherParty.photo !== "default.jpg"
      ? `http://localhost:8000/img/users/${otherParty.photo}`
      : null;

  return (
    <Wrap>
      {/* ── Header ── */}
      <TopBar>
        <Avatar>
          {avatarSrc ? (
            <img src={avatarSrc} alt={displayName} />
          ) : (
            getInitials(displayName)
          )}
        </Avatar>
        <TopInfo>
          <h3>{displayName}</h3>
          <p>{subtitle}</p>
        </TopInfo>
      </TopBar>

      {/* ── Messages area ── */}
      <Messages ref={messagesContainerRef}>
        {/* Loading spinner */}
        {isLoading && (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              padding: "2rem",
            }}
          >
            <Spinner />
          </div>
        )}

        {/* Load more older messages */}
        {!isLoading && hasMore && (
          <LoadMoreBtn
            onClick={handleLoadMore}
            disabled={loadingMore}
            type="button"
          >
            {loadingMore ? (
              <>
                <SpinIcon>
                  <HiArrowPathRoundedSquare />
                </SpinIcon>
                جارٍ التحميل...
              </>
            ) : (
              "تحميل رسائل أقدم"
            )}
          </LoadMoreBtn>
        )}

        {/* Message bubbles */}
        {allMessages.map((msg, idx) => {
          /*
           * OWNERSHIP RULE (single source of truth):
           *   mine = currentUser._id === message.senderId
           */
          const senderId = normalizeSenderId(msg.sender);
          const mine = myId !== "" && senderId !== "" && senderId === myId;

          const effectiveIsRead =
            msg.isRead ||
            (mine &&
              otherPartyReadAt !== null &&
              new Date(msg.createdAt) <= otherPartyReadAt);

          const showDate =
            idx === 0 ||
            !isSameDay(msg.createdAt, allMessages[idx - 1].createdAt);

          const isEditing = editingId === msg._id;

          return (
            <div key={msg._id}>
              {showDate && (
                <DateDivider>{formatDate(msg.createdAt)}</DateDivider>
              )}
              <BubbleWrap
                $mine={mine}
                onMouseEnter={() => handleBubbleEnter(msg._id)}
                onMouseLeave={handleBubbleLeave}
              >
                {/* Action buttons (edit/delete) — only on own messages */}
                {mine && !isEditing && (
                  <MessageActions
                    className="msg-actions"
                    $mine={mine}
                    style={{
                      opacity: hoveredMsgId === msg._id ? 1 : 0,
                      pointerEvents: hoveredMsgId === msg._id ? "all" : "none",
                    }}
                    onMouseEnter={handleActionsEnter}
                    onMouseLeave={handleActionsLeave}
                  >
                    <ActionBtn
                      type="button"
                      title="تعديل"
                      onClick={() => startEdit(msg)}
                    >
                      <HiOutlinePencil />
                    </ActionBtn>
                    <ActionBtn
                      type="button"
                      title="حذف"
                      $danger
                      onClick={() => handleDelete(msg)}
                    >
                      <HiOutlineTrash />
                    </ActionBtn>
                  </MessageActions>
                )}

                {/* Inline edit mode */}
                {isEditing ? (
                  <>
                    <EditArea
                      ref={editAreaRef}
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      onKeyDown={(e) => handleEditKeyDown(e, msg._id)}
                      maxLength={2000}
                      rows={3}
                    />
                    <EditActions>
                      <EditActionBtn
                        type="button"
                        onClick={cancelEdit}
                        disabled={savingEdit}
                      >
                        <HiOutlineXMark />
                        إلغاء
                      </EditActionBtn>
                      <EditActionBtn
                        type="button"
                        $primary
                        onClick={() => saveEdit(msg._id)}
                        disabled={savingEdit || !editText.trim()}
                      >
                        <HiOutlineCheck />
                        حفظ
                      </EditActionBtn>
                    </EditActions>
                  </>
                ) : (
                  <Bubble $mine={mine}>
                    {msg.content}
                    {msg.isEdited && (
                      <EditedTag $mine={mine}> (معدّل)</EditedTag>
                    )}
                  </Bubble>
                )}

                {!isEditing && (
                  <BubbleMeta>
                    {formatTime(msg.createdAt)}
                    {mine && (
                      <ReceiptTick $read={effectiveIsRead}>
                        {effectiveIsRead ? "✓✓" : "✓"}
                      </ReceiptTick>
                    )}
                  </BubbleMeta>
                )}
              </BubbleWrap>
            </div>
          );
        })}

        {/* Typing indicator */}
        {typing && (
          <div>
            <TypingLabel>{typing} يكتب...</TypingLabel>
            <TypingWrap>
              <Dot $i={0} />
              <Dot $i={1} />
              <Dot $i={2} />
            </TypingWrap>
          </div>
        )}

        <div ref={bottomRef} />
      </Messages>

      {/* ── Input row ── */}
      <InputRow onSubmit={handleSend}>
        <TextArea
          placeholder="اكتب رسالتك... (Enter للإرسال، Shift+Enter لسطر جديد)"
          value={input}
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          rows={1}
          maxLength={2000}
        />
        <SendBtn type="submit" disabled={!input.trim()}>
          <HiOutlinePaperAirplane />
        </SendBtn>
      </InputRow>
    </Wrap>
  );
}

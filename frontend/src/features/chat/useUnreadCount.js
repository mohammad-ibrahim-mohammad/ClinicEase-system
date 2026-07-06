import React, { useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { getUnreadCount } from "../../services/apiChat";
import useUser from "../authentication/useUser";
import { useSocket } from "../../context/SocketContext";

export function useUnreadCount() {
  const { isAuthenticated } = useUser();
  const { socket } = useSocket();
  const queryClient = useQueryClient();

  const { data } = useQuery({
    queryKey: ["chat-unread"],
    queryFn: getUnreadCount,
    enabled: isAuthenticated,
    refetchInterval: 60000,
    staleTime: 10000,
  });

  useEffect(() => {
    if (!socket) return;

    const handleChatNotification = ({ senderName, conversationId }) => {
      queryClient.setQueryData(["chat-unread"], (prev) => ({
        count: (prev?.count ?? 0) + 1,
      }));
      queryClient.invalidateQueries({ queryKey: ["conversations"] });

      // Show toast only when the user is NOT already on the chat page
      // Use window.location directly — no need to track in deps array
      const onChatPage = window.location.pathname.includes("/chat");
      if (!onChatPage && senderName) {
        const path = conversationId
          ? "/dashboard/chat?conversationId=" + conversationId
          : "/dashboard/chat";

        toast(
          function (t) {
            return React.createElement(
              "div",
              {
                style: {
                  cursor: "pointer",
                  display: "flex",
                  gap: "0.8rem",
                  alignItems: "center",
                  direction: "rtl",
                },
                onClick: function () {
                  toast.dismiss(t.id);
                  window.location.href = path;
                },
              },
              React.createElement("span", { style: { fontSize: "2rem" } }, "💬"),
              React.createElement(
                "div",
                null,
                React.createElement(
                  "div",
                  { style: { fontWeight: 700, fontSize: "1.4rem" } },
                  senderName
                ),
                React.createElement(
                  "div",
                  { style: { fontSize: "1.2rem", color: "#6b7280" } },
                  "رسالة جديدة — انقر للفتح"
                )
              )
            );
          },
          { duration: 6000 }
        );
      }
    };

    const handleMessagesRead = () => {
      queryClient.invalidateQueries({ queryKey: ["chat-unread"] });
    };

    socket.on("chat_notification", handleChatNotification);
    socket.on("messages_read", handleMessagesRead);

    return () => {
      socket.off("chat_notification", handleChatNotification);
      socket.off("messages_read", handleMessagesRead);
    };
  }, [socket, queryClient]);

  return data?.count ?? 0;
}

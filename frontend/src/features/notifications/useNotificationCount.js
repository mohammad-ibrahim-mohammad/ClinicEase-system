import { useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getUnreadCount } from "../../services/apiNotifications";
import useUser from "../authentication/useUser";
import { useSocket } from "../../context/SocketContext";

export function useNotificationCount() {
  const { user } = useUser();
  const { socket } = useSocket();
  const queryClient = useQueryClient();

  const { data: count = 0 } = useQuery({
    queryKey: ["notification-unread-count"],
    queryFn: getUnreadCount,
    enabled: Boolean(user),
    refetchInterval: 60000,
    staleTime: 10000,
  });

  useEffect(() => {
    if (!socket) return;

    const handleNewNotification = () => {
      queryClient.setQueryData(["notification-unread-count"], (prev = 0) => prev + 1);
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      queryClient.invalidateQueries({ queryKey: ["notifications-panel"] });
    };

    socket.on("new_notification", handleNewNotification);
    return () => socket.off("new_notification", handleNewNotification);
  }, [socket, queryClient]);

  return count;
}

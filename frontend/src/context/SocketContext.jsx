import { createContext, useContext, useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import useUser from "../features/authentication/useUser";

const SocketContext = createContext(null);

export function SocketProvider({ children }) {
  const { user, isAuthenticated } = useUser();
  const socketRef = useRef(null);
  const [isConnected, setIsConnected] = useState(false);

  const userId = user?._id ?? user?.id ?? null;

  useEffect(() => {
    if (!isAuthenticated || !userId) {
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
        setIsConnected(false);
      }
      return;
    }

    // forceNew: true is critical — prevents Socket.IO from reusing the old
    // manager/socket from the previous session, which would send the previous
    // user's JWT headers instead of the current user's.
    const socket = io("/", {
      withCredentials: true,
      transports: ["websocket", "polling"],
      path: "/socket.io",
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
      forceNew: true,
    });

    // On every connect (initial + auto-reconnect) tell the server which user
    // this socket belongs to, so it can (re)join the correct private room.
    const onConnect = () => {
      socket.emit("setup", { userId });
      setIsConnected(true);
    };

    socket.on("connect", onConnect);
    socket.on("disconnect", () => setIsConnected(false));
    socket.on("connect_error", () => setIsConnected(false));

    socketRef.current = socket;

    return () => {
      socket.off("connect", onConnect);
      socket.disconnect();
      socketRef.current = null;
      setIsConnected(false);
    };
  }, [isAuthenticated, userId]);

  return (
    <SocketContext.Provider value={{ socket: socketRef.current, isConnected }}>
      {children}
    </SocketContext.Provider>
  );
}

export function useSocket() {
  return useContext(SocketContext);
}

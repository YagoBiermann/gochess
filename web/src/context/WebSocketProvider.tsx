import { useMemo } from "react";

import type { ReactNode } from "react";
import { APP_ROUTES, type ClientMessage, type ServerMessage } from "@gochess/shared";
import { default as libUseWebSocket, ReadyState } from "react-use-websocket";
import { WebSocketContext } from "./WebSocketContext";

interface WebSocketProviderProps {
  children: ReactNode;
  authenticated: boolean | null;
}

const WS_URL = `${window.location.protocol === "https:" ? "wss" : "ws"}://${window.location.host}${APP_ROUTES.WS}`;

export function WebSocketProvider({ children, authenticated }: WebSocketProviderProps) {
  const socket = libUseWebSocket(
    WS_URL,
    {
      share: true,
      shouldReconnect: () => authenticated === true,
      reconnectAttempts: 10,
      reconnectInterval: (attempt: number) => Math.min(1000 * 2 ** attempt, 10000),
    },
    authenticated === true,
  );
  const { readyState } = socket;
  const lastJsonMessage = socket.lastJsonMessage as ServerMessage | null;
  const sendJsonMessage: (message: ClientMessage, keep?: boolean) => void = socket.sendJsonMessage;

  const value = useMemo(
    () => ({
      sendJsonMessage,
      lastJsonMessage,
      readyState,
      isConnected: readyState === ReadyState.OPEN,
    }),
    [sendJsonMessage, lastJsonMessage, readyState],
  );

  return <WebSocketContext.Provider value={value}>{children}</WebSocketContext.Provider>;
}

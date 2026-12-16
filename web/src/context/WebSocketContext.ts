import type { ClientMessage, ServerMessage } from "@gochess/shared";
import { createContext, useContext } from "react";
import type { ReadyState } from "react-use-websocket";

interface WebSocketContextType {
  sendJsonMessage: (message: ClientMessage, keep?: boolean) => void;
  lastJsonMessage: ServerMessage | null;
  readyState: ReadyState;
  isConnected: boolean;
}

export const WebSocketContext = createContext<WebSocketContextType | null>(null);

export function useWebSocket() {
  const context = useContext(WebSocketContext);
  if (!context) {
    throw new Error("useWebSocket must be used within WebSocketProvider");
  }

  return context;
}

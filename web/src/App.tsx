import type { TimeControl } from "@gochess/shared";
import { MenuPage } from "./pages/MainMenu/MenuPage";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { GameOverPage } from "./pages/GameOver/GameOverPage";
import { MatchMakingPage } from "./pages/MatchMaking/MatchMakingPage";
import { ChessMatchPage } from "./pages/ChessMatch/ChessMatchPage";
import { CreateMatchPage } from "./pages/CreateMatch/CreateMatchPage";
import { createSession } from "./services/session.service";
import { useEffect, useState } from "react";
import { WebSocketProvider } from "./context/WebSocketProvider";

export default function App() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const handlePlay = (timeControl: TimeControl) => {
    console.log("Jogar:", timeControl);
  };

  useEffect(() => {
    createSession()
      .then((data) => setAuthenticated(data.authenticated))
      .catch(() => setAuthenticated(false));
  }, []);

  return (
    <WebSocketProvider authenticated={authenticated}>
      <BrowserRouter>
        <Routes>
          <Route path="/" index element={<Navigate to="/menu" replace />} />
          <Route path="/menu" element={<MenuPage onPlay={handlePlay} />} />
          <Route path="/matchmaking" element={<MatchMakingPage />} />
          <Route path="/game/:gameId" element={<ChessMatchPage />} />
          <Route path="/create-match" element={<CreateMatchPage />} />
          <Route path="/gameover" element={<GameOverPage />} />
        </Routes>
      </BrowserRouter>
    </WebSocketProvider>
  );
}

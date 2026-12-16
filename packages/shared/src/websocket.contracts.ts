//eventos enviados pelo cliente
export interface ClientEvents {
  "queue:join": {
    timeControl: {
      initialTime: number;
      increment: number;
    };
  };

  "queue:leave": undefined;
}

//eventos enviados pelo servidor
export interface ServerEvents {
  "queue:joined": {
    matchId: string | null;
    playerFound: boolean;
  };

  "queue:left": undefined;

  "match:started": {
    matchId: string;
    color: "white" | "black";
  };

  "match:move": {
    from: string;
    to: string;
    playerId: string;
  };

  error: {
    code: string;
    message: string;
  };
}

export type EventMap = ClientEvents | ServerEvents;

// define tipagem de chave:valor corretamente para eventos websocket, definindo o valor esperado para cada evento websocket.
// Por exemplo, se você tentar enviar um evento event:"queue:join" com um objeto diferente do esperado por "queue:join" no campo data, o TypeScript irá gerar um erro de compilação.
export type Message<Events, Event extends keyof Events = keyof Events> = {
  [K in Event]: Events[K] extends undefined ? { event: K } : { event: K; data: Events[K] };
}[Event];

export type ClientMessage = Message<ClientEvents>;
export type ServerMessage = Message<ServerEvents>;

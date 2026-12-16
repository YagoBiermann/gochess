export const TIME_CONTROLS = ["1+0", "5+0", "10+0"] as const;
export type TimeControl = (typeof TIME_CONTROLS)[number];

export const TIME_CONTROL_CONFIG: Record<TimeControl, { baseMs: number; incrementMs: number }> = {
  "1+0": { baseMs: 60_000, incrementMs: 0 },
  "5+0": { baseMs: 300_000, incrementMs: 0 },
  "10+0": { baseMs: 600_000, incrementMs: 0 },
};

export const COLORS = ["white", "black"] as const;
export type Color = (typeof COLORS)[number];

export const PROMOTION_PIECES = ["q", "r", "b", "n"] as const;
export type PromotionPiece = (typeof PROMOTION_PIECES)[number];

export const GAME_RESULTS = ["white_won", "black_won", "draw", "aborted"] as const;
export type GameResult = (typeof GAME_RESULTS)[number];

export const GAME_OVER_REASONS = [
  "checkmate",
  "timeout",
  "resignation",
  "abandonment",
  "stalemate",
  "agreement",
  "repetition",
  "insufficient_material",
  "fifty_moves",
  "aborted",
] as const;
export type GameOverReason = (typeof GAME_OVER_REASONS)[number];

export const SESSION_STATES = ["idle", "queued", "inGame", "postGame"] as const;
export type SessionState = (typeof SESSION_STATES)[number];

export const GAME_STATUSES = ["starting", "awaiting_first_move", "playing", "gameover"] as const;
export type GameStatus = (typeof GAME_STATUSES)[number];

export const ERROR_CODES = [
  "invalid_message",
  "rate_limited",
  "not_in_queue",
  "already_in_queue",
  "already_in_game",
  "game_not_found",
  "not_in_game",
  "not_your_turn",
  "illegal_move",
  "out_of_sync",
  "game_over",
  "no_draw_offer",
  "draw_offer_limit",
  "rematch_unavailable",
] as const;
export type ErrorCode = (typeof ERROR_CODES)[number];

export const MATCH_FOUND_COUNTDOWN_MS = 3_000;
export const FIRST_MOVE_TIMEOUT_MS = 30_000;
export const RECONNECT_GRACE_MS = 30_000;
export const REMATCH_TIMEOUT_MS = 15_000;

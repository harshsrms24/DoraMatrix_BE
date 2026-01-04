// logger.ts

type LogMessage = unknown;

export const loggers = {
  log: (...msg: LogMessage[]): void => console.log("[LOG]", ...msg),
  info: (...msg: LogMessage[]): void => console.log("[INFO]", ...msg),
  warn: (...msg: LogMessage[]): void => console.warn("[WARN]", ...msg),
  error: (...msg: LogMessage[]): void => console.error("[ERROR]", ...msg),
};

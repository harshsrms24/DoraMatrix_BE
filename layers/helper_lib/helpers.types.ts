// src/types/index.ts
import { Sequelize } from "sequelize";

/**
 * Helpers interface for DB and logging utilities
 */
export type Helpers = {
  getDBInstance: () => Promise<Sequelize>;
  deepLogJira: (label: string, data: unknown) => void;
  normalizeStatus?: (status: string | null | undefined) => string | null;
  loggers?: any;
  error?: (...args: any[]) => any;
  success?: (...args: any[]) => any;
  extractTicketKey?: (...args: any[]) => any;
  enums?: any;
  connectDB?: any;
};

/**
 * Example: DB connection config type
 */
export type DBConfig = {
  host: string;
  username: string;
  password: string;
  database: string;
};

/**
 * Example: API response structure
 */
export type APIResponse<T = any> = {
  success: boolean;
  data?: T;
  error?: string;
};

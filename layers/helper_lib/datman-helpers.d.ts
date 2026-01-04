// datman-helpers.d.ts
declare module "datman-helpers" {
  import { Sequelize } from "sequelize";
  import { enums as localEnums } from "../../layers/helper_lib/utils/enums";

  // Database connection function
  export const connectDB: (
    host: string | undefined,
    database: string | undefined,
    username: string | undefined,
    password: string | undefined,
    offline?: string
  ) => Sequelize;

  // Optional DB instance getter (if your helpers use it)
  export const getDBInstance: () => Promise<Sequelize>;

  // Utilities
  export const utils: any;

  // Jira logger
  export const deepLogJira: (label: string, data: unknown) => void;

  // Response helpers
  export const error: (...args: any[]) => any;
  export const success: (...args: any[]) => any;

  // Status normalizer
  export const normalizeStatus: (status: string | null | undefined) => string | null;

  // Enum types
  export const enums: typeof localEnums;
}

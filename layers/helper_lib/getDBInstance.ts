// getDBInstance.ts
import { Sequelize } from "sequelize";

const loadHelpers = async () => {
  if (process.env.IS_OFFLINE) {
    return await import("../helper_lib/index"); // named exports
  } else {
    return await import("datman-helpers"); // could be default export
  }
};

export const getDBInstance = async (): Promise<Sequelize> => {
  const helpersModule = await loadHelpers();

  // Normalize connectDB for named/default exports
  const connectDB =
    (helpersModule as any).connectDB || (helpersModule as any).default?.connectDB;

  if (!connectDB) throw new Error("connectDB not found in helpers module");

  const db:{ sequelize: Sequelize } = await connectDB(
    process.env.DB_HOST,
    process.env.DB_DATABASE,
    process.env.DB_USERNAME,
    process.env.DB_PASSWORD,
    process.env.IS_OFFLINE
  );

  return db.sequelize;
};

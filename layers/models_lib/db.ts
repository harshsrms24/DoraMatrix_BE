import { Sequelize } from "sequelize";
import mysql2 from "mysql2";
import {localConfig} from "./local-configuration";
import { initModels, models } from "./index";

export interface DB {
  sequelize: Sequelize;
  Sequelize: typeof Sequelize;
  models: typeof models;
}

const createSequelizeInstance = (
  host: string,
  database: string,
  username: string,
  password: string,
  offline: boolean,
  dateStrings?: boolean
) => {
  const baseConfig: any = {
    dialect: "mysql",
    logging: false,
    dialectModule: mysql2,
  };

  if (offline) {
    return new Sequelize(
      localConfig.DATABASE_NAME,
      localConfig.USER_NAME,
      localConfig.DATABASE_PASSWORD,
      {
        ...baseConfig,
        host: "localhost",
      }
    );
  }

  return new Sequelize(database, username, password, {
    ...baseConfig,
    host,
    pool: {
      max: 5,
      min: 1,
      idle: 5000,
    },
    dialectOptions: dateStrings ? { dateStrings } : undefined,
  });
};

// export const connectDB = async (
//   host: string,
//   database: string,
//   username: string,
//   password: string,
//   offline = true,
//   dateStrings = false
// ): Promise<DB> => {
//   const sequelize = createSequelizeInstance(
//     host,
//     database,
//     username,
//     password,
//     offline,
//     dateStrings
//   );

//   const loadedModels = initModels(sequelize);

//   if (offline) {
//     await sequelize
//       .sync({ alter: true })
//       .then(() => console.log("✔ Tables synced locally"))
//       .catch((err) => console.error("❌ Sync error:", err));
//   }

//   return {
//     sequelize,
//     Sequelize,
//     models: loadedModels,
//   };
// };




export const connectDB = async (
  host: string,
  database: string,
  username: string,
  password: string,
  offline = true,
  dateStrings = false
): Promise<DB> => {
  const sequelize = createSequelizeInstance(
    host,
    database,
    username,
    password,
    offline,
    dateStrings
  );

  // Initialize all models
  const loadedModels = initModels(sequelize);

  if (offline) {
    try {
      // Only sync in dev/offline
      await sequelize.sync({ alter: true });
      console.log("✔ Tables synced locally");
    } catch (err) {
      console.error("❌ Sync error (ignored in dev):", err);
      // Do not throw in dev, just log
    }
  } else {
    try {
      // In production, just test connection
      await sequelize.authenticate();
      console.log("✔ DB connection OK");
    } catch (err) {
      console.error("❌ DB connection failed:", err);
      throw err; // fail fast in prod
    }
  }

  return {
    sequelize,
    Sequelize,
    models: loadedModels,
  };
};

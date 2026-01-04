// dbHealth.ts
import { Sequelize } from "sequelize";
import { Helpers } from "../../layers/helper_lib/helpers.types";
import { loadHelpers } from "../../layers/helper_lib/loadHelpers";

// Lambda handler
export const dbHealth = async (): Promise<{ statusCode: number; body: string }> => {

  let helpers: Helpers = await loadHelpers();
  const { getDBInstance, deepLogJira } = helpers;

  let db: Sequelize | undefined;

  try {
    console.log("process.env.IS_OFFLINE", process.env.IS_OFFLINE);
    console.log("getDBInstance", getDBInstance);

    db = await getDBInstance();

    console.log("DB is",db)

    console.log("closing DB connection");
    await db.close();

    return {
      statusCode: 200,
      body: JSON.stringify({ status: "OK", db: "Connected" }),
    };
  } catch (err: any) {
    console.error("DB Health Error:", err);

    // Safely close if db exists
    if (db) {
      await db.close();
    }

    return {
      statusCode: 500,
      body: JSON.stringify({ status: "ERROR", error: err.message }),
    };
  }
};


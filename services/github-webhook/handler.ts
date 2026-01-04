// githubWebhook.ts
import { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda";
import querystring from "querystring";

// Import both local and production helper modules
import * as localHelpers from "../../layers/helper_lib/index";
import * as prodHelpers from "datman-helpers";

// Select the correct helper module at runtime
const helpers = process.env.IS_OFFLINE ? localHelpers : prodHelpers;
const { getDBInstance, deepLogJira, error, success } = helpers;

export const githubWebhook = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
  console.log("==============================================================");
  console.log("🔔 GITHUB WEBHOOK RECEIVED");
  console.log("==============================================================");

  try {
    // ----------------------------------------------------------
    // NORMALIZE HEADERS
    // ----------------------------------------------------------
    const headers: Record<string, string> = {};
    for (const key in event.headers) {
      const value = event.headers[key];
      if (value) headers[key.toLowerCase()] = value;
    }

    console.log("📩 Headers:");
    console.log(JSON.stringify(headers, null, 2));

    // ----------------------------------------------------------
    // PARSE BODY
    // ----------------------------------------------------------
    let body: any;
    const type = headers["content-type"] || "";
    const githubEvent = headers["x-github-event"];

    console.log("\n➡ Content-Type:", type);
    console.log("➡ X-GitHub-Event:", githubEvent);

    if (type.includes("json")) {
      body = JSON.parse(event.body || "{}");
    } else if (type.includes("x-www-form-urlencoded")) {
      const parsed = querystring.parse(event.body || "");
      body = JSON.parse(parsed.payload as string);
    }

    console.log("\n📝 Parsed Body (high level):");
    deepLogJira("Full body", body);

    // ----------------------------------------------------------
    // TODO: Add your webhook processing logic here
    // e.g., fetch ticket, update DB, trigger DORA metrics
    // ----------------------------------------------------------

    return success({ message: "Webhook processed" });

  } catch (err) {
    console.log("\n==============================================================");
    console.error("❌ GITHUB WEBHOOK ERROR");
    console.error(err);
    console.log("==============================================================");

    return error();
  }
};

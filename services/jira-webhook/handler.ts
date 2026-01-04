// jiraWebhook.ts
import { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda";
import { getDBInstance, normalizeStatus, deepLogJira, enums } from "../../layers/helper_lib/index";
// Import prod layer too
import * as prodHelpers from "datman-helpers";

// Runtime selection for helpers
const helpers = process.env.IS_OFFLINE ? { getDBInstance, normalizeStatus, deepLogJira, enums } : prodHelpers;
const { getDBInstance: dbInstance, normalizeStatus: normalize, deepLogJira: logJira, enums: jiraEnums } = helpers;

export const jiraWebhook = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
  try {
    console.log("🔔 JIRA WEBHOOK RECEIVED");

    const body = JSON.parse(event.body || "{}");
    const issue = body.issue;
    const user = body.user;
    const eventType = body.issue_event_type_name || body.webhookEvent;

    logJira("Full body", body);

    console.log("Key ->", issue.key);
    console.log("User ->", user.displayName);

    // You would normally get your models via getDBInstance
    const models = await dbInstance();

    switch (body.webhookEvent) {
      case jiraEnums.JiraWebhookEvents.ISSUE_CREATED:
        console.log("🚀 Issue Created:", issue.key);

        // 1. Insert ticket

        // 2. Insert initial stage event
        break;

      case jiraEnums.JiraWebhookEvents.ISSUE_UPDATED:
        console.log("✏️ Issue Updated:", issue.key);
        console.log("Changelog:", body.changelog?.items?.[1]);
        if (body.changelog?.items?.[1]?.field === "status") {
          console.log("Update status of the ticket from Tickets");
        }
        break;

      case jiraEnums.JiraWebhookEvents.ISSUE_DELETED:
        console.log("🗑️ Issue Deleted:", issue.key);
        break;

      default:
        console.log("📌 Other Event:", body.webhookEvent);
        break;
    }

    console.log("SWITCH ENDED");
    return { statusCode: 200, body: "JIRA processed" };
  } catch (err) {
    console.error("❌ JIRA WEBHOOK ERROR:", err);
    return { statusCode: 500, body: "Internal error" };
  }
};

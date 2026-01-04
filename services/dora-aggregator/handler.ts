// // doraAggregator.ts
// import { SNSEvent, APIGatewayProxyResult } from "aws-lambda";
// import { initModels } from "/opt/models_lib";

// export const aggregate = async (event: SNSEvent): Promise<APIGatewayProxyResult> => {
//   try {
//     const records = event.Records;
//     const models = await initModels();

//     for (const record of records) {
//       const payload = JSON.parse(record.Sns.Message);

//       console.log("Running DORA Aggregation for:", payload.ticketKey);

//       // TODO: Implement DORA metrics calculation
//       // - Lead Time (req → deploy)
//       // - Deployment Frequency
//       // - Change Failure Rate
//       // - MTTR
//       // Access data via:
//       // TicketStageEvent, PullRequest, Deployment, etc.
//     }

//     return { statusCode: 200, body: JSON.stringify({ message: "Aggregation complete" }) };
//   } catch (err) {
//     console.error("DORA AGGREGATOR ERROR:", err);
//     return { statusCode: 500, body: JSON.stringify({ message: "Internal Server Error" }) };
//   }
// };

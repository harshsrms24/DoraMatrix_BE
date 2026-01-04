// // doraHandlers.ts
// import { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda";
// // import { initModels } from "/opt/models_lib";

// // DORA Overview Handler
// export const getDoraOverview = async (): Promise<APIGatewayProxyResult> => {
//   const models = await initModels();

//   // TODO: Replace with actual aggregated query
//   const deployments = await models.Deployment.count();
//   const avgLeadTime = 48000;

//   return {
//     statusCode: 200,
//     body: JSON.stringify({
//       deployments,
//       avgLeadTime,
//     }),
//   };
// };

// // Ticket Details Handler
// export const getTicketDetails = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
//   const ticketId = event.pathParameters?.id;
//   if (!ticketId) {
//     return {
//       statusCode: 400,
//       body: JSON.stringify({ message: "ticketId is required" }),
//     };
//   }

//   const models = await initModels();

//   const ticket = await models.Ticket.findByPk(ticketId, {
//     include: [
//       { model: models.TicketStageEvent, as: "stageEvents" },
//       { model: models.PullRequest, as: "pullRequests" },
//     ],
//   });

//   return {
//     statusCode: 200,
//     body: JSON.stringify(ticket),
//   };
// };

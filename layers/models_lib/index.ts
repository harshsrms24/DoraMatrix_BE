import { Sequelize } from "sequelize";

import { Ticket } from "./Ticket";
import { TicketStageEvent } from "./TicketStageEvent";
import { DesignReview } from "./DesignReview";
import { DevelopmentCommit } from "./DevelopmentCommit";
import { PRReview } from "./PRReview";
import { QAReview } from "./QAReview";
import { RequirementChange } from "./RequirementChange";
import { Interruption } from "./Interruption";
import { Deployment } from "./Deployment";
import { Incident } from "./Incident";

export const models = {
  Ticket,
  TicketStageEvent,
  DesignReview,
  DevelopmentCommit,
  PRReview,
  QAReview,
  RequirementChange,
  Interruption,
  Deployment,
  Incident,
};

export const initModels = (sequelize: Sequelize) => {
  // 1️⃣ Initialize all models
  Object.values(models).forEach((model: any) => {
    model.initModel(sequelize);
  });

  // 2️⃣ Run associations
  Object.values(models).forEach((model: any) => {
    if (model.associate) {
      model.associate(models);
    }
  });

  return models;
};

import { Model, DataTypes, Sequelize, Optional } from "sequelize";

export interface JiraWebhookEventAttributes {
  id: number;
  eventType: string;
  issueKey: string;
  projectKey: string;
  payload: any;
  receivedAt?: Date;
}

export type JiraWebhookEventCreationAttributes = Optional<JiraWebhookEventAttributes, "id">;

export class JiraWebhookEvent
  extends Model<JiraWebhookEventAttributes, JiraWebhookEventCreationAttributes>
  implements JiraWebhookEventAttributes
{
  public id!: number;
  public eventType!: string;
  public issueKey!: string;
  public projectKey!: string;
  public payload!: any;
  public receivedAt!: Date;

  static initModel(sequelize: Sequelize) {
    JiraWebhookEvent.init(
      {
        id: { type: DataTypes.BIGINT, autoIncrement: true, primaryKey: true },
        eventType: { type: DataTypes.STRING, allowNull: false },
        issueKey: { type: DataTypes.STRING, allowNull: false },
        projectKey: { type: DataTypes.STRING, allowNull: false },
        payload: { type: DataTypes.JSON, allowNull: false },
        receivedAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
      },
      {
        tableName: "jira_webhook_events",
        sequelize,
        timestamps: true
      }
    );
  }

  static associate() {}
}

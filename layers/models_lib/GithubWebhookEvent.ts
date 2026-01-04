import { Model, DataTypes, Sequelize, Optional } from "sequelize";

export interface GithubWebhookEventAttributes {
  id: number;
  eventType: string;
  repoName: string;
  prNumber?: number | null;
  payload: any;
  receivedAt?: Date;
}

export type GithubWebhookEventCreationAttributes = Optional<
  GithubWebhookEventAttributes,
  "id"
>;

export class GithubWebhookEvent
  extends Model<
    GithubWebhookEventAttributes,
    GithubWebhookEventCreationAttributes
  >
  implements GithubWebhookEventAttributes
{
  public id!: number;
  public eventType!: string;
  public repoName!: string;
  public prNumber!: number | null;
  public payload!: any;
  public receivedAt!: Date;

  static initModel(sequelize: Sequelize) {
    GithubWebhookEvent.init(
      {
        id: {
          type: DataTypes.BIGINT,
          autoIncrement: true,
          primaryKey: true
        },
        eventType: { type: DataTypes.STRING, allowNull: false },
        repoName: { type: DataTypes.STRING, allowNull: false },
        prNumber: { type: DataTypes.INTEGER, allowNull: true },
        payload: { type: DataTypes.JSON, allowNull: false },
        receivedAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
      },
      {
        tableName: "github_webhook_events",
        sequelize,
        timestamps: true
      }
    );
  }

  static associate() {
    // No associations
  }
}

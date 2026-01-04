import { Model, DataTypes, Sequelize, Optional } from "sequelize";

export type IncidentType =
  | "bug"
  | "qa_review_block"
  | "pr_review_block"
  | "post_deployment_issue";

export interface IncidentAttributes {
  incident_id: number;
  ticket_id?: number | null;
  issue_description?: string | null;
  detected_at?: Date | null;
  resolved_at?: Date | null;
  issue_type?: IncidentType | null;
}

export type IncidentCreationAttributes = Optional<IncidentAttributes, "incident_id">;

export class Incident
  extends Model<IncidentAttributes, IncidentCreationAttributes>
  implements IncidentAttributes
{
  public incident_id!: number;
  public ticket_id!: number | null;
  public issue_description!: string | null;
  public detected_at!: Date | null;
  public resolved_at!: Date | null;
  public issue_type!: IncidentType | null;

  static initModel(sequelize: Sequelize) {
    Incident.init(
      {
        incident_id: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
        ticket_id: DataTypes.BIGINT,
        issue_description: DataTypes.TEXT,
        detected_at: DataTypes.DATE,
        resolved_at: DataTypes.DATE,
        issue_type: DataTypes.ENUM(
          "bug",
          "qa_review_block",
          "pr_review_block",
          "post_deployment_issue"
        )
      },
      {
        tableName: "incidents",
        sequelize,
        timestamps: false
      }
    );
  }

  static associate(db: any) {
    Incident.belongsTo(db.Ticket, { foreignKey: "ticket_id" });
  }
}

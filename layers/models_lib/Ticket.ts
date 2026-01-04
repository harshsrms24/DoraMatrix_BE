import { Model, DataTypes, Sequelize, Optional } from "sequelize";

export interface TicketAttributes {
  ticket_id: number;
  parent_ticket_id?: number | null;
  ticket_key: string;
  DevQA?: string[] | null; // still typed as array in TS
  ticket_type:
    | "bug"
    | "epic"
    | "story"
    | "task"
    | "sub_task"
    | "test"
    | "incident"
    | "service_request"
    | "post_incident_review"
    | "new_feature"
    | "improvement";
  summary?: string | null;
  status?:
    | "requirement"
    | "design"
    | "development"
    | "qa"
    | "ready_for_deploy"
    | "completed"
    | "cancelled";
  created_at?: Date | null;
  updated_at?: Date | null;
}

export type TicketCreationAttributes = Optional<
  TicketAttributes,
  "ticket_id"
>;

export class Ticket
  extends Model<TicketAttributes, TicketCreationAttributes>
  implements TicketAttributes
{
  public ticket_id!: number;
  public parent_ticket_id!: number | null;
  public ticket_key!: string;
  public DevQA!: string[] | null;
  public ticket_type!: TicketAttributes["ticket_type"];
  public summary!: string | null;
  public status!: TicketAttributes["status"];
  public created_at!: Date | null;
  public updated_at!: Date | null;

  static initModel(sequelize: Sequelize) {
    Ticket.init(
      {
        ticket_id: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
        parent_ticket_id: { type: DataTypes.BIGINT, allowNull: true },
        ticket_key: { type: DataTypes.STRING(50), unique: true, allowNull: false },
        DevQA: { 
          type: DataTypes.JSON, // store array as JSON for MySQL
          allowNull: true,
          defaultValue: [] // optional
        },
        ticket_type: {
          type: DataTypes.ENUM(
            "bug",
            "epic",
            "story",
            "task",
            "sub_task",
            "test",
            "incident",
            "service_request",
            "post_incident_review",
            "new_feature",
            "improvement"
          ),
          allowNull: false
        },
        summary: { type: DataTypes.STRING(255), allowNull: true },
        status: {
          type: DataTypes.ENUM(
            "requirement",
            "design",
            "development",
            "qa",
            "ready_for_deploy",
            "completed",
            "cancelled"
          ),
          defaultValue: "requirement"
        },
        created_at: { type: DataTypes.DATE, allowNull: true },
        updated_at: { type: DataTypes.DATE, allowNull: true }
      },
      {
        tableName: "tickets",
        sequelize,
        timestamps: false
      }
    );
  }

  static associate(db: any) {
    Ticket.hasMany(db.DesignReview, { foreignKey: "ticket_id" });
    Ticket.hasMany(db.DevelopmentCommit, { foreignKey: "ticket_id" });
    Ticket.hasMany(db.PRReview, { foreignKey: "ticket_id" });
    Ticket.hasMany(db.QAReview, { foreignKey: "ticket_id" });
    Ticket.hasMany(db.RequirementChange, { foreignKey: "ticket_id" });
    Ticket.hasMany(db.Interruption, { foreignKey: "ticket_id" });
    Ticket.hasMany(db.Deployment, { foreignKey: "ticket_id" });
    Ticket.hasMany(db.Incident, { foreignKey: "ticket_id" });
    Ticket.hasMany(db.TicketStageEvent, { foreignKey: "ticket_id" });

    Ticket.belongsTo(db.Ticket, { foreignKey: "parent_ticket_id", as: "parent" });
  }
}

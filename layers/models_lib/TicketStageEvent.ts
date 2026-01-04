import { Model, DataTypes, Sequelize, Optional } from "sequelize";

export interface TicketStageEventAttributes {
  event_id: number;
  ticket_id: number;
  stage: "requirement" | "design" | "development" | "qa" | "deployment";
  event_type: "enter" | "exit";
  timestamp: Date;
}

export type TicketStageEventCreationAttributes = Optional<
  TicketStageEventAttributes,
  "event_id"
>;

export class TicketStageEvent
  extends Model<TicketStageEventAttributes, TicketStageEventCreationAttributes>
  implements TicketStageEventAttributes
{
  public event_id!: number;
  public ticket_id!: number;
  public stage!: "requirement" | "design" | "development" | "qa" | "deployment";
  public event_type!: "enter" | "exit";
  public timestamp!: Date;

  static initModel(sequelize: Sequelize) {
    TicketStageEvent.init(
      {
        event_id: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
        ticket_id: { type: DataTypes.BIGINT, allowNull: false },
        stage: {
          type: DataTypes.ENUM("requirement", "design", "development", "qa", "deployment"),
          allowNull: false
        },
        event_type: { type: DataTypes.ENUM("enter", "exit"), allowNull: false },
        timestamp: { type: DataTypes.DATE, allowNull: false }
      },
      {
        tableName: "ticket_stage_events",
        sequelize,
        timestamps: false
      }
    );
  }

  static associate(db: any) {
    TicketStageEvent.belongsTo(db.Ticket, { foreignKey: "ticket_id" });
  }
}

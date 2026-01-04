import { Model, DataTypes, Sequelize, Optional } from "sequelize";

export interface InterruptionAttributes {
  interruption_id: number;
  ticket_id?: number | null;
  reason?: string | null;
  interrupted_by?: string | null;
  start_time?: Date | null;
  end_time?: Date | null;
}

export type InterruptionCreationAttributes = Optional<
  InterruptionAttributes,
  "interruption_id"
>;

export class Interruption
  extends Model<InterruptionAttributes, InterruptionCreationAttributes>
  implements InterruptionAttributes
{
  public interruption_id!: number;
  public ticket_id!: number | null;
  public reason!: string | null;
  public interrupted_by!: string | null;
  public start_time!: Date | null;
  public end_time!: Date | null;

  static initModel(sequelize: Sequelize) {
    Interruption.init(
      {
        interruption_id: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
        ticket_id: DataTypes.BIGINT,
        reason: DataTypes.TEXT,
        interrupted_by: DataTypes.STRING(100),
        start_time: DataTypes.DATE,
        end_time: DataTypes.DATE
      },
      {
        tableName: "interruptions",
        sequelize,
        timestamps: false
      }
    );
  }

  static associate(db: any) {
    Interruption.belongsTo(db.Ticket, { foreignKey: "ticket_id" });
  }
}

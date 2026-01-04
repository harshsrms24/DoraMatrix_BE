import { Model, DataTypes, Sequelize, Optional } from "sequelize";

export interface RequirementChangeAttributes {
  change_id: number;
  ticket_id?: number | null;
  changed_by?: string | null;
  description?: string | null;
  timestamp?: Date | null;
  requires_reset?: boolean | null;
}

export type RequirementChangeCreationAttributes = Optional<
  RequirementChangeAttributes,
  "change_id"
>;

export class RequirementChange
  extends Model<RequirementChangeAttributes, RequirementChangeCreationAttributes>
  implements RequirementChangeAttributes
{
  public change_id!: number;
  public ticket_id!: number | null;
  public changed_by!: string | null;
  public description!: string | null;
  public timestamp!: Date | null;
  public requires_reset!: boolean | null;

  static initModel(sequelize: Sequelize) {
    RequirementChange.init(
      {
        change_id: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
        ticket_id: DataTypes.BIGINT,
        changed_by: DataTypes.STRING(100),
        description: DataTypes.TEXT,
        timestamp: DataTypes.DATE,
        requires_reset: { type: DataTypes.BOOLEAN, defaultValue: false }
      },
      {
        tableName: "requirement_changes",
        sequelize,
        timestamps: false
      }
    );
  }

  static associate(db: any) {
    RequirementChange.belongsTo(db.Ticket, { foreignKey: "ticket_id" });
  }
}

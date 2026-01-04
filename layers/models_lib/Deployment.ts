import { Model, DataTypes, Sequelize, Optional } from "sequelize";
// ---- Interfaces for Type Safety ---- //

interface DeploymentAttributes {
  deployment_id: number;
  ticket_id?: number | null;
  environment: "dev" | "qa" | "staging" | "production";
  deployed_by?: string | null;
  timestamp?: Date | null;
  deployment_status: "success" | "failed";
}

type DeploymentCreationAttributes = Optional<
  DeploymentAttributes,
  "deployment_id"
>;

// ---- Model Class ---- //

export class Deployment
  extends Model<DeploymentAttributes, DeploymentCreationAttributes>
  implements DeploymentAttributes
{
  public deployment_id!: number;
  public ticket_id!: number | null;
  public environment!: "dev" | "qa" | "staging" | "production";
  public deployed_by!: string | null;
  public timestamp!: Date | null;
  public deployment_status!: "success" | "failed";

  static initModel(sequelize: Sequelize) {
    Deployment.init(
      {
        deployment_id: {
          type: DataTypes.BIGINT,
          primaryKey: true,
          autoIncrement: true
        },
        ticket_id: {
          type: DataTypes.BIGINT,
          allowNull: true
        },
        environment: {
          type: DataTypes.ENUM("dev", "qa", "staging", "production"),
          allowNull: false
        },
        deployed_by: {
          type: DataTypes.STRING(100),
          allowNull: true
        },
        timestamp: {
          type: DataTypes.DATE,
          allowNull: true
        },
        deployment_status: {
          type: DataTypes.ENUM("success", "failed"),
          allowNull: false
        }
      },
      {
        sequelize,
        tableName: "deployments",
        timestamps: false
      }
    );
  }

  static associate(db: any) {
    Deployment.belongsTo(db.Ticket, { foreignKey: "ticket_id" });
  }
}

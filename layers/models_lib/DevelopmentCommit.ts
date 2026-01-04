import { Model, DataTypes, Sequelize, Optional } from "sequelize";

export interface DevelopmentCommitAttributes {
  commit_id: number;
  ticket_id?: number | null;
  branch?: string | null;
  message?: string | null;
  commit_hash?: string | null;
  author?: string | null;
  timestamp?: Date | null;
}

export type DevelopmentCommitCreationAttributes = Optional<
  DevelopmentCommitAttributes,
  "commit_id"
>;

export class DevelopmentCommit
  extends Model<
    DevelopmentCommitAttributes,
    DevelopmentCommitCreationAttributes
  >
  implements DevelopmentCommitAttributes
{
  public commit_id!: number;
  public ticket_id!: number | null;
  public branch!: string | null;
  public message!: string | null;
  public commit_hash!: string | null;
  public author!: string | null;
  public timestamp!: Date | null;

  static initModel(sequelize: Sequelize) {
    DevelopmentCommit.init(
      {
        commit_id: {
          type: DataTypes.BIGINT,
          primaryKey: true,
          autoIncrement: true
        },
        ticket_id: DataTypes.BIGINT,
        branch: DataTypes.STRING(150),
        message: DataTypes.TEXT,
        commit_hash: DataTypes.STRING(100),
        author: DataTypes.STRING(100),
        timestamp: DataTypes.DATE
      },
      {
        tableName: "development_commits",
        sequelize,
        timestamps: false
      }
    );
  }

  static associate(db: any) {
    DevelopmentCommit.belongsTo(db.Ticket, { foreignKey: "ticket_id" });
  }
}

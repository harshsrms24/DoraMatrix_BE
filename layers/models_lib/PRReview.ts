import { Model, DataTypes, Sequelize, Optional } from "sequelize";

export interface PRReviewAttributes {
  pr_id: number;
  ticket_id?: number | null;
  pr_url?: string | null;
  reviewer?: string | null;
  review_cycle?: number | null;
  status: "approved" | "changes_requested";
  comments?: string | null;
  timestamp?: Date | null;
}

export type PRReviewCreationAttributes = Optional<PRReviewAttributes, "pr_id">;

export class PRReview
  extends Model<PRReviewAttributes, PRReviewCreationAttributes>
  implements PRReviewAttributes
{
  public pr_id!: number;
  public ticket_id!: number | null;
  public pr_url!: string | null;
  public reviewer!: string | null;
  public review_cycle!: number | null;
  public status!: "approved" | "changes_requested";
  public comments!: string | null;
  public timestamp!: Date | null;

  static initModel(sequelize: Sequelize) {
    PRReview.init(
      {
        pr_id: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
        ticket_id: DataTypes.BIGINT,
        pr_url: DataTypes.STRING(255),
        reviewer: DataTypes.STRING(100),
        review_cycle: DataTypes.INTEGER,
        status: { type: DataTypes.ENUM("approved", "changes_requested"), allowNull: false },
        comments: DataTypes.TEXT,
        timestamp: DataTypes.DATE
      },
      {
        tableName: "pr_reviews",
        sequelize,
        timestamps: false
      }
    );
  }

  static associate(db: any) {
    PRReview.belongsTo(db.Ticket, { foreignKey: "ticket_id" });
  }
}

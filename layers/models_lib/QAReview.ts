import { Model, DataTypes, Sequelize, Optional } from "sequelize";

export interface QAReviewAttributes {
  qa_review_id: number;
  ticket_id?: number | null;
  reviewer?: string | null;
  cycle_number?: number | null;
  status: "passed" | "failed";
  comments?: string | null;
  timestamp?: Date | null;
}

export type QAReviewCreationAttributes = Optional<QAReviewAttributes, "qa_review_id">;

export class QAReview
  extends Model<QAReviewAttributes, QAReviewCreationAttributes>
  implements QAReviewAttributes
{
  public qa_review_id!: number;
  public ticket_id!: number | null;
  public reviewer!: string | null;
  public cycle_number!: number | null;
  public status!: "passed" | "failed";
  public comments!: string | null;
  public timestamp!: Date | null;

  static initModel(sequelize: Sequelize) {
    QAReview.init(
      {
        qa_review_id: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
        ticket_id: DataTypes.BIGINT,
        reviewer: DataTypes.STRING(100),
        cycle_number: DataTypes.INTEGER,
        status: { type: DataTypes.ENUM("passed", "failed"), allowNull: false },
        comments: DataTypes.TEXT,
        timestamp: DataTypes.DATE
      },
      {
        tableName: "qa_reviews",
        sequelize,
        timestamps: false
      }
    );
  }

  static associate(db: any) {
    QAReview.belongsTo(db.Ticket, { foreignKey: "ticket_id" });
  }
}

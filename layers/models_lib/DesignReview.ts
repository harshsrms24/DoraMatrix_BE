import { Model, DataTypes, Sequelize, Optional } from "sequelize";

export interface DesignReviewAttributes {
  review_id: number;
  ticket_id: number;
  reviewer?: string | null;
  review_number?: number | null;
  status: "approved" | "rejected";
  comments?: string | null;
  timestamp?: Date | null;
}

export type DesignReviewCreationAttributes = Optional<
  DesignReviewAttributes,
  "review_id"
>;

export class DesignReview
  extends Model<DesignReviewAttributes, DesignReviewCreationAttributes>
  implements DesignReviewAttributes
{
  public review_id!: number;
  public ticket_id!: number;
  public reviewer!: string | null;
  public review_number!: number | null;
  public status!: "approved" | "rejected";
  public comments!: string | null;
  public timestamp!: Date | null;

  static initModel(sequelize: Sequelize) {
    DesignReview.init(
      {
        review_id: {
          type: DataTypes.BIGINT,
          primaryKey: true,
          autoIncrement: true
        },
        ticket_id: {
          type: DataTypes.BIGINT,
          allowNull: false
        },
        reviewer: DataTypes.STRING(100),
        review_number: DataTypes.INTEGER,
        status: {
          type: DataTypes.ENUM("approved", "rejected"),
          allowNull: false
        },
        comments: DataTypes.TEXT,
        timestamp: DataTypes.DATE
      },
      {
        tableName: "design_reviews",
        sequelize,
        timestamps: false
      }
    );
  }

  static associate(db: any) {
    DesignReview.belongsTo(db.Ticket, { foreignKey: "ticket_id" });
  }
}

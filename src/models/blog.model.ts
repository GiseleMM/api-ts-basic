import type { Optional } from "sequelize";
import {
  Table,
  Model,
  DataType,
  Column,
  Default,
  PrimaryKey,
  AllowNull,
  ForeignKey,
  BelongsTo,
} from "sequelize-typescript";
import { User } from "./user.model.js";

interface BlogAttributes {
  id: string;
  title: string;
  content: string;
  user_id: string;
}

interface BlogCreationAttributes extends Optional<BlogAttributes, "id"> {}

@Table({ timestamps: true, tableName: "blogs" })
export class Blog extends Model<BlogAttributes, BlogCreationAttributes> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare title: string;

  @Column({
    type: DataType.TEXT,
    allowNull: false,
    // unique: true,
  })
  declare content: string;

  @ForeignKey(() => User)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  declare user_id: string;

  @BelongsTo(() => User)
  user!: User;
}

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
  image_url:string;
}

interface BlogCreationAttributes extends Optional<BlogAttributes, "id"|"image_url"> {}

@Table({
  timestamps: true,
  tableName: "blogs",
  indexes: [
    {
      fields: ["user_id"],
    },
  ],
})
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

  @Column({
    type: DataType.STRING,
    allowNull: true,
    // unique: true,
  })
  declare image_url: string;

  @ForeignKey(() => User)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  declare user_id: string;

  @BelongsTo(() => User, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  user!: User;
}

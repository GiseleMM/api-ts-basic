import type { Optional } from "sequelize";
import {
  Table,
  Model,
  DataType,
  Column,
  Default,
  PrimaryKey,
  AllowNull,
  HasMany,
} from "sequelize-typescript";
import { Blog } from "./blog.model.js";

interface UserAttributes {
  id: string;
  name: string;
  email: string;
  password: string;
}

interface UserCreationAttributes extends Optional<UserAttributes, "id"> {}

@Table({ timestamps: true, tableName: "users" })
export class User extends Model<UserAttributes, UserCreationAttributes> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare name: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    unique: true,
  })
  declare email: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: false,
  })
  declare password: string;

  @HasMany(() => Blog, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  blogs!: Blog[];
}

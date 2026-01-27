import { Sequelize } from "sequelize-typescript";
import { User } from "../models/user.model.js";
import { Blog } from "../models/blog.model.js";
const uri_db=process.env.URI_DB || "";
const sequelize=new Sequelize(uri_db,{models:[User,Blog]});
export async function connectDB() {
  try {
    await sequelize.authenticate();

    console.log("connect db");
  } catch (error) {
    
    console.error("Unable to connect to the database:", error);
    throw error;
  }
}
export async function disconnectDB() {
  try {
    if (sequelize) await sequelize.close();
    console.log("disconnect db");
  } catch (error) {
    console.log("Error in disconnect db", error);
  }
}

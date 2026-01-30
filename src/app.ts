// create http server
import express from "express";
import cors from "cors";
//logger
import { logger } from "./utils/logger-custom.js";

import { connectDB } from "./config/database.js";

import { errorHandlerMiddleware } from "./middlewares/error-handler.middleware.js";

import swaggerUI from "swagger-ui-express";
import swaggerSpec from "./config/swagger.js";

//router
import authRoutes from "./routes/auth.router.js";
import blogRoutes from "./routes/blog.router.js";

const app = express();

// middleware cors
app.use(cors());
//middleware logger
app.use(logger);
//middleware para analizar datos formato json
app.use(express.json()); 
//middleware para analizar los datos de formulario Detecta el Content-Type: Busca solicitudes con Content-Type: application/x-www-form-urlencoded, el formato de datos por defecto para formularios HTML
app.use(express.urlencoded({ extended: true }));


// set up documentation
app.use("/docs",swaggerUI.serve,swaggerUI.setup(swaggerSpec));
//set up router
app.get("/", (req, res) => {
  res.json({ ok: true, msg: "api user and blog", date: new Date() });
});
app.get("/testdb", async (req, res) => {
  try {
    await connectDB();
  } catch (error) {
    console.log(error);
  }
  res.json({ ok: true, msg: "testdb", date: new Date() });
});

app.use("/api/v1",authRoutes);
app.use("/api/v1",blogRoutes);

app.use(errorHandlerMiddleware);
export default app;


// create http server
import express from "express";
import { connectDB } from "./config/database.js";

import { errorHandlerMiddleware } from "./middlewares/error-handler.middleware.js";

import swaggerUI from "swagger-ui-express";
import swaggerSpec from "./config/swagger.js";

import authRoutes from "./routes/auth.router.js";
const app = express();
const port = Number(process.env.API_PORT) || 8888;
app.use(express.json());

//middleware para analizar los datos de formulario Detecta el Content-Type: Busca solicitudes con Content-Type: application/x-www-form-urlencoded, el formato de datos por defecto para formularios HTML
app.use(express.urlencoded({ extended: true }));
app.get("/live", (req, res) => {
  res.json({ ok: true, msg: "live", date: new Date() });
});
app.get("/testdb", async (req, res) => {
  try {
    await connectDB();
  } catch (error) {
    console.log(error);
  }
  res.json({ ok: true, msg: "live", date: new Date() });
});
app.use("/docs",swaggerUI.serve,swaggerUI.setup(swaggerSpec));
app.use("/api/v1",authRoutes);

app.use(errorHandlerMiddleware);
app.listen(port, () =>
  console.log(`server run on port at http://localhost:${port}`),
);

import app from "./app.js";
import { connectDB, disconnectDB } from "./config/database.js";
const port = Number(process.env.API_PORT) || 8888;
async function main() {
  try {
    await connectDB();
    app.listen(port, () =>
      console.log(`server run on port at http://localhost:${port}`),
    );
  } catch (error) {
    console.log("Error api",error);
    await disconnectDB();
  }
}
main();

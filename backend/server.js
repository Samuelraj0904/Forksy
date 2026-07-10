import app from "./app.js";
import { dbConnection } from "./database/dbConnection.js";

const PORT = process.env.PORT || 4000;

const startServer = async () => {
  try {
    await dbConnection();
    app.listen(PORT, () => {
      console.log(`SERVER HAS STARTED AT PORT ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();

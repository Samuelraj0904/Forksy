import mongoose from "mongoose";

export const dbConnection = async () => {
  try {
    if (!process.env.MONGO_URI) {
      console.error("Missing MONGO_URI environment variable. Set it in backend/.env or your host environment.");
      process.exit(1);
    }
    await mongoose.connect(process.env.MONGO_URI, {
      dbName: "Forksy",
      retryWrites: true,
      w: "majority",
    });

    console.log("Connected to database!");
  } catch (err) {
    console.error("Some error occurred while connecting to database:", err);
    process.exit(1);
  }
};

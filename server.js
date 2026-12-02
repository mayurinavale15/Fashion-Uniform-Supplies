import dotenv from "dotenv";
dotenv.config();

import "dotenv/config"; // this runs config() AS PART OF the import phase — so it's first, guaranteed
import app from "./app.js";
import connectDB from "./db/connectDB.js";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`🚀 Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
  });
};

startServer();
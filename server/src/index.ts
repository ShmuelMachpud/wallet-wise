import "reflect-metadata";
import express from "express";
import cors from "cors";
import { AppDataSource } from "./config/data-source";
import router from "./routes/router";
import env = require("./utils/env");

const app = express();
const PORT = env.env.PORT;

app.use(cors());
app.use(express.json());

app.use("/api", router);

AppDataSource.initialize()
  .then(() => {
    console.log("📦 DB connected");

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ DB connection failed", err);
  });

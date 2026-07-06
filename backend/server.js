const http = require("http");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config({ path: "./config.env" });
const app = require("./app");
const { initSocket } = require("./socket");

process.on("uncaughtException", (err) => {
  console.error("UNCAUGHT EXCEPTION:", err);
  process.exit(1);
});

const httpServer = http.createServer(app);
initSocket(httpServer);

const mongoUri =
  process.env.DATABASE && process.env.DATABASE_PASSWORD
    ? process.env.DATABASE.replace(
        "<db_password>",
        process.env.DATABASE_PASSWORD,
      )
    : process.env.MONGO_URL;

const PORT = process.env.PORT || 8000;

mongoose
  .connect(mongoUri)
  .then(async () => {
    console.log("✅ DB connection successful!");

    // Migrate conversation index: drop old clinic+patient unique index
    // and let Mongoose create the new clinic+patient+doctor compound index
    try {
      const Conversation = mongoose.model("Conversation");
      await Conversation.collection.dropIndex("clinic_1_patient_1");
      console.log("✅ Migrated conversation index");
    } catch (_) {
      // Index may not exist or already migrated — safe to ignore
    }

    httpServer.listen(PORT, "0.0.0.0", () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.log("❌ MongoDB connection failed:", error.message);
  });

process.on("unhandledRejection", (err) => {
  console.error("UNHANDLED REJECTION:", err);
  httpServer.close(() => {
    process.exit(1);
  });
});

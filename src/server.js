import express from "express";
import { config } from "dotenv";
import { connectDB, disconnectDB } from "./config/db.js";

//import Routes
import movieRoutes from "./routes/movieRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import watchlistRoutes from "./routes/watchlistRoute.js";

config();
connectDB();

const app = express();

// Body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use("/movies", movieRoutes);
app.use("/auth", authRoutes);
app.use("/watchlist", watchlistRoutes);

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

//endpoints
// 3 situations that will make you want to disconnect our database
//Handle unhandled promise rejection(e.g database connection errors)
process.on("unhandledRejection", (err) => {
  console.error("unhandledRejection:", err);
  server.close(async () => {
    await disconnectDB();
    process.exit(1);
  });
});

//Handle uncaught exceptions
process.on("uncaughtExceptions:", async (err) => {
  console.error("uncaught Exception", err);
  await disconnectDB();
  process.exit(1);
});
process.on("SIGTERM", async () => {
  console.log("SIGTERM received,shutting down gracefully");
  server.close(async () => {
    await disconnectDB();
    process.exit(1);
  });
});

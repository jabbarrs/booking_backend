import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import authRoute from "./routes/auth.js";
import usersRoute from "./routes/users.js";
import hotelsRoute from "./routes/hotels.js";
import roomsRoute from "./routes/rooms.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";

const app = express();
dotenv.config();

const PORT = process.env.PORT || 8080;

// CORS konfiqurasiyası
app.use(
  cors({
    origin: [
      "http://localhost:5173", //local ucun
      "https://bookingcom-three.vercel.app" //deployment ucun
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Swagger konfiqurasiyası
const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Booking.com API",
      version: "1.0.0",
      description: "API sənədləri",
    },
  },
  apis: ["./routes/*.js"],
};

// swagger-jsdoc-u işə salırıq
const swaggerSpec = swaggerJsdoc(options);
9;
// Swagger UI-ni xidmətə veririk
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

let isConnected = false;
const connect = async () => {
  if (isConnected) return;
  try {
    await mongoose.connect(process.env.MONGO, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    isConnected = true;
    console.log("Connected to mongoDB.");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1); // Serveri dayandırmaq
  }
};

mongoose.connection.on("disconnected", () => {
  console.log("mongoDB disconnected!");
});

// Middleware-lər
app.use(cookieParser());
app.use(express.json());

// Routes
app.use("/api/auth", authRoute);
app.use("/api/users", usersRoute);
app.use("/api/hotels", hotelsRoute);
app.use("/api/rooms", roomsRoute);

// Error handler
app.use((err, req, res, next) => {
  const errorStatus = err.status || 500;
  const errorMessage = err.message || "Something went wrong!";
  return res.status(errorStatus).json({
    success: false,
    status: errorStatus,
    message: errorMessage,
    stack: err.stack,
  });
});

if (process.env.NODE_ENV !== "production") {
  app.listen(PORT, async () => {
    await connect();
    console.log(`Server running locally on port ${PORT}`);
  });
}

export default async function handler(req, res) {
  await connect();
  return app(req, res);
}

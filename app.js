import express from "express";
import cookieParser from "cookie-parser";

import { PORT, SERVER_URL } from "./config/env.js";

import userRouter from "./routes/user.route.js";
import authRouter from "./routes/auth.routes.js";
import workFlowRouter from "./routes/workflow.route.js";
import subscriptionRouter from "./routes/subscription.route.js";

import connectDB from "./database/mongodb.js";

import errorMiddleware from "./middlewares/error.middleware.js";
import arcjetMiddleware from "./middlewares/arcjet.middleware.js";

const app = express();

app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(arcjetMiddleware);

app.use("/api/v1/auth", express.json(), authRouter);
app.use("/api/v1/users", express.json(), userRouter);
app.use("/api/v1/subscriptions", express.json(), subscriptionRouter);
app.use("/api/v1/workflows", workFlowRouter);

app.use(errorMiddleware);

app.get("/", (req, res) => {
  res.json({ body: "Welcome to the Subsciption Tracker API!" });
});

app.listen(PORT, async () => {
  console.log(`Subscription Tracker API is running on ${SERVER_URL}`);

  await connectDB();
});

export default app;

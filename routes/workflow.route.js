import express, { Router } from "express";
import { sendReminders } from "../controllers/workflow.controller.js";

const workFlowRouter = Router();

workFlowRouter.post(
  "/subscription/reminder",
  express.raw({ type: "*/*" }),
  sendReminders
);

export default workFlowRouter;

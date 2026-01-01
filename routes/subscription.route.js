import { Router } from "express";

const subscriptionRouter = Router();

subscriptionRouter.get("/", (req, res) => {
  res.send({ title: "Get all subscriptions" });
});
subscriptionRouter.get("/:id", (req, res) => {
  res.send({ title: "Get subscription details" });
});
subscriptionRouter.post("/", (req, res) => {
  res.send({ title: "create a subscriptions" });
});

subscriptionRouter.put("/:id", (req, res) => {
  res.send({ title: "update a subscriptions" });
});

subscriptionRouter.delete("/:id", (req, res) => {
  res.send({ title: "delete a subscriptions" });
});

subscriptionRouter.get("/user/:id", (req, res) => {
  res.send({ title: "get all user subscriptions" });
});

subscriptionRouter.put("/:id/cancel", (req, res) => {
  res.send({ title: "cancel a subscriptions" });
});

subscriptionRouter.get("/upcoming-renewals", (req, res) => {
  res.send({ title: "Get upcoming renewals" });
});

export default subscriptionRouter;

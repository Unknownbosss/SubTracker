import { Router } from "express";

const userRouter = Router();

userRouter.get("/", (req, res) => {
  res.send({ title: "Get all users" });
});

userRouter.get("/:id", (req, res) => {
  res.send({ title: "Get a single user detail " });
});

userRouter.post("/", (req, res) => {
  res.send({ title: "Create a new user" });
});

userRouter.put("/:id", (req, res) => {
  res.send({ title: "Update a user by id" });
});

userRouter.delete("/:id", (req, res) => {
  res.send({ title: "Delete a user" });
});

export default userRouter;

import { Router, Request, Response } from "express";
import { users } from "../db/memoryDB";
import {createUserMiddleware} from "../src/middleware/user.middleware";
const router = Router();

router.post("/",createUserMiddleware, (req: Request, res: Response) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ message: "Name and email are required" });
  }
  const newUser = { id: users.length + 1, name, email };
  users.push(newUser);
  res.status(201).json(newUser);
});

router.get("/", (req: Request, res: Response) => {
  res.status(200).json(users);
});

router.get("/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const user = users.find((u) => u.id === id);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.status(200).json(user);
});

router.put("/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) return res.status(404).json({ message: "User not found" });

  const { name, email } = req.body;
  users[index] = { id: users[index].id, name, email };
  res.status(200).json(users[index]);
});

router.patch("/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const user = users.find((u) => u.id === id);
  if (!user) return res.status(404).json({ message: "User not found" });

  const { name, email } = req.body;
  if (name) user.name = name;
  if (email) user.email = email;

  res.status(200).json(user);
});

router.delete("/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) return res.status(404).json({ message: "User not found" });

  users.splice(index, 1);
  res.status(204).send();
});

export default router;

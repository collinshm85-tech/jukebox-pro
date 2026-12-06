import express from "express";
import bcrypt from "bcrypt";
import { createUser, getUserByUsername } from "#db/queries/users";
import { createToken } from "#utils/jwt";

const router = express.Router();
export default router;

function requireCredentials(req, res, next) {
  const { username, password } = req.body ?? {};
  if (
    typeof username !== "string" || !username ||
    typeof password !== "string" || !password
  ) {
    return res.status(400).send("Username and password are required.");
  }
  next();
}

router.post("/register", requireCredentials, async (req, res) => {
  const { username, password } = req.body;
  const user = await createUser(username, password);
  const token = createToken({ id: user.id });
  res.status(201).send(token);
});

router.post("/login", requireCredentials, async (req, res) => {
  const { username, password } = req.body;
  const user = await getUserByUsername(username);
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).send("Invalid username or password.");
  }

  const token = createToken({ id: user.id });
  res.send(token);
});

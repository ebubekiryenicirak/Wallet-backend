import { Hono } from "hono";
import type { AppEnv } from "../types/env";

const user = new Hono<AppEnv>();

user.get("/me", (c) => {
  const authUser = c.get("user");
  return c.json({ authUsera });
});

export default user;

import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { APIError } from "better-auth/api";
import { auth } from "../lib/auth";
import { issueJwt } from "../lib/jwt";
import { loginSchema } from "../schemas/auth";

const login = new Hono();

login.post("/", zValidator("json", loginSchema), async (c) => {
  const body = c.req.valid("json");

  try {
    const result = await auth.api.signInEmail({ body });

    if (!result.token) {
      return c.json({ error: "Invalid credentials" }, 401);
    }

    const jwt = await issueJwt(result.token);
    return c.json({ user: result.user, jwt });
  } catch (err) {
    if (err instanceof APIError) {
      return c.json({ error: err.body?.message ?? err.message }, err.statusCode as 400);
    }
    throw err;
  }
});

export default login;

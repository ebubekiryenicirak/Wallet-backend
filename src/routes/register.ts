import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { APIError } from "better-auth/api";
import { auth } from "../lib/auth";
import { issueJwt } from "../lib/jwt";
import { registerSchema } from "../schemas/auth";

const register = new Hono();

register.post("/", zValidator("json", registerSchema), async (c) => {
  const body = c.req.valid("json");

  try {
    const result = await auth.api.signUpEmail({ body });

    if (!result.token) {
      return c.json({ error: "Registration failed" }, 400);
    }

    const jwt = await issueJwt(result.token);
    return c.json({ user: result.user, jwt }, 201);
  } catch (err) {
    if (err instanceof APIError) {
      return c.json({ error: err.body?.message ?? err.message }, err.statusCode as 400);
    }
    throw err;
  }
});

export default register;

import { Hono } from "hono";
import { auth } from "../lib/auth";
import { requireAuth } from "../middlewares/auth";
import type { AppEnv } from "../types/env";
import register from "./register";
import login from "./login";
import user from "./user";

const api = new Hono<AppEnv>();

api.on(["GET", "POST"], "/auth/*", (c) => auth.handler(c.req.raw));

api.route("/register", register);
api.route("/login", login);

api.use("*", requireAuth);

api.route("/user", user);

export default api;

import { createMiddleware } from "hono/factory";
import { createRemoteJWKSet, jwtVerify } from "jose";
import type { AppEnv } from "../types/env";
import type { AuthUser } from "../lib/auth";

const baseURL = process.env.BETTER_AUTH_URL ?? "http://localhost:3000";
const JWKS = createRemoteJWKSet(new URL(`${baseURL}/api/auth/jwks`));

export const requireAuth = createMiddleware<AppEnv>(async (c, next) => {
  const header = c.req.header("Authorization");
  if (!header?.startsWith("Bearer ")) {
    return c.json({ error: "Unauthorized" }, 401);
  }

  const token = header.slice(7);

  try {
    const { payload } = await jwtVerify(token, JWKS);

    if (!payload.sub) {
      return c.json({ error: "Invalid token" }, 401);
    }

    c.set("user", {
      id: payload.sub,
      email: payload.email as string,
      name: payload.name as string,
      emailVerified: (payload.emailVerified as boolean) ?? false,
      image: (payload.image as string | null) ?? null,
      createdAt: new Date(payload.iat! * 1000),
      updatedAt: new Date(payload.iat! * 1000),
    } as AuthUser);

    await next();
  } catch {
    return c.json({ error: "Invalid or expired token" }, 401);
  }
});

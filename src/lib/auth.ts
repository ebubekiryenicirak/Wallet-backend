import { betterAuth } from "better-auth";
import { createAuthMiddleware } from "better-auth/api";
import { bearer, jwt } from "better-auth/plugins";
import { Pool } from "pg";

const baseURL = process.env.BETTER_AUTH_URL ?? "http://localhost:3000";

export const auth = betterAuth({
  baseURL,
  trustedOrigins: [baseURL],
  database: new Pool({ connectionString: process.env.DATABASE_URL }),
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
  },
  plugins: [bearer(), jwt()],
  hooks: {
    after: createAuthMiddleware(async (ctx) => {
      ctx.context.responseHeaders?.delete("set-cookie");
    }),
  },
});

export type Auth = typeof auth;
export type AuthUser = Auth["$Infer"]["Session"]["user"];

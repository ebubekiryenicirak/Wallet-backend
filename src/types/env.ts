import type { AuthUser } from "../lib/auth";

export type AppEnv = {
  Variables: {
    user: AuthUser;
  };
};

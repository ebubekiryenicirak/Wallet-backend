import { auth } from "./auth";

export async function issueJwt(sessionToken: string): Promise<string> {
  const headers = new Headers({ Authorization: `Bearer ${sessionToken}` });
  const { token } = await auth.api.getToken({ headers });
  return token;
}

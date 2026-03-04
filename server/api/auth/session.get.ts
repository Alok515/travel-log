import { auth } from "~~/lib/auth";

export default defineEventHandler(async (event) => {
  const raw = getRequestHeaders(event);

  const cleanHeaders = Object.fromEntries(
    Object.entries(raw).filter(([, v]) => v !== undefined),
  ) as Record<string, string>;

  const session = await auth.api.getSession({
    headers: new Headers(cleanHeaders),
  });

  return session;
});

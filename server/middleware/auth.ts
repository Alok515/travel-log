import { auth } from "~~/lib/auth";

export default defineEventHandler(async (event) => {
  const session = await auth.api.getSession({
    headers: event.headers,
  });
  event.context.user = session?.user;
  if (!event.path.includes("/") && !event.path.includes("sign-out")) {
    if (!session) {
      await sendRedirect(event, "/", 320);
    }
  }
});

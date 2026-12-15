export const SHARED_CLIENT_KEY = "shared";

export function clientKey(headers: Pick<Headers, "get">, trustProxy: boolean): string {
  if (!trustProxy) return SHARED_CLIENT_KEY;
  const hops = headers.get("x-forwarded-for")?.split(",").map((hop) => hop.trim()).filter(Boolean);
  return hops?.at(-1) ?? SHARED_CLIENT_KEY;
}

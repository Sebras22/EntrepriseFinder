import { describe, expect, it } from "vitest";
import { SHARED_CLIENT_KEY, clientKey } from "@/lib/server/clientKey";

const headers = (value?: string) => new Headers(value ? { "x-forwarded-for": value } : {});

describe("clientKey", () => {
  it("ignore l'en-tête forwardé sans proxy de confiance", () => {
    expect(clientKey(headers("1.2.3.4"), false)).toBe(SHARED_CLIENT_KEY);
  });

  it("prend le dernier saut ajouté par le proxy", () => {
    expect(clientKey(headers("6.6.6.6, 1.2.3.4"), true)).toBe("1.2.3.4");
  });

  it("retombe sur la clé partagée sans en-tête", () => {
    expect(clientKey(headers(), true)).toBe(SHARED_CLIENT_KEY);
  });
});

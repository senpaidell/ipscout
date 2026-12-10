import { describe, it, expect, vi, afterEach } from "vitest";
import { fetchFromBackend } from "./ipApi.js";

// Fake reply
function mockReply(jsonData) {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ json: async () => jsonData }));
}

// Backend API tests
describe("fetchFromBackend", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("returns the JSON data", async () => {
    mockReply({ ip: "8.8.8.8", city: "Mountain View" });
    expect((await fetchFromBackend("/api/ip")).city).toBe("Mountain View");
  });

  it("shows the server's error message", async () => {
    mockReply({ error: "Daily API limit reached. Try again later." });
    await expect(fetchFromBackend("/api/ip")).rejects.toThrow("Daily API limit");
  });

  it("explains when the server is not running", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    await expect(fetchFromBackend("/api/ip")).rejects.toThrow("py server.py");
  });
});

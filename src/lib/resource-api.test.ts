/**
 * resource-api.test.ts
 *
 * Tests resource requests with mocked fetch responses
 *
 * Author: Carter & Adrien
 * Date created: 8 December 2026
 */
import {
  fetchResources,
  type ResourcesResult,
  type Resource,
} from "./resource-api";

const originalFetch = global.fetch;

// Replaces fetch with one that answers with a made-up response.
function mockFetch(status: number, json: () => Promise<unknown>) {
  global.fetch = jest.fn().mockResolvedValue({
    ok: status >= 200 && status < 300,
    status,
    json,
  }) as unknown as typeof fetch;
}

afterEach(() => {
  global.fetch = originalFetch;
});

it("returns the resource for a 200 response", async () => {
    const resources : Resource[] = [
      {
        id: "handbook",
        title: "Volunteer Handbook",
        fileUrl: "/documents/handbook.pdf",
      },
    ];
    mockFetch(200, async () => ({ resources }));

    const expected: ResourcesResult = { ok: true, resources };
    expect(await fetchResources()).toEqual(expected);
    expect(global.fetch).toHaveBeenCalledWith("/api/resources");
});

  it("returns the default message for a 500 response", async () => {
    mockFetch(500, async () => ({}));

    expect(await fetchResources()).toEqual({
      ok: false,
      message: "Unable to load resources.",
    });
  });

  it("does not throw when fetch fails", async () => {
    global.fetch = jest
      .fn()
      .mockRejectedValue(new Error("network down")) as unknown as typeof fetch;
    expect(await fetchResources()).toEqual({
      ok: false,
      message: "Unable to load resources.",
    });
  });

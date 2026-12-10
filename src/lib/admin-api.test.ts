/**
 * admin-api.test.ts
 *
 * tests admin-api.ts
 *
 * Author: Abby, Alex, Carter, Jeremiah, Elijah
 * Date Created: 11/06/26
 */
import {
  decideApplicant,
  fetchApplicants,
  fetchApplicantDetail,
  fetchAdminVolunteer,
  fetchVolunteers,
} from "./admin-api";

const originalFetch = global.fetch;

// Replaces fetch with one that answers with a made-up response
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

describe("decideApplicant", () => {
  it("posts to the approve endpoint", async () => {
    mockFetch(200, async () => ({ applicant: { id: "a1" } }));
    expect(await decideApplicant("a1", "approve")).toEqual({ ok: true });
    expect(global.fetch).toHaveBeenCalledWith(
      "/api/applicants/a1/approve",
      expect.objectContaining({ method: "POST" }),
    );
  });

  it("posts to the reject endpoint", async () => {
    mockFetch(200, async () => ({ applicant: { id: "a1" } }));
    expect(await decideApplicant("a1", "reject")).toEqual({ ok: true });
    expect(global.fetch).toHaveBeenCalledWith(
      "/api/applicants/a1/reject",
      expect.objectContaining({ method: "POST" }),
    );
  });

  it("encodes the id in the address", async () => {
    mockFetch(200, async () => ({}));
    await decideApplicant("a/b", "approve");
    expect(global.fetch).toHaveBeenCalledWith(
      "/api/applicants/a%2Fb/approve",
      expect.anything(),
    );
  });

  it("returns the server's message on an error", async () => {
    mockFetch(409, async () => ({}));
    expect(await decideApplicant("a1", "approve")).toEqual({
      ok: false,
      message: expect.stringMatching("sometthing went wrong"),
    });
  });

  it("returns a message for a 403 with no body message", async () => {
    mockFetch(403, async () => ({}));
    expect(await decideApplicant("a1", "approve")).toEqual({
      ok: false,
      message: expect.stringMatching(/\S/),
    });
  });

  it("returns a message when the body isn't JSON", async () => {
    mockFetch(500, async () => {
      throw new Error("not json");
    });
    expect(await decideApplicant("a1", "reject")).toEqual({
      ok: false,
      message: expect.stringMatching(/\S/),
    });
  });

  it("doesn't throw when fetch fails", async () => {
    global.fetch = jest
      .fn()
      .mockRejectedValue(new Error("offline")) as unknown as typeof fetch;
    expect(await decideApplicant("a1", "reject")).toEqual({
      ok: false,
      message: expect.stringMatching(/\S/),
    });
  });

  describe("fetchApplicantDetail", () => {
    it("returns the applicant on a 200 response", async () => {
      const applicant = { id: "a1", firstName: "Alex" };
      mockFetch(200, async () => ({ applicant }));

      expect(await fetchApplicantDetail("a1")).toEqual({
        ok: true,
        applicant,
      });
    });
    it("returns notFound true for 404", async () => {
      mockFetch(404, async () => ({ error: "Applicant not found" }));

      expect(await fetchApplicantDetail("a1")).toEqual({
        ok: false,
        message: "Applicant not found",
        notFound: true,
      });
    });
  });

  it("returns an error for a 403 response", async () => {
    mockFetch(403, async () => ({ error: "Forbidden" }));
    expect(await fetchApplicantDetail("a1")).toEqual({
      ok: false,
      message: "Forbidden",
      notFound: false,
    });
  });
  it("doesn't throw when fetch fails", async () => {
    global.fetch = jest
      .fn()
      .mockRejectedValue(new Error("offline")) as unknown as typeof fetch;

    expect(await fetchApplicantDetail("a1")).toEqual({
      ok: false,
      message: expect.stringMatching(/\S/),
      notFound: false,
    });
  });
});

describe("fetchApplicants", () => {
  const applicants = [
    {
      id: "a1",
      firstName: "Test",
      lastName: "One",
      email: "one@example.com",
      status: "SUBMITTED",
    },
  ];

  it("returns applicants from the API response on a 200", async () => {
    mockFetch(200, async () => ({ applicants }));
    expect(await fetchApplicants()).toEqual({ ok: true, applicants });
    expect(global.fetch).toHaveBeenCalledWith("/api/applicants");
  });

  it("returns an error when the successful response has no applicants array", async () => {
    mockFetch(200, async () => ({ applicants: {} }));
    expect(await fetchApplicants()).toEqual({
      ok: false,
      message: "Invalid applicants response.",
    });
  });

  it("returns server error message on 403", async () => {
    mockFetch(403, async () => ({ error: "Forbidden" }));
    expect(await fetchApplicants()).toEqual({
      ok: false,
      message: "Forbidden",
    });
  });

  it("returns a general message on 500 with no error text", async () => {
    mockFetch(500, async () => ({}));
    expect(await fetchApplicants()).toEqual({
      ok: false,
      message: "Something went wrong",
    });
  });

  it("returns a message when the body isn't JSON", async () => {
    mockFetch(200, async () => {
      throw new Error("not json");
    });
    expect(await fetchApplicants()).toEqual({
      ok: false,
      message: "Could not load applicants.",
    });
  });

  it("doesn't throw when fetch fails", async () => {
    global.fetch = jest
      .fn()
      .mockRejectedValue(new Error("offline")) as unknown as typeof fetch;
    expect(await fetchApplicants()).toEqual({
      ok: false,
      message: "Could not load applicants.",
    });
  });
});

describe("fetchAdminVolunteer", () => {
  const volunteer = {
    id: "v1",
    firstName: "Test",
    lastName: "Volunteer",
  };

  const hourLogs = [
    {
      id: "h1",
      minutes: 120,
    },
  ];

  it("returns the volunteer and hour history on a 200 response", async () => {
    mockFetch(200, async () => ({
      volunteer,
      hourLogs,
      totalMinutes: 120,
      monthMinutes: null,
    }));

    expect(await fetchAdminVolunteer("v1")).toEqual({
      ok: true,
      volunteer,
      hourLogs,
      totalMinutes: 120,
      monthMinutes: null,
    });

    expect(global.fetch).toHaveBeenCalledWith(
      "/api/admin/volunteers/v1",
      expect.objectContaining({ method: "GET" }),
    );
  });

  it("returns notFound true for a 404 response", async () => {
    mockFetch(404, async () => ({ error: "Volunteer not found" }));

    expect(await fetchAdminVolunteer("v1")).toEqual({
      ok: false,
      message: "Volunteer not found",
      notFound: true,
    });
  });

  it("returns an error for a 500 response", async () => {
    mockFetch(500, async () => ({}));

    expect(await fetchAdminVolunteer("v1")).toEqual({
      ok: false,
      message: "Unable to load volunteer.",
      notFound: false,
    });
  });

  it("doesn't throw when fetch fails", async () => {
    global.fetch = jest
      .fn()
      .mockRejectedValue(new Error("offline")) as unknown as typeof fetch;

    expect(await fetchAdminVolunteer("v1")).toEqual({
      ok: false,
      message: "Unable to load volunteer.",
      notFound: false,
    });
  });
});

describe("fetchVolunteers", () => {
  const volunteers = [
    {
      id: "v1",
      firstName: "Jane",
      lastName: "Doe",
      email: "jane@example.com",
      cellPhone: "555-123-4567",
      status: "ACTIVE",
      positions: [{ id: "p1", name: "Stocking" }],
      totalMinutes: 120,
    },
  ];

  it("returns volunteers and calls the correct endpoint", async () => {
    mockFetch(200, async () => ({ volunteers }));

    expect(await fetchVolunteers()).toEqual({ ok: true, volunteers });
    expect(global.fetch).toHaveBeenCalledWith("/api/admin/volunteers");
  });

  it("accepts an empty volunteers array", async () => {
    mockFetch(200, async () => ({ volunteers: [] }));

    expect(await fetchVolunteers()).toEqual({ ok: true, volunteers: [] });
  });

  it.each([
    { body: null },
    { body: "invalid" },
    { body: {} },
    { body: { volunteers: null } },
    { body: { volunteers: {} } },
  ])("rejects an invalid successful response: $body", async ({ body }) => {
    mockFetch(200, async () => body);

    expect(await fetchVolunteers()).toEqual({
      ok: false,
      message: "Invalid volunteers response.",
    });
  });

  it("returns the server's error message", async () => {
    mockFetch(403, async () => ({ error: "Forbidden" }));

    expect(await fetchVolunteers()).toEqual({
      ok: false,
      message: "Forbidden",
    });
  });

  it("returns a fallback when the server provides no error message", async () => {
    mockFetch(500, async () => ({}));

    expect(await fetchVolunteers()).toEqual({
      ok: false,
      message: "Something went wrong.",
    });
  });

  it("handles a response that is not valid JSON", async () => {
    mockFetch(200, async () => {
      throw new Error("Invalid JSON");
    });

    await expect(fetchVolunteers()).resolves.toEqual({
      ok: false,
      message: "Could not load volunteers.",
    });
  });

  it("handles a network failure without throwing", async () => {
    global.fetch = jest
      .fn()
      .mockRejectedValue(new Error("offline")) as unknown as typeof fetch;

    await expect(fetchVolunteers()).resolves.toEqual({
      ok: false,
      message: "Could not load volunteers.",
    });
  });
});

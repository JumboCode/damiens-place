/**
 * volunteer-api.test.ts
 *
 * Tests volunteer profile requests and logout with mocked fetch responses
 *
 * Author: William
 * Date created: 15 November 2026
 */
import { describe } from "node:test";
import {
  fetchVolunteer,
  logoutVolunteer,
  logHours,
  editHourLog,
  type LogHoursInput,
  type Volunteer,
  fetchHourHistory,
} from "./volunteer-api";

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

describe("fetchVolunteer", () => {
  it("returns the volunteer for a 200 response", async () => {
    const volunteer: Volunteer = {
      id: "v1",
      status: "ACTIVE",
      firstName: "Sam",
      lastName: "Taylor",
      email: "sam@example.com",
      cellPhone: "5551234567",
      homePhone: null,
      photoUrl: null,
      photoConsent: true,
      emergencyContactName: "Alex Taylor",
      emergencyContactPhone: "5559876543",
      emergencyContactRelationship: "Sibling",
      positions: [{ id: "p1", name: "Food distribution" }],
      totalMinutes: 90,
    };
    mockFetch(200, async () => ({ volunteer }));

    expect(await fetchVolunteer("v1")).toEqual({ ok: true, volunteer });
    expect(global.fetch).toHaveBeenCalledWith(
      "/api/volunteers/v1",
      expect.objectContaining({ method: "GET" }),
    );
  });

  it("encodes the id in the address", async () => {
    mockFetch(404, async () => ({ error: "Volunteer not found" }));
    await fetchVolunteer("a/b?c#d");

    expect(global.fetch).toHaveBeenCalledWith(
      "/api/volunteers/a%2Fb%3Fc%23d",
      expect.anything(),
    );
  });

  it("returns notFound true and the server's message for a 404", async () => {
    mockFetch(404, async () => ({ error: "Volunteer not found" }));

    expect(await fetchVolunteer("v1")).toEqual({
      ok: false,
      message: "Volunteer not found",
      notFound: true,
    });
  });

  it("returns notFound false and the server's message for a 500", async () => {
    mockFetch(500, async () => ({ error: "Internal server error" }));

    expect(await fetchVolunteer("v1")).toEqual({
      ok: false,
      message: "Internal server error",
      notFound: false,
    });
  });

  it("returns a fallback message when an error has no message", async () => {
    mockFetch(500, async () => ({}));

    expect(await fetchVolunteer("v1")).toEqual({
      ok: false,
      message: expect.stringMatching(/\S/),
      notFound: false,
    });
  });

  it.each([200, 404, 500])(
    "returns a failure when a %i response isn't JSON",
    async (status) => {
      mockFetch(status, async () => {
        throw new Error("not json");
      });

      expect(await fetchVolunteer("v1")).toEqual({
        ok: false,
        message: expect.stringMatching(/\S/),
        notFound: status === 404,
      });
    },
  );

  it("doesn't throw when fetch fails", async () => {
    global.fetch = jest
      .fn()
      .mockRejectedValue(new Error("offline")) as unknown as typeof fetch;

    expect(await fetchVolunteer("v1")).toEqual({
      ok: false,
      message: expect.stringMatching(/\S/),
      notFound: false,
    });
  });
});

describe("logoutVolunteer", () => {
  it.each([200, 204])(
    "posts to logout and returns true for a %i",
    async (status) => {
      // Logout succeeds even if the response has no JSON body.
      const json = jest.fn().mockRejectedValue(new Error("no body"));
      mockFetch(status, json);

      expect(await logoutVolunteer()).toBe(true);
      expect(global.fetch).toHaveBeenCalledWith(
        "/api/auth/volunteer/logout",
        expect.objectContaining({ method: "POST" }),
      );
      expect(json).not.toHaveBeenCalled();
    },
  );

  it.each([401, 500])("returns false for a %i response", async (status) => {
    mockFetch(status, async () => ({ error: "Logout failed" }));

    expect(await logoutVolunteer()).toBe(false);
  });

  it("returns false without throwing when fetch fails", async () => {
    global.fetch = jest
      .fn()
      .mockRejectedValue(new Error("offline")) as unknown as typeof fetch;

    expect(await logoutVolunteer()).toBe(false);
  });
});

describe("logHours", () => {
  const input: LogHoursInput = {
    date: "2026-11-20",
    startTime: "09:00",
    endTime: "12:30",
    positionId: "p1",
    notes: "",
  };

  it("returns ok for 201 and posts the entry with empty notes as null", async () => {
    mockFetch(201, async () => ({ hourLog: { id: "h1" } }));
    expect(await logHours("v1", input)).toEqual({ ok: true });
    expect(global.fetch).toHaveBeenCalledWith(
      "/api/volunteers/v1/hour-logs",
      expect.objectContaining({
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...input, notes: null }),
      }),
    );
  });

  it("returns a message for a 400 error", async () => {
    mockFetch(400, async () => ({ error: "Request body must be valid JSON" }));
    expect(await logHours("v1", input)).toEqual({
      ok: false,
      message: "Request body must be valid JSON",
    });
  });

  it("returns a message for a 500 error", async () => {
    mockFetch(500, async () => ({ error: "Could not log hours." }));
    expect(await logHours("v1", input)).toEqual({
      ok: false,
      message: "Could not log hours.",
    });
  });

  it("returns a message for a failed fetch", async () => {
    global.fetch = jest.fn().mockRejectedValue(new Error("500 msg"));
    expect(await logHours("v1", input)).toEqual({
      ok: false,
      message: "Could not log hours.",
    });
  });
});

describe("fetchHourHistory", () => {
  it("returns the hour history for a valid volunteer and month", async () => {
    mockFetch(200, async () => ({
      hourLogs: [
        {
          ok: true,
          id: "log1",
          date: "2023-10-01",
          minutes: 60,
          position: { id: "pos1", name: "Position 1" },
          notes: null,
        },
      ],
      totalMinutes: 60,
      monthMinutes: 60,
    }));

    expect(await fetchHourHistory("v1", "2023-10")).toEqual({
      ok: true,
      hourLogs: [
        {
          ok: true,
          id: "log1",
          date: "2023-10-01",
          minutes: 60,
          position: { id: "pos1", name: "Position 1" },
          notes: null,
        },
      ],
      totalMinutes: 60,
      monthMinutes: 60,
    });
  });

  it("fetches hour history without a month when there's no month", async () => {
    const history = {
      hourLogs: [],
      totalMinutes: 0,
      monthMinutes: 0,
    };
    mockFetch(200, async () => history);

    expect(await fetchHourHistory("v1")).toEqual({ ok: true, ...history });

    expect(global.fetch).toHaveBeenCalledWith(
      "/api/volunteers/v1/hour-history",
      { method: "GET" },
    );
  });

  it("returns a failure when the API returns an error", async () => {
    mockFetch(500, async () => ({ error: "Internal server error" }));

    expect(await fetchHourHistory("v1", "2023-10")).toEqual({
      ok: false,
      message: "Internal server error",
      notFound: false,
    });
  });

  it("returns a failure when the API returns a 400", async () => {
    mockFetch(400, async () => ({ error: "Invalid month" }));

    expect(await fetchHourHistory("v1", "2023-10")).toEqual({
      ok: false,
      message: "Invalid month",
      notFound: false,
    });
  });

  it("returns a failure when the API returns a 404", async () => {
    mockFetch(404, async () => ({ error: "Not found" }));

    expect(await fetchHourHistory("v1", "2023-10")).toEqual({
      ok: false,
      message: "Not found",
      notFound: true,
    });
  });

  it("returns a failure without throwing when fetch fails", async () => {
    global.fetch = jest
      .fn()
      .mockRejectedValue(new Error("offline")) as unknown as typeof fetch;

    expect(await fetchHourHistory("v1", "2023-10")).toEqual({
      ok: false,
      message: "Unable to load hour history.",
      notFound: false,
    });
  });
});

describe("editHourLog", () => {
  const input = {
    date: "2099-01-01",
    startTime: "18:00",
    endTime: "20:00",
    positionId: "pos1",
    notes: "",
  };

  it("PATCH successfully returns a 200", async () => {
    mockFetch(200, async () => ({ hourLog: { id: "log1" } }));

    expect(await editHourLog("v1", "log1", input)).toEqual({ ok: true });

    expect(global.fetch).toHaveBeenCalledWith(
      "/api/volunteers/v1/hour-logs/log1",
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...input, notes: null }),
      },
    );
  });

  it("PATCH returns a 400 upon an unsuccessful call", async () => {
    mockFetch(400, async () => ({ error: "Could not update hours." }));

    expect(await editHourLog("v1", "log1", input)).toEqual({
      ok: false,
      message: "Could not update hours.",
    });
  });

  it("PATCH returns a 404 upon page not found", async () => {
    mockFetch(404, async () => ({ error: "Could not access page." }));

    expect(await editHourLog("v1", "log1", input)).toEqual({
      ok: false,
      message: "Could not access page.",
    });
  });

  it("PATCH returns a 500 upon internal server error", async () => {
    mockFetch(500, async () => ({ error: "Could not update hours." }));

    expect(await editHourLog("v1", "log1", input)).toEqual({
      ok: false,
      message: "Could not update hours.",
    });
  });

  it("returns a failure without throwing when fetch fails", async () => {
    global.fetch = jest
      .fn()
      .mockRejectedValue(new Error("offline")) as unknown as typeof fetch;

    expect(await editHourLog("v1", "log1", input)).toEqual({
      ok: false,
      message: "Could not update hours.",
    });
  });
});

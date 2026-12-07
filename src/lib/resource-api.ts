/**
 * resource-api.ts
 *
 * Fetches the pantry's resources (handbook, forms, checklists)
 *
 * Author: Adrien and Carter
 * Date created: December 7, 2026
 */


export type Resource = {
  id: string;
  title: string;
  fileUrl: string;
};

export type ResourcesResult =
  | { ok: true; resources: Resource[] }
  | { ok: false; message: string };

/**
 * fetchResources
 *
 * GETs every resource, in the order the API returns them (sorted by title).
 * Never throws.
 *
 * @returns ok: true and the resources if the request succeeds
 * @returns ok: false and a message to display if the request fails, including
 *          fetch and json parsing failures
 */
export async function fetchResources(): Promise<ResourcesResult> {
  try {
    const response = await fetch("/api/resources");
    const data = await response.json();

    if (response.ok) {
      return { ok: true, resources: data.resources };
    }

    return {
      ok: false,
      message:
        typeof data?.error === "string"
          ? data.error
          : "Unable to load resources.",
    };
  } catch {
    return { ok: false, message: "Unable to load resources." };
  }
}
/**
 * ResourcesList.tsx
 *
 * Read-only list of the pantry's documents (handbook, forms, checklists) for
 * the Resources tab of the volunteer dashboard.
 *
 * Author: Adrien and Carter
 * Date Created: 12/6/2026
 */
"use client";

import { useEffect, useState } from "react";
import CommonFileViewer from "@/components/common/CommonFileViewer";
import { fetchResources, type Resource } from "@/lib/resource-api";
import { useFileSize } from "@/lib/use-file-size";

/**
 * ResourceItem
 *
 * Looks up one resource's file size and shows the resource as a card.
 *
 * @param resource - The resource to show.
 * @returns A file card that opens the resource in a new tab.
 */
function ResourceItem({ resource }: { resource: Resource }) {
  const fileSize = useFileSize(resource.fileUrl);

  return (
    <CommonFileViewer
      url={resource.fileUrl}
      href={resource.fileUrl}
      fileName={resource.title}
      fileSize={fileSize}
    />
  );
}

/**
 * ResourcesList
 *
 * Loads all resources once, then shows a card for each in the order the API
 * returns them (sorted by title).
 *
 * @returns The resources section, with loading, error, and empty states.
 */
export default function ResourcesList() {
  const [resources, setResources] = useState<Resource[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadResources() {
      const result = await fetchResources();
      if (cancelled) return;

      if (result.ok) {
        setResources(result.resources);
      } else {
        setError(result.message);
      }
    }

    void loadResources();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section>
      <h1>Resources</h1>

      {error ? (
        <p className="py-8 text-center text-error-msg">{error}</p>
      ) : resources === null ? (
        <p className="py-8 text-center text-muted-foreground">Loading...</p>
      ) : resources.length === 0 ? (
        <p className="py-8 text-center text-muted-foreground">
          No resources found
        </p>
      ) : (
        <ul className="mt-4">
          {resources.map((resource) => (
            <li key={resource.id}>
              <ResourceItem resource={resource} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

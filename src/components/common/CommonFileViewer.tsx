/**
 * CommonFileViewer.tsx
 *
 * Common file viewer card to be used across the application. Shows a PDF
 * symbol, the file's name, and an optional file size. Clicking the eye icon
 * opens the file in a new tab. If an href is given, the whole card is a link to
 * it instead, with a "view" arrow in place of the eye icon.
 *
 * Author: Natalie Phua
 * Date Created: 11/19/2026
 */

import Image from "next/image";
import { Eye } from "lucide-react";
import PdfSymbol from "@/assets/icons/pdf-symbol.svg";
import Vector from "@/assets/icons/Vector.svg";

type CommonFileViewerProps = {
  url: string;
  fileName?: string;
  fileSize?: string;
  // Hide the eye icon for viewers who aren't allowed to open the file
  canOpen?: boolean;
  // Public link to the file. Makes the whole card a link, replacing the eye icon
  href?: string;
};

/**
 * Pulls the file name out of an upload url.
 *
 * @param url - The url of the uploaded file.
 * @returns The decoded file name, or the whole url if it can't be parsed.
 */
export function fileNameFromUrl(url: string): string {
  try {
    const lastSegment = new URL(url).pathname.split("/").pop() ?? "";
    return decodeURIComponent(lastSegment) || url;
  } catch {
    return url;
  }
}

/**
 * CommonFileViewer
 *
 * @param url - The file's url, opened in a new tab by the eye icon.
 * @param fileName - Name to display, defaults to the name found in the url.
 * @param fileSize - Optional size label shown under the name.
 * @param canOpen - Whether to show the eye icon, defaults to true.
 *                  Has no effect when href is given.
 * @param href - Optional public link. Makes the whole card open it in a new tab.
 * @returns A bordered card showing the file with a view button, or a bordered
 *          card that is itself a link if href is given.
 */
export default function CommonFileViewer({
  url,
  fileName,
  fileSize,
  canOpen = true,
  href,
}: CommonFileViewerProps) {
  const name = fileName ?? fileNameFromUrl(url);

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-2 flex w-full items-center gap-2 rounded-lg border border-dashboard-frame bg-white px-4 py-4 transition-colors duration-200 hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
      >
        <Image src={PdfSymbol} alt="" className="h-12 shrink-0" />
        <div className="flex min-w-0 flex-1 flex-col">
          <p className="text-lg font-medium wrap-anywhere sm:truncate">
            {name}
          </p>
          {fileSize && <p className="text-sm text-gray-500">{fileSize}</p>}
        </div>
        {/* Appears on hover or focus. Always shown on touch screens, which can't hover */}
        <span className="flex shrink-0 items-center gap-2 text-muted-foreground transition-opacity duration-200 [@media(hover:hover)]:not-group-hover:not-group-focus-visible:opacity-0">
          view
          <Image src={Vector} alt="" className="h-4 w-4" />
        </span>
      </a>
    );
  }

  return (
    <div className="flex w-full items-center gap-2 mt-2 rounded-lg border border-dashboard-frame bg-white px-4 py-4">
      <Image src={PdfSymbol} alt="" className="h-12 shrink-0" />
      <div className="flex min-w-0 flex-1 flex-col">
        <p className="truncate text-lg font-medium"> {name} </p>
        {fileSize && <p className="text-sm text-gray-500">{fileSize}</p>}
      </div>
      {canOpen && (
        <a
          href={`/api/uploads/file-view?url=${encodeURIComponent(url)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${name}`}
          className="shrink-0 text-gray-500 transition-colors duration-200 hover:text-black"
        >
          <Eye size={20} />
        </a>
      )}
    </div>
  );
}

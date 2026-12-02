/**
 * route.ts
 *
 * Defines the GET and POST api endpoints for the pantry's resources
 * (handbook, forms, checklists).
 *
 * Authors: Adrien Tabor & Cartier
 * Date Created: 12/1/2026
 */

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import { validateResourceFields } from "@/lib/resource";

/**
 * GET()
 *
 * Lists every resource in the prisma DB, sorted by title.
 *
 * Auth: public
 * Params: none
 * Returns: 200 { resources }, each with id, title, and fileUrl
 * Errors: none
 */
export async function GET() {
  const resources = await prisma.resource.findMany({
    orderBy: { title: "asc" },
  });
  return NextResponse.json({ resources }, { status: 200 });
}

/**
 * POST()
 *
 * Adds one resource to the prisma DB. fileUrl is stored as the text given;
 * no file is uploaded here.
 *
 * Auth: admin
 * Params: none
 * Body: title and fileUrl (both required, non-empty strings once trimmed)
 * Returns: 201 { resource }, the new resource with trimmed values
 * Errors:
 *   400 body isn't valid JSON, or a field is missing, invalid, or unknown
 *   401 not signed in
 *   403 signed in but not an admin
 *   500 anything unexpected
 */
export async function POST(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Request body must be valid JSON" },
      { status: 400 },
    );
  }

  const result = validateResourceFields(body, true);
  if ("error" in result) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  try {
    const resource = await prisma.resource.create({
      data: { title: result.data.title, fileUrl: result.data.fileUrl },
    });
    return NextResponse.json({ resource }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

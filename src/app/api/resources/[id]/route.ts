/**
 * route.ts
 *
 * Defines the GET, PATCH, and DELETE api endpoints for the pantry's resources
 * (handbook, forms, checklists).
 *
 * Authors: Adrien Tabor & Cartier
 * Date Created: 12/2/2026
 */

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import { validateResourceFields } from "@/lib/resource";
import { PROTECTED_RESOURCE_IDS } from "@/lib/resource";

type RouteContext = { params: Promise<{ id: string }> };

/**
 * GET()
 *
 * Returns the resource at a given id.
 *
 * Auth: public
 * Params: an id to find which resource to GET
 * Returns: 200 { resource }, with id, title, and fileUrl
 * Errors:
 *  404 - resource does not exist
 */
export async function GET(_request: Request, { params }: RouteContext) {
  const { id } = await params;
  const resource = await prisma.resource.findUnique({ where: { id } });
  if (!resource) {
    return NextResponse.json(
      { error: "Desired resource does not exist" },
      { status: 404 },
    );
  }
  return NextResponse.json({ resource }, { status: 200 });
}

/**
 * PATCH()
 *
 * Edits resource at a given id.
 *
 * Auth: admin
 * Params: an id to find which resource to PATCH
 * Returns: an error or the updated, trimmed body
 * Errors:
 *  400 - body is not a valid JSON
 *      - fields are invalid
 *  404 - resource does not exist
 */
export async function PATCH(request: Request, { params }: RouteContext) {
  const denied = await requireAdmin();
  if (denied) return denied;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Body must be a valid JSON" },
      { status: 400 },
    );
  }

  const result = validateResourceFields(body, true);
  if ("error" in result) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  const { id } = await params;
  try {
    const resource = await prisma.resource.update({
      where: { id },
      data: { title: result.data.title, fileUrl: result.data.fileUrl },
    });
    return NextResponse.json({ resource }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Desired resource does not exist" },
      { status: 404 },
    );
  }
}

/**
 * DELETE()
 *
 * Deletes resource at a given id.
 *
 * Auth: admin
 * Params: an id to find what data to DELETE
 * Returns: an empty body
 * Errors:
 *  409 - id in PROTECTED_RESOURCE_IDS
 *  404 - resource does not exist
 */
export async function DELETE(_request: Request, { params }: RouteContext) {
  //admin check first
  const denied = await requireAdmin();
  if (denied) return denied;

  //409 if the id is in PROTECTED_RESOURCE_IDS
  const { id } = await params;
  if (PROTECTED_RESOURCE_IDS.includes(id)) {
    return NextResponse.json(
      { error: "id can not be in PROTECTED_RESOURCE_IDS" },
      { status: 409 },
    );
  }

  //delete the resource (404 if it doesn't exist), and return 204 with no body
  try {
    await prisma.resource.delete({
      where: { id: id },
    });
    return new NextResponse(null, { status: 204 });
  } catch {
    return NextResponse.json(
      { error: "resource does not exist" },
      { status: 404 },
    );
  }
  // TODO(natalie): delete the file from blob storage too (BE-resources-api)
}

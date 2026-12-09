/**
 * page.tsx
 *
 * Admin volunteer detail page.
 *
 * Author: Elijah
 * Date Created: 12/08/2026
 */

import AdminVolunteerView from "@/components/admin/AdminVolunteerView";
import { requireAdminPage } from "@/lib/admin-auth";

/**
 * AdminVolunteerPage
 *
 * Requires admin authentication and renders the volunteer detail view.
 *
 * @param params - The route parameters containing the volunteer's ID
 * @returns admin volunteer detail page
 */
export default async function AdminVolunteerPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdminPage();

  const { id } = await params;
  return <AdminVolunteerView volunteerId={id} />;
}

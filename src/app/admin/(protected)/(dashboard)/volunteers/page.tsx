/**
 * page.tsx
 *
 * Placeholder page for volunteers section of admin dashboard.
 *
 * Author: Carter and Jeremiah
 * Date Created: 11/08/26
 *
 * edited by William and Alex on 7 December 2026
 */

import VolunteersTable from "@/components/admin/VolunteersTable";
import { requireAdminPage } from "@/lib/admin-auth";

export default async function AdminVolunteersPage() {
  await requireAdminPage();

  return <VolunteersTable />;
}

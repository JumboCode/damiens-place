/**
 * layout.tsx
 *
 * configure layout of successful admin sign in page to match figma
 *
 * created on 15 October 2026
 *
 * by William Balz, Nirvaan Govind, Jeremiah, Abby
 */

import { requireAdminPage } from "@/lib/admin-auth";
import { ClerkProvider, SignOutButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";

import logo1 from "@/assets/images/logo1.png";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAdminPage();

  return (
    <ClerkProvider>
      <div>
        <div className="flex w-full items-center justify-between gap-3 bg-primary px-3 py-3 sm:px-4">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <Link href="/" className="flex items-center gap-2 sm:gap-3">
              <Image
                src={logo1}
                alt="Damien's Food Pantry logo"
                className="h-8 w-8 shrink-0 object-contain"
              />
              <span className="whitespace-nowrap text-sm font-semibold text-white sm:text-base">
                Damien’s Food Pantry
              </span>
            </Link>
          </div>

          <SignOutButton redirectUrl="/admin/sign-in">
            <button
              type="button"
              className="inline-flex font-medium shrink-0 cursor-pointer items-center justify-center rounded-[9999px] border-none bg-background px-4 py-1.5 text-xs leading-5 whitespace-nowrap sm:text-sm"
            >
              Log out
            </button>
          </SignOutButton>
        </div>
        <main>{children}</main>
      </div>
    </ClerkProvider>
  );
}

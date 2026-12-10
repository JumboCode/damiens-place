/**
 * NavBar.tsx
 *
 * Top navigation bar showing the Damien's Place logo.
 * Rendered in the root layout.
 *
 * Author: Natalie Phua, Jeremiah, Abby
 * Date Created: 11/4/26
 */

"use client";

import Image from "next/image";
import logo1 from "@/assets/images/logo1.png";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { LogOut } from "lucide-react";

export default function NavBar() {
  const pathname = usePathname();
  if (
    pathname.startsWith("/volunteer/") ||
    (pathname.startsWith("/admin/") &&
      pathname !== "/admin/sign-in" &&
      pathname !== "/admin/unauthorized")
  ) {
    return null;
  }

  return (
    <nav className="flex w-full items-center justify-between gap-3 bg-primary px-3 py-3 sm:px-4">
      <Link href="/" className="flex min-w-0 items-center gap-2 sm:gap-3">
        <Image
          src={logo1}
          alt="Damien's Food Pantry logo"
          className="h-8 w-8 shrink-0 object-contain"
        />
        <span className="whitespace-nowrap text-sm font-semibold text-white sm:text-base">
          Damien’s Food Pantry
        </span>
      </Link>

      <a
        href="https://damiensfoodpantry.org/"
        target="_blank"
        rel="noopener noreferrer"
        className="flex shrink-0 items-center gap-1 text-white hover:opacity-80 sm:gap-2"
      >
        <span className="text-xs font-medium text-white sm:text-sm">
          visit our website
        </span>
        <LogOut className="h-4 w-4" aria-hidden="true" />
      </a>
    </nav>
  );
}

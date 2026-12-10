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
  if (pathname.startsWith("/volunteer/") || pathname.startsWith("/admin/"))
    return null;

  return (
    <nav className="mb-6 w-full items-center justify-between flex px-4 py-3 bg-primary md:mb-10">
      <Link href="/" className="flex items-center gap-3">
        <Image
          src={logo1}
          alt="Damien's Food Pantry logo"
          className="h-8 w-8 object-contain"
        />
        <span className="text-base font-semibold text-white">
          Damien’s Food Pantry
        </span>
      </Link>

      <a
        href="https://damiensfoodpantry.org/"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 text-white hover:opacity-80"
      >
        <span className="text-white text-sm font-medium">
          visit our website
        </span>
        <LogOut className="h-4 w-4" aria-hidden="true" />
      </a>
    </nav>
  );
}

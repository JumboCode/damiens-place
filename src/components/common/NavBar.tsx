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
import logo from "@/assets/images/logo.png";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { LogOut } from "lucide-react";



export default function NavBar() {

  const pathname = usePathname();
  if (pathname === "/volunteer/*" || pathname === "/admin/*") return null;

  // logo + "Damien's Food Pantry" wrapped in a Link to "/" (copy the admin layout bar's classes)
  // "visit our website" + LogOut icon from lucide-react, opens https://damiensfoodpantry.org/ in a new tab (rel="noopener noreferrer")

  return (
    <nav className="mb-12 mt-5 flex justify-end px-6 pt-2 md:px-12">
      <div className="flex items-center justify-start gap-2">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src={logo}
            alt="Damien's Food Pantry logo"
            className="h-10 object-contain"
          />
        </Link>
        <h3 className="text-white">Damien’s Food Pantry</h3>
      </div>

      <a
        href="https://damiensfoodpantry.org/"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2"
      />
      <h3 className="text-white">visit our website</h3>
      <LogOut className="" />
    </nav >
  );
}

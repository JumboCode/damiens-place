/**
 * layout.tsx
 *
 * volunteer layout with the top bar and logout button
 *
 * Author: William
 * Date created: 15 November 2026
 */
import Image from "next/image";
import VolunteerLogoutButton from "./VolunteerLogoutButton";
import logo1 from "@/assets/images/logo1.png";

export default function VolunteerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex w-full items-center justify-between gap-3 bg-primary px-3 py-3 sm:px-4">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <Image
            src={logo1}
            alt="Damien's Food Pantry logo"
            className="h-8 w-8 shrink-0 object-contain"
          />
          <span className="whitespace-nowrap text-sm font-semibold text-white sm:text-base">
            Damien’s Food Pantry
          </span>
        </div>

        <VolunteerLogoutButton />
      </div>

      <main className="flex flex-1 flex-col">{children}</main>
    </div>
  );
}

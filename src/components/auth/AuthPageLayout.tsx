/**
 * AuthPageLayout.tsx
 *
 * Shared page shell for the volunteer and admin sign-in pages:
 * white background, centered card, logo, and heading. Both sign-in pages stay
 * visually consistent while being built separately.
 *
 * Author: Natalie Phua
 * Date Created: 10/2/2026
 */
"use client";
import Image from "next/image";
import type { ReactNode } from "react";
import logo from "@/assets/images/logo.png";

type AuthPageLayoutProps = {
  user: string;
  children: ReactNode;
};

export default function AuthPageLayout({
  user,
  children,
}: AuthPageLayoutProps) {
  return (
    <main className="-mt-6 flex min-h-[calc(100dvh-3.5rem)] items-center justify-center bg-background px-4 py-4 md:-mt-10">
      <div className="w-full max-w-md flex flex-col items-center">
        <Image
          src={logo}
          alt="Damien's Place Logo"
          className="mx-auto mb-[min(1.5rem,2dvh)] h-auto w-[min(10rem,18dvh)]"
          priority
        />
        <h1 className="text-center text-3xl tracking-tight text-black">
          Welcome, <span className="text-secondary">{user}</span>!
        </h1>
        <div className="mt-[min(1.5rem,2dvh)] w-full">{children}</div>
      </div>
    </main>
  );
}

/**
 * page.tsx
 *
 * implements access denied page for admin sign in
 *
 * created on 17 October 2026
 *
 * by William Balz and Nirvaan Govind
 */
"use client";
import { ClerkProvider, useAuth, useClerk } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import Image from "next/image";
import logo from "@/assets/images/logo.png";
import CommonButton from "@/components/common/CommonButton";

/**
 * ReturnToLoginButton
 *
 * Signs the person out before going to the sign-in page. 
 */
function ReturnToLoginButton() {
  const router = useRouter();
  const { isLoaded, isSignedIn } = useAuth();
  const { signOut } = useClerk();

  function handleClick() {
    // signOut does nothing, not even redirect, when nobody is signed in
    if (isSignedIn) {
      signOut({ redirectUrl: "/admin/sign-in" });
    } else {
      router.push("/admin/sign-in");
    }
  }

  return (
    <CommonButton
      title="Return to login"
      size="lg"
      disabled={!isLoaded}
      onClick={handleClick}
    />
  );
}

export default function AdminUnauthorizedPage() {
  return (
    <ClerkProvider>
      <div className="flex min-h-[calc(100dvh-3.5rem)] w-full flex-col items-center justify-center gap-[48px] px-4 py-8 text-center">
        <div className="flex flex-col items-center justify-start gap-[36px] self-stretch">
          <Image
            src={logo}
            alt="Damien's Food Pantry logo"
            className="h-auto w-[202px] max-w-full"
          />
          <h1 className="text-2xl font-semibold sm:text-4xl">
            Sorry, you don&apos;t have access to this page.
          </h1>
        </div>
        <ReturnToLoginButton />
      </div>
    </ClerkProvider>
  );
}

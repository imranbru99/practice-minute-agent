import type { ReactNode } from "react";
import { SiteFooter, SiteHeader } from "@/components/shells";
import { getCurrentUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const user = await getCurrentUser();
  return (
    <>
      <SiteHeader user={user} />
      <main id="main">{children}</main>
      <SiteFooter />
    </>
  );
}

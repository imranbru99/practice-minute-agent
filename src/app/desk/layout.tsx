import type { ReactNode } from "react";
import { DeskChrome } from "@/components/shells";
import { requireUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function DeskLayout({ children }: { children: ReactNode }) {
  const user = await requireUser();
  return <DeskChrome user={user}>{children}</DeskChrome>;
}

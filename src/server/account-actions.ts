"use server";

import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { requireUser, setSession } from "@/lib/session";
import { writeAudit } from "@/lib/audit";
import { dbError, go, requireEmail, requirePassword, requireText, text } from "@/lib/form";

export async function updateProfile(formData: FormData) {
  const actor = await requireUser();
  const name = requireText(text(formData.get("name")), "Name", 2, 80);
  const email = requireEmail(text(formData.get("email")));
  const title = text(formData.get("title")).slice(0, 80);
  if (!name.ok) go("/desk/account", "error", name.error);
  if (!email.ok) go("/desk/account", "error", email.error);
  try {
    const user = await prisma.user.update({
      where: { id: actor.id },
      data: { name: name.value, email: email.value, title },
    });
    await setSession(user);
    await writeAudit({
      userId: actor.id,
      action: "account.update",
      entityType: "User",
      entityId: actor.id,
    });
  } catch (error) {
    go("/desk/account", "error", dbError(error, "Could not update the account."));
  }
  go("/desk/account", "notice", "Account saved.");
}

export async function updatePassword(formData: FormData) {
  const actor = await requireUser();
  const current = text(formData.get("current"));
  const next = requirePassword(text(formData.get("next")));
  const again = text(formData.get("again"));
  if (!next.ok) go("/desk/account", "error", next.error);
  if (next.value !== again) {
    go("/desk/account", "error", "The new password and the confirmation do not match.");
  }
  const row = await prisma.user.findUnique({ where: { id: actor.id } });
  if (!row || !(await bcrypt.compare(current, row.passwordHash))) {
    go("/desk/account", "error", "The current password did not match.");
  }
  await prisma.user.update({
    where: { id: actor.id },
    data: { passwordHash: await bcrypt.hash(next.value, 10) },
  });
  await writeAudit({
    userId: actor.id,
    action: "account.password",
    entityType: "User",
    entityId: actor.id,
  });
  go("/desk/account", "notice", "Password updated.");
}

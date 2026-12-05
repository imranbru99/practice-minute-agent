import type { Role } from "@prisma/client";

export function canManage(role: Role) {
  return role === "ADMIN" || role === "STAFF";
}

export function canTouchSitting(user: { id: string; role: Role }, ownerId: string) {
  return canManage(user.role) || user.id === ownerId;
}

export function sittingScope(user: { id: string; role: Role }) {
  if (user.role === "USER") return { ownerId: user.id };
  return {};
}

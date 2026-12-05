import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { ConfirmDelete, RoleFields } from "@/components/forms";
import { ROLE_LABEL } from "@/lib/constants";
import { prisma } from "@/lib/prisma";
import { requireStaff } from "@/lib/session";
import { deleteUser, updateUser } from "@/server/people-actions";

export default async function UserDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const actor = await requireStaff();
  const { id } = await params;
  const query = await searchParams;
  const person = await prisma.user.findUnique({ where: { id } });
  if (!person) notFound();
  const isAdmin = actor.role === "ADMIN";
  return (
    <section className="section">
      <div className="narrow stack">
        <header className="intro">
          <p className="kicker">{ROLE_LABEL[person.role]}</p>
          <h1>{person.name}</h1>
          <p className="lede">Weekly target {person.weeklyTarget} minutes. Change the target from the targets screen.</p>
        </header>
        <Flash notice={query.notice} error={query.error} />
        <form action={updateUser} className="form-card stack" style={{ padding: "1.1rem" }}>
          <input type="hidden" name="id" value={person.id} />
          <label className="field">
            <span>Name</span>
            <input name="name" required defaultValue={person.name} minLength={2} maxLength={80} />
          </label>
          <label className="field">
            <span>Email</span>
            <input name="email" type="email" required defaultValue={person.email} />
          </label>
          <label className="field">
            <span>Title</span>
            <input name="title" defaultValue={person.title} maxLength={80} />
          </label>
          <label className="field">
            <span>New password</span>
            <input name="password" type="password" minLength={8} maxLength={72} autoComplete="new-password" />
            <small>Leave blank to keep the current password.</small>
          </label>
          <RoleFields role={person.role} allowEdit={isAdmin} />
          <button className="btn" type="submit">Save person</button>
        </form>
        {isAdmin ? (
          <div className="card stack">
            <h2>Remove account</h2>
            <p className="muted">Sittings and filed lines for this person are removed with the account.</p>
            <ConfirmDelete
              action={deleteUser}
              id={person.id}
              label="Delete user"
              hint="I understand this removes the account."
            />
          </div>
        ) : (
          <p className="empty">Staff cannot delete users.</p>
        )}
      </div>
    </section>
  );
}

import Link from "next/link";
import { Flash } from "@/components/bits";
import { ROLE_LABEL } from "@/lib/constants";
import { prisma } from "@/lib/prisma";
import { requireStaff } from "@/lib/session";

export default async function UsersPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const actor = await requireStaff();
  const query = await searchParams;
  const people = await prisma.user.findMany({
    orderBy: { name: "asc" },
    select: { id: true, name: true, email: true, role: true, title: true, weeklyTarget: true },
  });
  return (
    <section className="section">
      <div className="wrap stack">
        <header className="intro">
          <p className="kicker">People</p>
          <h1>Accounts on the stand</h1>
          <p className="lede">
            {actor.role === "ADMIN"
              ? "The registrar can change roles and remove an account, except the last registrar and their own account."
              : "Clerks can add a player and edit a name. Staff cannot edit roles or delete users."}
          </p>
        </header>
        <Flash notice={query.notice} error={query.error} />
        <Link className="btn" href="/admin/users/new">Add a person</Link>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr><th>Name</th><th>Email</th><th>Role</th><th>Target</th><th>Title</th></tr>
            </thead>
            <tbody>
              {people.map((person) => (
                <tr key={person.id}>
                  <td><Link href={`/admin/users/${person.id}`}>{person.name}</Link></td>
                  <td>{person.email}</td>
                  <td>{ROLE_LABEL[person.role]}</td>
                  <td>{person.weeklyTarget}</td>
                  <td>{person.title}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

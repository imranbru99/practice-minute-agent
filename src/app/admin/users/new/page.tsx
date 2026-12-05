import { Flash } from "@/components/bits";
import { RoleFields } from "@/components/forms";
import { requireStaff } from "@/lib/session";
import { createUser } from "@/server/people-actions";

export default async function NewUserPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const actor = await requireStaff();
  const query = await searchParams;
  return (
    <section className="section">
      <div className="narrow stack">
        <header className="intro">
          <p className="kicker">New person</p>
          <h1>Add someone to the stand</h1>
          <p className="lede">The weekly target starts at 40. A clerk can create a player only.</p>
        </header>
        <Flash notice={query.notice} error={query.error} />
        <form action={createUser} className="form-card stack" style={{ padding: "1.1rem" }}>
          <label className="field">
            <span>Name</span>
            <input name="name" required minLength={2} maxLength={80} />
          </label>
          <label className="field">
            <span>Email</span>
            <input name="email" type="email" required />
          </label>
          <label className="field">
            <span>Password</span>
            <input name="password" type="password" required minLength={8} maxLength={72} />
          </label>
          <label className="field">
            <span>Title</span>
            <input name="title" maxLength={80} placeholder="Home player" />
          </label>
          <RoleFields role="USER" allowEdit={actor.role === "ADMIN"} />
          <button className="btn" type="submit">Create account</button>
        </form>
      </div>
    </section>
  );
}

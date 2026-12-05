import { Flash } from "@/components/bits";
import { ROLE_LABEL } from "@/lib/constants";
import { requireUser } from "@/lib/session";
import { updatePassword, updateProfile } from "@/server/account-actions";

export default async function AccountPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  return (
    <section className="section">
      <div className="narrow stack">
        <header className="intro">
          <p className="kicker">Account</p>
          <h1>{user.name}</h1>
          <p className="lede">Role: {ROLE_LABEL[user.role]}. The weekly target is edited on its own page. This page does not change roles.</p>
        </header>
        <Flash notice={query.notice} error={query.error} />
        <form action={updateProfile} className="form-card stack" style={{ padding: "1.1rem" }}>
          <h2>Profile</h2>
          <label className="field">
            <span>Name</span>
            <input name="name" required defaultValue={user.name} minLength={2} maxLength={80} />
          </label>
          <label className="field">
            <span>Email</span>
            <input name="email" type="email" required defaultValue={user.email} />
          </label>
          <label className="field">
            <span>Title on the stand</span>
            <input name="title" defaultValue={user.title} maxLength={80} />
          </label>
          <button className="btn" type="submit">Save profile</button>
        </form>
        <form action={updatePassword} className="form-card stack" style={{ padding: "1.1rem" }}>
          <h2>Password</h2>
          <label className="field">
            <span>Current password</span>
            <input name="current" type="password" required autoComplete="current-password" />
          </label>
          <label className="field">
            <span>New password</span>
            <input name="next" type="password" required minLength={8} maxLength={72} autoComplete="new-password" />
          </label>
          <label className="field">
            <span>Confirm new password</span>
            <input name="again" type="password" required minLength={8} maxLength={72} autoComplete="new-password" />
          </label>
          <button className="btn" type="submit">Update password</button>
        </form>
      </div>
    </section>
  );
}

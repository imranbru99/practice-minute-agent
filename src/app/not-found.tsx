import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/shells";
import { getCurrentUser } from "@/lib/session";

export default async function NotFound() {
  const user = await getCurrentUser();
  return (
    <>
      <SiteHeader user={user} />
      <main id="main" className="narrow section">
        <p className="kicker">Missing page</p>
        <h1>That page is not on the stand.</h1>
        <p className="lede">The address does not match a public page, the desk, or the admin register. Use the staff lines in the bar to go back.</p>
        <div className="cluster" style={{ marginTop: "1rem" }}>
          <Link className="btn" href="/">Home</Link>
          <Link className="btn btn-secondary" href="/blog">Journal</Link>
          <Link className="btn btn-secondary" href="/contact">Contact</Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

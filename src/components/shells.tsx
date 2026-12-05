import Link from "next/link";
import { headers } from "next/headers";
import type { ReactNode } from "react";
import type { Role } from "@prisma/client";
import { ThemeToggle } from "./theme-toggle";
import { Stave } from "./bits";
import { ADMIN_NAV, APP_NAME, DESK_NAV, FOOTER_NAV, ROLE_LABEL, SITE_NAV } from "@/lib/constants";
import { logout } from "@/server/auth-actions";

type HeaderUser = { name: string; role: Role } | null;

function isActive(pathname: string, href: string) {
  if (href === "/desk" || href === "/admin" || href === "/blog") {
    return pathname === href || pathname.startsWith(`${href}/`);
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export async function SiteHeader({ user }: { user: HeaderUser }) {
  const pathname = (await headers()).get("x-pathname") || "";
  return (
    <header className="stand-bar">
      <div className="bar-inner">
        <Link className="brand" href="/">
          {APP_NAME}
          <small>Walnut stand</small>
        </Link>
        <nav className="nav" aria-label="Public">
          {SITE_NAV.map((item) => (
            <Link key={item.href} href={item.href} className={isActive(pathname, item.href) ? "active" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
        <ThemeToggle />
        {user ? (
          <>
            <span className="who">{user.name} · {ROLE_LABEL[user.role]}</span>
            <Link className="btn btn-secondary btn-small" href="/desk">Desk</Link>
            {user.role !== "USER" ? <Link className="btn btn-secondary btn-small" href="/admin">Admin</Link> : null}
            <form action={logout}>
              <button className="btn btn-small" type="submit">Sign out</button>
            </form>
          </>
        ) : (
          <>
            <Link className="btn btn-secondary btn-small" href="/login">Sign in</Link>
            <Link className="btn btn-small" href="/register">Open a stand</Link>
          </>
        )}
      </div>
      <Stave label="Staff lines under the stand bar" />
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Stave ink label="Staff lines above the footer" />
      <div className="footer-inner">
        <div className="stack" style={{ flex: "1 1 220px" }}>
          <p className="footer-brand">{APP_NAME}</p>
          <p className="muted">A weekly minute target, then the instrument, the piece, and the minutes. PRACTICE_GAP files one sentence.</p>
        </div>
        <nav className="footer-links" aria-label="Footer">
          {FOOTER_NAV.map((item) => (
            <Link key={item.href} href={item.href}>{item.label}</Link>
          ))}
        </nav>
        <p className="muted">
          Imran Ahmed<br />
          <a href="mailto:me@imrandev.bd">me@imrandev.bd</a><br />
          <a href="https://github.com/imranbru99">github.com/imranbru99</a>
        </p>
      </div>
    </footer>
  );
}

function Subnav({ items, label }: { items: readonly { href: string; label: string }[]; label: string }) {
  return (
    <nav className="subnav" aria-label={label}>
      <div className="subnav-inner nav">
        <SubnavLinks items={items} />
      </div>
    </nav>
  );
}

async function SubnavLinks({ items }: { items: readonly { href: string; label: string }[] }) {
  const pathname = (await headers()).get("x-pathname") || "";
  return (
    <>
      {items.map((item) => (
        <Link key={item.href} href={item.href} className={pathname === item.href ? "active" : undefined}>
          {item.label}
        </Link>
      ))}
    </>
  );
}

export async function DeskChrome({ user, children }: { user: HeaderUser; children: ReactNode }) {
  return (
    <>
      <SiteHeader user={user} />
      <Subnav items={DESK_NAV} label="Desk" />
      <main id="main">{children}</main>
      <SiteFooter />
    </>
  );
}

export async function AdminChrome({ user, children }: { user: HeaderUser; children: ReactNode }) {
  return (
    <>
      <SiteHeader user={user} />
      <Subnav items={ADMIN_NAV} label="Admin" />
      <main id="main">{children}</main>
      <SiteFooter />
    </>
  );
}

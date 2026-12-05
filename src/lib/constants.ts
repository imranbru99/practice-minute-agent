export const APP_NAME = "Practice Minute";
export const APP_TAGLINE = "A weekly minute target, then the instrument, the piece, and the minutes.";
export const COOKIE = "practice_minute_session";
export const THEME_KEY = "practice-minute-theme";

export const ROLES = ["ADMIN", "STAFF", "USER"] as const;

export const ROLE_LABEL: Record<(typeof ROLES)[number], string> = {
  ADMIN: "Registrar",
  STAFF: "Clerk",
  USER: "Player",
};

export const ROLE_BLURB: Record<(typeof ROLES)[number], string> = {
  ADMIN: "Edits roles, removes accounts, and turns gapEnabled on or off.",
  STAFF: "Logs sittings, files gap lines, and keeps the journal. Cannot edit roles or delete users.",
  USER: "Sets a weekly minute target and logs instrument, piece, and minutes.",
};

export const SITE_NAV = [
  { href: "/stand", label: "The stand" },
  { href: "/worked-week", label: "Worked week" },
  { href: "/pieces", label: "Pieces" },
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Journal" },
  { href: "/contact", label: "Contact" },
] as const;

export const FOOTER_NAV = [
  { href: "/about", label: "About" },
  { href: "/features", label: "Features" },
  { href: "/faq", label: "FAQ" },
  { href: "/accessibility", label: "Accessibility" },
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
] as const;

export const DESK_NAV = [
  { href: "/desk", label: "This week" },
  { href: "/desk/sittings", label: "Sittings" },
  { href: "/desk/target", label: "Target" },
  { href: "/desk/weeks", label: "Filed weeks" },
  { href: "/desk/repertoire", label: "Repertoire" },
  { href: "/desk/export", label: "Export" },
  { href: "/desk/account", label: "Account" },
] as const;

export const ADMIN_NAV = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/sittings", label: "Sittings" },
  { href: "/admin/targets", label: "Targets" },
  { href: "/admin/gaps", label: "Gaps" },
  { href: "/admin/users", label: "People" },
  { href: "/admin/jobs", label: "Jobs" },
  { href: "/admin/blog", label: "Journal" },
  { href: "/admin/messages", label: "Messages" },
  { href: "/admin/plans", label: "Plans" },
  { href: "/admin/audit", label: "Audit" },
  { href: "/admin/settings", label: "Settings" },
] as const;

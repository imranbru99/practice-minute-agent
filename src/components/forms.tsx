import type { ReactNode } from "react";
import { todayIso } from "@/lib/practice";

type Owner = { id: string; name: string; email: string };
type SittingValues = {
  id?: string;
  ownerId?: string;
  instrument?: string;
  pieceTitle?: string;
  minutes?: number;
  loggedOn?: string;
};

export function SittingForm({
  action,
  sitting,
  owners,
  submitLabel,
}: {
  action: (formData: FormData) => void | Promise<void>;
  sitting?: SittingValues | null;
  owners?: Owner[] | null;
  submitLabel: string;
}) {
  return (
    <form action={action} className="form-card stack" style={{ padding: "1.1rem" }}>
      {sitting?.id ? <input type="hidden" name="id" value={sitting.id} /> : null}
      {owners ? (
        <label className="field">
          <span>Player</span>
          <select name="ownerId" defaultValue={sitting?.ownerId || owners[0]?.id || ""}>
            {owners.map((owner) => (
              <option key={owner.id} value={owner.id}>
                {owner.name} · {owner.email}
              </option>
            ))}
          </select>
        </label>
      ) : null}
      <label className="field">
        <span>Instrument</span>
        <input name="instrument" required defaultValue={sitting?.instrument || ""} placeholder="piano" autoComplete="off" />
        <small>Letters only, stored in lowercase. Piano, cello, and french horn are valid.</small>
      </label>
      <label className="field">
        <span>Piece title</span>
        <input name="pieceTitle" required defaultValue={sitting?.pieceTitle || ""} placeholder="Scale in C" autoComplete="off" />
        <small>The name you use for what you played, such as River theme.</small>
      </label>
      <label className="field">
        <span>Minutes</span>
        <input name="minutes" required inputMode="numeric" defaultValue={sitting?.minutes ?? ""} placeholder="25" />
        <small>A whole number from 1 to 1440.</small>
      </label>
      <label className="field">
        <span>Date</span>
        <input type="date" name="loggedOn" required defaultValue={sitting?.loggedOn || todayIso()} />
        <small>Monday opens the week. The date chooses which week PRACTICE_GAP files.</small>
      </label>
      <button className="btn" type="submit">{submitLabel}</button>
    </form>
  );
}

export function RoleFields({ role, allowEdit }: { role: string; allowEdit: boolean }) {
  if (!allowEdit) {
    return (
      <p className="muted">
        Role stays {role}. Staff cannot edit roles.
      </p>
    );
  }
  return (
    <label className="field">
      <span>Role</span>
      <select name="role" defaultValue={role}>
        <option value="USER">Player</option>
        <option value="STAFF">Clerk</option>
        <option value="ADMIN">Registrar</option>
      </select>
    </label>
  );
}

export function ConfirmDelete({
  action,
  id,
  label,
  hint,
}: {
  action: (formData: FormData) => void | Promise<void>;
  id: string;
  label: string;
  hint: string;
}) {
  return (
    <form action={action} className="stack">
      <input type="hidden" name="id" value={id} />
      <label className="check">
        <input type="checkbox" name="confirm" value="yes" />
        <span>{hint}</span>
      </label>
      <button className="btn btn-danger" type="submit">{label}</button>
    </form>
  );
}

export function TextField({
  label,
  name,
  defaultValue,
  type = "text",
  required,
  hint,
  children,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  type?: string;
  required?: boolean;
  hint?: string;
  children?: ReactNode;
}) {
  return (
    <label className="field">
      <span>{label}</span>
      {children ?? <input name={name} type={type} defaultValue={defaultValue} required={required} />}
      {hint ? <small>{hint}</small> : null}
    </label>
  );
}

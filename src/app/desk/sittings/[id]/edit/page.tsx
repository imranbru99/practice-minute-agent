import { Flash } from "@/components/bits";
import { SittingForm } from "@/components/forms";
import { loadSittingForm, updateSitting } from "@/server/sitting-actions";

export default async function EditSittingPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;
  const { owners, sitting } = await loadSittingForm(id);
  if (!sitting) return null;
  return (
    <section className="section">
      <div className="narrow stack">
        <header className="intro">
          <p className="kicker">Edit sitting</p>
          <h1>{sitting.pieceTitle}</h1>
          <p className="lede">A saved change files every Monday the row touched.</p>
        </header>
        <Flash notice={query.notice} error={query.error} />
        <SittingForm action={updateSitting} sitting={sitting} owners={owners} submitLabel="Save sitting" />
      </div>
    </section>
  );
}

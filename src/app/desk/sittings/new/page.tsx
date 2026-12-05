import { Flash } from "@/components/bits";
import { SittingForm } from "@/components/forms";
import { loadSittingForm, createSitting } from "@/server/sitting-actions";

export default async function NewSittingPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const query = await searchParams;
  const { owners } = await loadSittingForm();
  return (
    <section className="section">
      <div className="narrow stack">
        <header className="intro">
          <p className="kicker">New sitting</p>
          <h1>Log the instrument, the piece, and the minutes.</h1>
          <p className="lede">Saving the row queues PRACTICE_GAP for that Monday and runs the queue.</p>
        </header>
        <Flash notice={query.notice} error={query.error} />
        <SittingForm action={createSitting} owners={owners} submitLabel="Log sitting" />
      </div>
    </section>
  );
}

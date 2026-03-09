import { ActionButton } from "@/components/legacy/action-button";

type DonationsPanelProps = {
  mineCents: number;
  groupCents: number;
};

export function DonationsPanel({ mineCents, groupCents }: DonationsPanelProps) {
  return (
    <section className="rounded-lg border border-slate-800 bg-slate-900 p-5">
      <ul className="grid gap-4 md:grid-cols-3">
        <li className="rounded-md border border-slate-700 bg-slate-950 p-4 text-center">
          <p className="text-xs uppercase tracking-widest text-slate-400">My Donations</p>
          <p className="mt-2 text-3xl font-semibold text-amber-200">${(mineCents / 100).toFixed(2)}</p>
        </li>
        <li className="rounded-md border border-slate-700 bg-slate-950 p-4 text-center">
          <p className="text-xs uppercase tracking-widest text-slate-400">Group Donations</p>
          <p className="mt-2 text-3xl font-semibold text-amber-200">${(groupCents / 100).toFixed(2)}</p>
        </li>
        <li className="flex items-center justify-center rounded-md border border-slate-700 bg-slate-950 p-4">
          <ActionButton label="Donate" icon="$" />
        </li>
      </ul>
    </section>
  );
}

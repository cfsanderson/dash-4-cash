type StatsTableProps = {
  milesWeek: number;
  minutesWeek: number;
};

function per(value: number, goal: number) {
  return Math.min(100, Math.round((value / goal) * 100));
}

export function StatsTable({ milesWeek, minutesWeek }: StatsTableProps) {
  const milesGoal = 25;
  const minutesGoal = 250;

  return (
    <section className="rounded-lg border border-slate-800 bg-slate-900 p-6">
      <h2 className="text-2xl font-semibold uppercase tracking-wide text-rose-300">My Stats</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <article className="rounded-md border border-slate-700 bg-slate-950 p-4">
          <p className="text-sm text-slate-400">Miles This Week</p>
          <p className="mt-2 text-2xl font-semibold">{milesWeek.toFixed(1)} mi</p>
          <div className="mt-3 h-3 rounded bg-slate-700">
            <div className="h-3 rounded bg-emerald-400 transition-all" style={{ width: `${per(milesWeek, milesGoal)}%` }} />
          </div>
          <p className="mt-1 text-xs text-slate-400">Goal: {milesGoal} mi</p>
        </article>
        <article className="rounded-md border border-slate-700 bg-slate-950 p-4">
          <p className="text-sm text-slate-400">Minutes This Week</p>
          <p className="mt-2 text-2xl font-semibold">{Math.round(minutesWeek)} min</p>
          <div className="mt-3 h-3 rounded bg-slate-700">
            <div className="h-3 rounded bg-rose-400 transition-all" style={{ width: `${per(minutesWeek, minutesGoal)}%` }} />
          </div>
          <p className="mt-1 text-xs text-slate-400">Goal: {minutesGoal} min</p>
        </article>
      </div>
    </section>
  );
}

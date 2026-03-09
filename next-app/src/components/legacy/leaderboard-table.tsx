type LeaderboardMember = {
  id: string;
  name: string;
  role: string;
  milesWeek: number;
  milesMonth: number;
};

function per(value: number, goal: number) {
  return Math.min(100, Math.round((value / goal) * 100));
}

export function LeaderboardTable({ members }: { members: LeaderboardMember[] }) {
  return (
    <section className="rounded-lg border border-slate-800 bg-slate-900 p-6">
      <h2 className="text-2xl font-semibold uppercase tracking-wide text-rose-300">Leaderboard</h2>
      <div className="mt-4 space-y-4">
        {members.map((member) => (
          <article key={member.id} className="rounded-md border border-slate-700 bg-slate-950 p-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="font-semibold text-white">{member.name}</p>
              <span className="text-xs uppercase tracking-wide text-slate-400">{member.role}</span>
            </div>
            <div className="space-y-2">
              <div>
                <p className="mb-1 text-xs text-slate-400">{member.milesWeek.toFixed(1)} miles this week</p>
                <div className="h-2.5 rounded bg-slate-700">
                  <div className="h-2.5 rounded bg-emerald-400" style={{ width: `${per(member.milesWeek, 25)}%` }} />
                </div>
              </div>
              <div>
                <p className="mb-1 text-xs text-slate-400">{member.milesMonth.toFixed(1)} miles this month</p>
                <div className="h-2.5 rounded bg-slate-700">
                  <div className="h-2.5 rounded bg-lime-300" style={{ width: `${per(member.milesMonth, 100)}%` }} />
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

async function getProfileData() {
  try {
    const user = await prisma.user.findFirst({
      orderBy: { createdAt: "asc" },
      include: {
        memberships: { include: { group: true } },
        pledges: true,
        activitySnapshots: { orderBy: { capturedAt: "desc" } },
      },
    });

    if (!user) {
      return null;
    }

    const mineCents = user.pledges.reduce((acc, pledge) => acc + pledge.amountCents, 0);
    const groupIds = user.memberships.map((membership) => membership.groupId);
    const groupPledges = await prisma.pledge.aggregate({
      where: { groupId: { in: groupIds } },
      _sum: { amountCents: true },
    });

    const thisWeekMiles = user.activitySnapshots.reduce((acc, snapshot) => acc + Number(snapshot.miles), 0);
    const thisWeekMinutes = user.activitySnapshots.reduce((acc, snapshot) => acc + snapshot.movingMinutes, 0);

    return {
      user,
      mineCents,
      groupCents: groupPledges._sum.amountCents ?? 0,
      thisWeekMiles,
      thisWeekMinutes,
    };
  } catch {
    return null;
  }
}

export default async function ProfilePage() {
  const profile = await getProfileData();
  const weekMilesGoal = 25;
  const weekMinutesGoal = 250;

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-6 py-10">
        <header className="rounded-lg border border-slate-800 bg-gradient-to-r from-slate-900 to-slate-800 p-6">
          <h1 className="text-4xl font-semibold uppercase tracking-wide text-lime-200">My Profile</h1>
          <p className="mt-2 text-slate-300">Legacy-style profile dashboard rebuilt on Next.js + Prisma.</p>
        </header>

        {!profile ? (
          <section className="rounded-lg border border-amber-500/40 bg-amber-950/20 p-6 text-amber-200">
            No user data found yet. Run <code>npm run db:seed</code> to load demo profile data.
          </section>
        ) : (
          <>
            <section className="grid gap-4 md:grid-cols-3">
              <article className="rounded-lg border border-slate-800 bg-slate-900 p-5">
                <p className="text-sm text-slate-400">My Donations</p>
                <p className="mt-2 text-3xl font-semibold text-white">${(profile.mineCents / 100).toFixed(2)}</p>
              </article>
              <article className="rounded-lg border border-slate-800 bg-slate-900 p-5">
                <p className="text-sm text-slate-400">My Group Donations</p>
                <p className="mt-2 text-3xl font-semibold text-white">${(profile.groupCents / 100).toFixed(2)}</p>
              </article>
              <article className="rounded-lg border border-slate-800 bg-slate-900 p-5">
                <p className="text-sm text-slate-400">Groups Joined</p>
                <p className="mt-2 text-3xl font-semibold text-white">{profile.user.memberships.length}</p>
              </article>
            </section>

            <section className="rounded-lg border border-slate-800 bg-slate-900 p-6">
              <h2 className="text-2xl font-semibold uppercase tracking-wide text-rose-300">My Stats</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <article className="rounded-md border border-slate-700 bg-slate-950 p-4">
                  <p className="text-sm text-slate-400">This Week (Miles)</p>
                  <p className="mt-2 text-2xl font-semibold">{profile.thisWeekMiles.toFixed(1)} mi</p>
                  <div className="mt-3 h-3 rounded bg-slate-700">
                    <div
                      className="h-3 rounded bg-emerald-400 transition-all"
                      style={{ width: `${Math.min(100, Math.round((profile.thisWeekMiles / weekMilesGoal) * 100))}%` }}
                    />
                  </div>
                  <p className="mt-1 text-xs text-slate-400">Goal: {weekMilesGoal} mi</p>
                </article>
                <article className="rounded-md border border-slate-700 bg-slate-950 p-4">
                  <p className="text-sm text-slate-400">This Week (Minutes)</p>
                  <p className="mt-2 text-2xl font-semibold">{Math.round(profile.thisWeekMinutes)} min</p>
                  <div className="mt-3 h-3 rounded bg-slate-700">
                    <div
                      className="h-3 rounded bg-rose-400 transition-all"
                      style={{ width: `${Math.min(100, Math.round((profile.thisWeekMinutes / weekMinutesGoal) * 100))}%` }}
                    />
                  </div>
                  <p className="mt-1 text-xs text-slate-400">Goal: {weekMinutesGoal} min</p>
                </article>
              </div>
            </section>
          </>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}

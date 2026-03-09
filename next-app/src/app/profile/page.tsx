import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { DonationsPanel } from "@/components/legacy/donations-panel";
import { StatsTable } from "@/components/legacy/stats-table";
import { getActingUser } from "@/lib/current-user";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

async function getProfileData() {
  try {
    const acting = await getActingUser();
    if (!acting) {
      return null;
    }

    const user = await prisma.user.findUnique({
      where: { id: acting.id },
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
            <DonationsPanel mineCents={profile.mineCents} groupCents={profile.groupCents} />
            <section className="grid gap-4 md:grid-cols-3">
              <article className="rounded-lg border border-slate-800 bg-slate-900 p-5">
                <p className="text-sm text-slate-400">Groups Joined</p>
                <p className="mt-2 text-3xl font-semibold text-white">{profile.user.memberships.length}</p>
              </article>
              <article className="rounded-lg border border-slate-800 bg-slate-900 p-5">
                <p className="text-sm text-slate-400">Recent Activity Entries</p>
                <p className="mt-2 text-3xl font-semibold text-white">{profile.user.activitySnapshots.length}</p>
              </article>
              <article className="rounded-lg border border-slate-800 bg-slate-900 p-5">
                <p className="text-sm text-slate-400">Preferred Charity</p>
                <p className="mt-2 text-xl font-semibold text-white">{profile.user.preferredCharity ?? "Not set"}</p>
              </article>
            </section>
            <StatsTable milesWeek={profile.thisWeekMiles} minutesWeek={profile.thisWeekMinutes} />
          </>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}

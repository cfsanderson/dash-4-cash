import { notFound } from "next/navigation";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { ActionButton } from "@/components/legacy/action-button";
import { LeaderboardTable } from "@/components/legacy/leaderboard-table";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

async function getGroup(id: string) {
  try {
    return await prisma.group.findUnique({
      where: { id },
      include: {
        memberships: { include: { user: { include: { activitySnapshots: true } } } },
        dashes: { orderBy: { createdAt: "desc" }, take: 1 },
        pledges: true,
      },
    });
  } catch {
    return null;
  }
}

export default async function GroupPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const group = await getGroup(id);

  if (!group) {
    notFound();
  }

  const totalPledgedCents = group.pledges.reduce((acc, pledge) => acc + pledge.amountCents, 0);
  const dash = group.dashes[0];
  const members = group.memberships.map((membership) => {
    const miles = membership.user.activitySnapshots.reduce((acc, snapshot) => acc + Number(snapshot.miles), 0);
    return {
      id: membership.id,
      name: membership.user.name,
      role: membership.role,
      milesWeek: miles,
      milesMonth: miles,
    };
  });

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-6 py-10">
        <header className="rounded-lg border border-slate-800 bg-gradient-to-r from-slate-900 to-slate-800 p-6">
          <h1 className="text-4xl font-semibold uppercase tracking-wide text-amber-200">{group.name}</h1>
          <p className="mt-2 text-slate-300">Group leaderboard and dash snapshot.</p>
        </header>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <article className="rounded-lg border border-slate-800 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">Members</p>
            <p className="mt-1 text-2xl font-semibold">{group.memberships.length}</p>
          </article>
          <article className="rounded-lg border border-slate-800 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">Current Dash</p>
            <p className="mt-1 text-lg font-semibold">{dash?.title ?? "No active dash"}</p>
          </article>
          <article className="rounded-lg border border-slate-800 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">Total Pledged</p>
            <p className="mt-1 text-2xl font-semibold">${(totalPledgedCents / 100).toFixed(2)}</p>
          </article>
        </section>
        <div className="flex flex-wrap gap-3">
          <ActionButton label="Add Members" icon="+" variant="mint" />
          <ActionButton label="Donate" icon="$" variant="slime" />
        </div>
        <LeaderboardTable members={members} />
      </main>
      <SiteFooter />
    </div>
  );
}

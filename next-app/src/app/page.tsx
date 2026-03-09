import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

async function getDashboardData() {
  try {
    const [users, groups, activeDashes, pledges] = await Promise.all([
      prisma.user.count(),
      prisma.group.count(),
      prisma.dash.count({ where: { status: "ACTIVE" } }),
      prisma.pledge.aggregate({ _sum: { amountCents: true } }),
    ]);

    return {
      ready: true,
      users,
      groups,
      activeDashes,
      pledgedCents: pledges._sum.amountCents ?? 0,
    };
  } catch {
    return {
      ready: false,
      users: 0,
      groups: 0,
      activeDashes: 0,
      pledgedCents: 0,
    };
  }
}

export default async function Home() {
  const dashboard = await getDashboardData();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-14 md:px-10">
        <header className="space-y-3">
          <p className="inline-block rounded-full bg-lime-300/20 px-3 py-1 text-sm text-lime-200">
            Dash 4 Cash • Phase 2 foundation
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-white">Local-first modern rebuild is ready</h1>
          <p className="max-w-3xl text-slate-300">
            This Next.js app replaces the legacy frontend stack and includes a new Prisma domain model for groups,
            dashes, invites, activity snapshots, and donation pledges.
          </p>
        </header>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <article className="rounded-xl border border-slate-800 bg-slate-900 p-4">
            <p className="text-sm text-slate-400">Users</p>
            <p className="mt-1 text-2xl font-semibold">{dashboard.users}</p>
          </article>
          <article className="rounded-xl border border-slate-800 bg-slate-900 p-4">
            <p className="text-sm text-slate-400">Groups</p>
            <p className="mt-1 text-2xl font-semibold">{dashboard.groups}</p>
          </article>
          <article className="rounded-xl border border-slate-800 bg-slate-900 p-4">
            <p className="text-sm text-slate-400">Active Dashes</p>
            <p className="mt-1 text-2xl font-semibold">{dashboard.activeDashes}</p>
          </article>
          <article className="rounded-xl border border-slate-800 bg-slate-900 p-4">
            <p className="text-sm text-slate-400">Pledged Total</p>
            <p className="mt-1 text-2xl font-semibold">${(dashboard.pledgedCents / 100).toFixed(2)}</p>
          </article>
        </section>

        <section className="rounded-xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-xl font-semibold text-white">Bootstrap status</h2>
          {dashboard.ready ? (
            <p className="mt-2 text-slate-300">
              Database connection is healthy. You can now start implementing auth, Strava sync, and group flows.
            </p>
          ) : (
            <p className="mt-2 text-amber-300">
              Database is not connected yet. Run the setup steps in <code>README.md</code> inside <code>next-app</code>.
            </p>
          )}
          <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
            <li>Domain schema and seed data added with Prisma.</li>
            <li>Tailwind baseline is active for new UI components.</li>
            <li>Legacy app remains untouched in the repository root.</li>
          </ul>
        </section>
      </main>
    </div>
  );
}

import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { getLegacyLikeDashboard } from "@/lib/dashboard-data";

export const dynamic = "force-dynamic";

export default async function Home() {
  const dashboard = await getLegacyLikeDashboard();

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100">
      <SiteHeader />
      <main className="flex-1">
        <section className="relative border-b border-slate-800 bg-[radial-gradient(circle_at_top,_#2a6f68_0%,_#10232e_45%,_#0b111c_100%)] px-6 py-24">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-7">
            <p className="inline-block w-fit rounded-full bg-lime-300/20 px-3 py-1 text-xs uppercase tracking-[0.2em] text-lime-200">
              Dash 4 Cash
            </p>
            <h1 className="text-5xl font-semibold tracking-tight text-white md:text-6xl">Run with purpose.</h1>
            <p className="max-w-3xl text-lg leading-relaxed text-slate-200">
              Build a group, set your dash goal, compete on miles or minutes, and direct group donations to the
              winner&apos;s preferred charity.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/profile"
                className="rounded-md bg-lime-300 px-4 py-2 font-medium text-slate-950 transition hover:bg-lime-200"
              >
                My Profile
              </Link>
              <Link
                href="/mygroups"
                className="rounded-md border border-slate-400 px-4 py-2 font-medium text-white transition hover:bg-slate-800"
              >
                My Groups
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto grid w-full max-w-6xl gap-4 px-6 py-10 sm:grid-cols-2 lg:grid-cols-4">
          <article className="rounded-lg border border-slate-800 bg-slate-900 p-4">
            <p className="text-sm text-slate-400">Users</p>
            <p className="mt-1 text-2xl font-semibold">{dashboard.users}</p>
          </article>
          <article className="rounded-lg border border-slate-800 bg-slate-900 p-4">
            <p className="text-sm text-slate-400">Groups</p>
            <p className="mt-1 text-2xl font-semibold">{dashboard.groups}</p>
          </article>
          <article className="rounded-lg border border-slate-800 bg-slate-900 p-4">
            <p className="text-sm text-slate-400">Active Dashes</p>
            <p className="mt-1 text-2xl font-semibold">{dashboard.activeDashes}</p>
          </article>
          <article className="rounded-lg border border-slate-800 bg-slate-900 p-4">
            <p className="text-sm text-slate-400">Pledged Total</p>
            <p className="mt-1 text-2xl font-semibold">${(dashboard.pledgedCents / 100).toFixed(2)}</p>
          </article>
        </section>

        <section className="mx-auto grid w-full max-w-6xl gap-4 px-6 pb-6 md:grid-cols-2">
          <article className="rounded-lg border border-slate-800 bg-slate-900 p-6">
            <h2 className="text-2xl font-semibold text-lime-200">Donate</h2>
            <p className="mt-2 text-slate-300">
              Add a pledge to your group dash. Amounts stay simple for MVP while the full payout flow is rebuilt.
            </p>
          </article>
          <article className="rounded-lg border border-slate-800 bg-slate-900 p-6">
            <h2 className="text-2xl font-semibold text-rose-300">Track</h2>
            <p className="mt-2 text-slate-300">
              Sync runs, compare leaderboard standings, and keep momentum through friendly competition.
            </p>
          </article>
          <article className="rounded-lg border border-slate-800 bg-slate-900 p-6 md:col-span-2">
            <h2 className="text-xl font-semibold text-white">Status</h2>
            {dashboard.ready ? (
              <p className="mt-2 text-slate-300">
                Database is connected and seeded. Start iterating from here with a familiar Dash 4 Cash structure.
              </p>
            ) : (
              <p className="mt-2 text-amber-300">
                Database not connected. Start Postgres, then run migrations and seed steps in <code>next-app/README.md</code>.
              </p>
            )}
            <p className="mt-2 text-slate-400">Viewing as: {dashboard.userName}</p>
          </article>
        </section>

        <section className="mx-auto grid w-full max-w-6xl gap-4 px-6 pb-14 lg:grid-cols-4">
          <article className="rounded-lg border border-slate-800 bg-slate-900 p-5 lg:col-span-2">
            <h3 className="text-xl font-semibold text-white">What is Dash 4 Cash?</h3>
            <p className="mt-2 text-slate-300">
              Dash 4 Cash is a social fitness platform where group accountability and friendly competition drive
              healthier habits while supporting charitable causes.
            </p>
          </article>
          <article className="rounded-lg border border-slate-800 bg-slate-900 p-5">
            <h3 className="text-xl font-semibold text-emerald-300">Dash</h3>
            <p className="mt-2 text-slate-300">Record runs and watch your score update in miles or minutes.</p>
          </article>
          <article className="rounded-lg border border-slate-800 bg-slate-900 p-5">
            <h3 className="text-xl font-semibold text-amber-200">Compete</h3>
            <p className="mt-2 text-slate-300">Group leaderboard shows progress and final winner at dash close.</p>
          </article>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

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
              <a
                href="#whatisD4C"
                className="rounded-md border border-slate-400 px-4 py-2 font-medium text-white transition hover:bg-slate-800"
              >
                Explore
              </a>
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

        <section className="mx-auto grid w-full max-w-6xl gap-4 px-6 py-10 md:grid-cols-2">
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

        <section id="whatisD4C" className="border-y border-slate-800 bg-slate-900/50 px-6 py-16">
          <div className="mx-auto grid w-full max-w-6xl gap-5 md:grid-cols-3">
            <article className="rounded-lg border border-slate-800 bg-slate-900 p-6 md:col-span-2">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">What Is Dash 4 Cash</p>
              <h2 className="mt-3 text-3xl font-semibold text-lime-200">A social running challenge with impact</h2>
              <p className="mt-3 max-w-3xl leading-relaxed text-slate-300">
                Dash 4 Cash helps runners stay motivated through group accountability and competition. Members pledge
                small amounts, race on agreed metrics, and direct funds to meaningful charities.
              </p>
            </article>
            <article className="rounded-lg border border-slate-800 bg-slate-900 p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Current Seed</p>
              <div className="mt-4 space-y-2">
                <p className="text-slate-200">Users: {dashboard.users}</p>
                <p className="text-slate-200">Groups: {dashboard.groups}</p>
                <p className="text-slate-200">Active Dashes: {dashboard.activeDashes}</p>
              </div>
            </article>
          </div>
        </section>

        <section id="donate" className="px-6 py-16">
          <div className="mx-auto grid w-full max-w-6xl gap-5 md:grid-cols-2">
            <article className="rounded-lg border border-slate-800 bg-slate-900 p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Donate</p>
              <h2 className="mt-3 text-3xl font-semibold text-amber-200">Choose a cause and pledge</h2>
              <p className="mt-3 leading-relaxed text-slate-300">
                Start small or go big. During each dash, every member contributes to a shared donation pool aligned
                with the challenge.
              </p>
            </article>
            <article className="rounded-lg border border-slate-800 bg-slate-900 p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Pool Snapshot</p>
              <p className="mt-3 text-4xl font-semibold text-lime-200">${(dashboard.pledgedCents / 100).toFixed(2)}</p>
              <p className="mt-2 text-slate-300">Current pledged total in seeded local data.</p>
            </article>
          </div>
        </section>

        <section id="dash" className="border-y border-slate-800 bg-slate-900/40 px-6 py-16">
          <div className="mx-auto w-full max-w-6xl rounded-lg border border-slate-800 bg-slate-900 p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Dash</p>
            <h2 className="mt-3 text-3xl font-semibold text-emerald-300">Log your runs and build momentum</h2>
            <p className="mt-3 max-w-4xl leading-relaxed text-slate-300">
              Dashes can be period-based or race-based. Each challenge tracks miles or moving minutes and keeps everyone
              focused on a shared goal.
            </p>
          </div>
        </section>

        <section id="track" className="px-6 py-16">
          <div className="mx-auto grid w-full max-w-6xl gap-5 lg:grid-cols-3">
            <article className="rounded-lg border border-slate-800 bg-slate-900 p-6 lg:col-span-2">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Track</p>
              <h2 className="mt-3 text-3xl font-semibold text-rose-300">Compete on the leaderboard</h2>
              <p className="mt-3 leading-relaxed text-slate-300">
                Follow personal stats and group standings throughout the dash. At the finish, the winner directs the
                pooled donation to their selected charity.
              </p>
            </article>
            <article className="rounded-lg border border-slate-800 bg-slate-900 p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Where To Next</p>
              <div className="mt-4 space-y-2 text-slate-200">
                <p>
                  <Link href="/profile" className="hover:text-lime-200">
                    Go to My Profile
                  </Link>
                </p>
                <p>
                  <Link href="/mygroups" className="hover:text-lime-200">
                    Go to My Groups
                  </Link>
                </p>
              </div>
            </article>
          </div>
        </section>

        <section id="ready" className="border-t border-slate-800 bg-gradient-to-r from-slate-900 to-slate-800 px-6 py-16">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Ready</p>
              <h2 className="mt-2 text-3xl font-semibold text-white">Ready to get started?</h2>
              <p className="mt-2 text-slate-300">Jump into your profile and begin your next dash.</p>
            </div>
            <div className="flex gap-3">
              <Link href="/profile" className="rounded-md bg-lime-300 px-4 py-2 font-medium text-slate-950 hover:bg-lime-200">
                Start Dash
              </Link>
              <Link href="/mygroups" className="rounded-md border border-slate-500 px-4 py-2 font-medium text-white hover:bg-slate-700">
                Open Groups
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

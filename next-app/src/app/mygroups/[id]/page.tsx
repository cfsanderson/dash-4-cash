import { notFound } from "next/navigation";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { ActionButton } from "@/components/legacy/action-button";
import { LeaderboardTable } from "@/components/legacy/leaderboard-table";
import {
  createDashAction,
  createInvitationAction,
  deleteGroupAction,
  finalizeDashAction,
  leaveGroupAction,
} from "@/app/mygroups/actions";
import { getActingUser } from "@/lib/current-user";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

async function getGroup(id: string) {
  try {
    const [group, actingUser] = await Promise.all([
      prisma.group.findUnique({
        where: { id },
        include: {
          memberships: { include: { user: { include: { activitySnapshots: true } } } },
          dashes: {
            orderBy: { createdAt: "desc" },
            take: 5,
            include: { winner: true },
          },
          pledges: true,
          invitations: { orderBy: { createdAt: "desc" }, take: 5 },
        },
      }),
      getActingUser(),
    ]);

    if (!group) {
      return null;
    }

    const myMembership = actingUser
      ? group.memberships.find((membership) => membership.userId === actingUser.id) ?? null
      : null;

    return {
      ...group,
      myMembership,
    };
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
  const activeDash = group.dashes.find((item) => item.status === "ACTIVE") ?? null;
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
  const preview = activeDash
    ? group.memberships
        .map((membership) => {
          const snapshots = membership.user.activitySnapshots.filter((snapshot) => snapshot.dashId === activeDash.id);
          const score =
            activeDash.metric === "MILES"
              ? snapshots.reduce((acc, snapshot) => acc + Number(snapshot.miles), 0)
              : snapshots.reduce((acc, snapshot) => acc + Number(snapshot.movingMinutes), 0);
          return {
            userId: membership.userId,
            name: membership.user.name,
            joinedAt: membership.joinedAt.getTime(),
            score,
          };
        })
        .sort((a, b) => {
          if (b.score !== a.score) return b.score - a.score;
          if (a.joinedAt !== b.joinedAt) return a.joinedAt - b.joinedAt;
          return a.userId.localeCompare(b.userId);
        })
    : [];
  const hasTieForFirst = preview.length > 1 && preview[0].score === preview[1].score;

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
            <p className="mt-1 text-xs uppercase tracking-wide text-slate-400">
              {dash?.winner ? `Winner: ${dash.winner.name}` : "Winner: pending"}
            </p>
          </article>
          <article className="rounded-lg border border-slate-800 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">Total Pledged</p>
            <p className="mt-1 text-2xl font-semibold">${(totalPledgedCents / 100).toFixed(2)}</p>
          </article>
        </section>

        {activeDash ? (
          <section className="rounded-lg border border-slate-800 bg-slate-900 p-6">
            <h3 className="text-lg font-semibold uppercase tracking-wide text-white">Winner Preview</h3>
            <p className="mt-2 text-sm text-slate-300">
              Active dash: <span className="font-semibold">{activeDash.title}</span> ({activeDash.metric})
            </p>
            {preview.length === 0 ? (
              <p className="mt-3 text-slate-400">No scores yet for this dash.</p>
            ) : (
              <>
                <ol className="mt-3 space-y-2">
                  {preview.map((entry, index) => (
                    <li key={entry.userId} className="rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-300">
                      <span className="mr-2 text-slate-400">#{index + 1}</span>
                      <span className="font-medium text-white">{entry.name}</span>
                      <span className="ml-2">
                        {activeDash.metric === "MILES" ? `${entry.score.toFixed(1)} mi` : `${Math.round(entry.score)} min`}
                      </span>
                    </li>
                  ))}
                </ol>
                <p className="mt-3 text-xs text-slate-400">
                  Tie-break rule: highest score wins; ties go to earliest group join date; final tie uses user id sort.
                </p>
                {hasTieForFirst ? (
                  <p className="mt-2 text-xs text-amber-300">
                    A tie is currently present for first place. Finalization applies the tie-break rule above.
                  </p>
                ) : null}
              </>
            )}
          </section>
        ) : null}

        {group.myMembership?.role === "OWNER" ? (
          <section className="rounded-lg border border-slate-800 bg-slate-900 p-6">
            <h3 className="text-lg font-semibold uppercase tracking-wide text-white">Create Dash</h3>
            <form action={createDashAction} className="mt-4 grid gap-3 md:grid-cols-2">
              <input type="hidden" name="groupId" value={group.id} />
              <div className="md:col-span-2">
                <p className="mb-2 text-xs uppercase tracking-[0.2em] text-slate-400">Title</p>
                <input
                  name="title"
                  type="text"
                  required
                  minLength={2}
                  placeholder="April Group Dash"
                  className="h-11 w-full rounded-md border border-slate-700 bg-slate-950 px-3 text-slate-100 placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
                />
              </div>
              <div>
                <p className="mb-2 text-xs uppercase tracking-[0.2em] text-slate-400">Kind</p>
                <select
                  name="kind"
                  defaultValue="PERIOD"
                  className="h-11 w-full rounded-md border border-slate-700 bg-slate-950 px-3 text-slate-100 focus:border-emerald-400 focus:outline-none"
                >
                  <option value="PERIOD">Period</option>
                  <option value="RACE">Race</option>
                </select>
              </div>
              <div>
                <p className="mb-2 text-xs uppercase tracking-[0.2em] text-slate-400">Metric</p>
                <select
                  name="metric"
                  defaultValue="MILES"
                  className="h-11 w-full rounded-md border border-slate-700 bg-slate-950 px-3 text-slate-100 focus:border-emerald-400 focus:outline-none"
                >
                  <option value="MILES">Miles</option>
                  <option value="MINUTES">Minutes</option>
                </select>
              </div>
              <div>
                <p className="mb-2 text-xs uppercase tracking-[0.2em] text-slate-400">Starts At</p>
                <input
                  name="startsAt"
                  type="datetime-local"
                  required
                  className="h-11 w-full rounded-md border border-slate-700 bg-slate-950 px-3 text-slate-100 focus:border-emerald-400 focus:outline-none"
                />
              </div>
              <div>
                <p className="mb-2 text-xs uppercase tracking-[0.2em] text-slate-400">Ends At</p>
                <input
                  name="endsAt"
                  type="datetime-local"
                  required
                  className="h-11 w-full rounded-md border border-slate-700 bg-slate-950 px-3 text-slate-100 focus:border-emerald-400 focus:outline-none"
                />
              </div>
              <div className="md:col-span-2">
                <p className="mb-2 text-xs uppercase tracking-[0.2em] text-slate-400">Race Name (optional)</p>
                <input
                  name="raceName"
                  type="text"
                  placeholder="City Half Marathon"
                  className="h-11 w-full rounded-md border border-slate-700 bg-slate-950 px-3 text-slate-100 placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
                />
              </div>
              <div className="md:col-span-2">
                <ActionButton label="Create Dash" icon="▶" variant="mint" submit />
              </div>
            </form>
          </section>
        ) : null}
        <form action={createInvitationAction} className="grid gap-3 rounded-lg border border-slate-800 bg-slate-900 p-6 md:grid-cols-2">
          <input type="hidden" name="groupId" value={group.id} />
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.2em] text-slate-400">Invite Name</p>
            <input
              name="invitedName"
              type="text"
              required
              placeholder="Runner name"
              className="h-11 w-full rounded-md border border-slate-700 bg-slate-950 px-3 text-slate-100 placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
            />
          </div>
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.2em] text-slate-400">Invite Email</p>
            <input
              name="invitedEmail"
              type="email"
              required
              placeholder="friend@example.com"
              className="h-11 w-full rounded-md border border-slate-700 bg-slate-950 px-3 text-slate-100 placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
            />
          </div>
          <div className="md:col-span-2">
            <p className="mb-2 text-xs uppercase tracking-[0.2em] text-slate-400">Message (optional)</p>
            <textarea
              name="message"
              rows={3}
              placeholder="Join our next dash and run with purpose."
              className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
            />
          </div>
          <div className="md:col-span-2 flex flex-wrap gap-3">
            <ActionButton label="Add Members" icon="+" variant="mint" submit />
            <ActionButton label="Donate" icon="$" variant="slime" />
          </div>
        </form>

        <div className="flex flex-wrap gap-3">
          {group.myMembership?.role === "OWNER" ? (
            <form action={deleteGroupAction}>
              <input type="hidden" name="groupId" value={group.id} />
              <ActionButton label="Delete Group" icon="×" variant="salmon" submit />
            </form>
          ) : group.myMembership ? (
            <form action={leaveGroupAction}>
              <input type="hidden" name="groupId" value={group.id} />
              <ActionButton label="Leave Group" icon="↩" variant="salmon" submit />
            </form>
          ) : null}
        </div>

        <div className="rounded-lg border border-slate-800 bg-slate-900 p-6">
          <h3 className="text-lg font-semibold uppercase tracking-wide text-white">Recent Invitations</h3>
          {group.invitations.length === 0 ? (
            <p className="mt-2 text-slate-400">No invitations yet.</p>
          ) : (
            <ul className="mt-3 space-y-2">
              {group.invitations.map((invitation) => (
                <li key={invitation.id} className="rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-300">
                  {invitation.invitedName} ({invitation.invitedEmail})
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900 p-6">
          <h3 className="text-lg font-semibold uppercase tracking-wide text-white">Recent Dashes</h3>
          {group.dashes.length === 0 ? (
            <p className="mt-2 text-slate-400">No dashes yet.</p>
          ) : (
            <ul className="mt-3 space-y-2">
              {group.dashes.map((item) => (
                <li key={item.id} className="rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-300">
                  <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div>
                      {item.title} • {item.kind} • {item.metric} • {item.status}
                      <span className="ml-2 text-slate-400">{item.winner ? `Winner: ${item.winner.name}` : ""}</span>
                    </div>
                    {group.myMembership?.role === "OWNER" && item.status === "ACTIVE" ? (
                      <form action={finalizeDashAction}>
                        <input type="hidden" name="dashId" value={item.id} />
                        <ActionButton label="Finalize Dash" icon="✓" variant="salmon" submit />
                      </form>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <LeaderboardTable members={members} />
      </main>
      <SiteFooter />
    </div>
  );
}
